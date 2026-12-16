import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router";
import * as THREE from "three";
import type { CarouselItem } from "../lib/photos";
import Card from "./Card";

interface WebGLCurvedCarouselProps {
  items: CarouselItem[];
}

const VERTEX_SHADER = /* glsl */ `
    uniform float uAngleOffset;
    uniform float uRadius;
    uniform float uHover;

    varying vec2 vUv;
    varying float vAngle;

    void main() {
        vUv = uv;
        float angle = uAngleOffset + (position.x / uRadius);
        vAngle = angle;

        float r = uRadius - (uHover * 0.18);
        vec3 curvedPos = vec3(
            r * sin(angle),
            position.y * (1.0 + uHover * 0.03),
            -r * cos(angle)
        );

        gl_Position = projectionMatrix * modelViewMatrix * vec4(curvedPos, 1.0);
    }
`;

const FRAGMENT_SHADER = /* glsl */ `
    uniform sampler2D uTexture;
    uniform float uImageAspect;
    uniform float uPlaneAspect;
    uniform float uHover;
    uniform float uHasTexture;
    uniform vec3 uBgColor;

    varying vec2 vUv;
    varying float vAngle;

    float roundedBoxSDF(vec2 centerPos, vec2 size, float radius) {
        return length(max(abs(centerPos) - size + radius, 0.0)) - radius;
    }

    vec2 getCoverUv(vec2 uv, float imgAspect, float planeAspect) {
        vec2 scale = vec2(1.0);
        if (imgAspect > planeAspect) {
            scale.x = planeAspect / imgAspect;
        } else {
            scale.y = imgAspect / planeAspect;
        }
        return (uv - 0.5) * scale + 0.5;
    }

    void main() {
        if (abs(vAngle) > 1.38) {
            discard;
        }

        vec2 p = (vUv - 0.5) * vec2(uPlaneAspect, 1.0);
        vec2 halfSize = vec2(uPlaneAspect * 0.5, 0.5);
        float dist = roundedBoxSDF(p, halfSize, 0.04);
        float alpha = 1.0 - smoothstep(-0.004, 0.004, dist);
        if (alpha < 0.01) {
            discard;
        }

        vec3 col = vec3(0.91, 0.93, 0.96);

        if (uHasTexture > 0.5) {
            vec2 coverUv = getCoverUv(vUv, uImageAspect, uPlaneAspect);
            float edgeFactor = smoothstep(0.32, 1.05, abs(vAngle));
            float blurStrength = edgeFactor * mix(0.015, 0.005, uHover);
            float chroma = edgeFactor * 0.0032;

            vec3 accum = vec3(0.0);
            for (int i = -4; i <= 4; i++) {
                float fi = float(i) / 4.0;
                vec2 offset = vec2(fi * blurStrength, fi * blurStrength * 0.25);
                vec2 uvR = clamp(coverUv + offset + vec2(chroma, 0.0), 0.002, 0.998);
                vec2 uvG = clamp(coverUv + offset, 0.002, 0.998);
                vec2 uvB = clamp(coverUv + offset - vec2(chroma, 0.0), 0.002, 0.998);
                accum.r += texture2D(uTexture, uvR).r;
                accum.g += texture2D(uTexture, uvG).g;
                accum.b += texture2D(uTexture, uvB).b;
            }
            col = accum / 9.0;
        }

        // Subtle lift when hovered & soft vignette toward page background at far edges
        col = mix(col, col * 1.03, uHover * 0.4);
        float edgeFade = smoothstep(0.86, 1.32, abs(vAngle));
        col = mix(col, uBgColor, edgeFade * 0.88);

        float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
        col = mix(vec3(luma), col, 0.90); // 1.0 = exact original, 0.90 = 10% softer

        gl_FragColor = vec4(col, alpha);
        #include <colorspace_fragment>
    }
`;

const CYLINDER_RADIUS = 6.2;
const CAMERA_Z = 0.2;
const CARD_WIDTH = 1.82;
const CARD_HEIGHT = 2.65;
const PLANE_ASPECT = CARD_WIDTH / CARD_HEIGHT;
const TARGET_RING_SLOTS = 20;
const MAX_TEXTURE_DIM = 1024;

const wrapAngle = (angle: number): number => {
  let a = (angle + Math.PI) % (Math.PI * 2);
  if (a < 0) a += Math.PI * 2;
  return a - Math.PI;
};

const createPlaceholderTexture = (): THREE.DataTexture => {
  const data = new Uint8Array([232, 236, 244, 255]);
  const tex = new THREE.DataTexture(data, 1, 1, THREE.RGBAFormat);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

const loadScaledTexture = (
  url: string,
  maxAnisotropy: number,
  onLoaded: (texture: THREE.CanvasTexture, aspect: number) => void,
  isCancelled: () => boolean,
) => {
  const img = new Image();
  img.crossOrigin = "anonymous";
  img.decoding = "async";
  img.onload = () => {
    if (isCancelled()) return;
    const naturalW = img.naturalWidth || 1;
    const naturalH = img.naturalHeight || 1;
    const scale = Math.min(1, MAX_TEXTURE_DIM / Math.max(naturalW, naturalH));
    const targetW = Math.max(1, Math.round(naturalW * scale));
    const targetH = Math.max(1, Math.round(naturalH * scale));

    const canvas = document.createElement("canvas");
    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, 0, 0, targetW, targetH);

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.minFilter = THREE.LinearMipmapLinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.anisotropy = Math.min(4, maxAnisotropy);
    texture.needsUpdate = true;

    onLoaded(texture, naturalW / naturalH);
  };
  img.src = url;
};

interface SlotRecord {
  mesh: THREE.Mesh;
  material: THREE.ShaderMaterial;
  itemIndex: number;
  baseAngle: number;
  currentHover: number;
}

const supportsWebGL = (): boolean => {
  if (typeof window === "undefined") return true;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl") || canvas.getContext("experimental-webgl")),
    );
  } catch {
    return false;
  }
};

const WebGLCurvedCarousel = ({ items }: WebGLCurvedCarouselProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const [webglSupported] = useState(supportsWebGL);
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const stepImpulseRef = useRef<(direction: -1 | 1) => void>(() => {});

  useEffect(() => {
    if (!webglSupported) return;
    const container = containerRef.current;
    if (!container || items.length === 0) return;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });

    let cancelled = false;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const initialAspect =
      container.clientWidth / Math.max(1, container.clientHeight);
    const camera = new THREE.PerspectiveCamera(
      initialAspect < 1.2 ? 54 : 46,
      initialAspect,
      0.1,
      50,
    );
    camera.position.set(0, 0, CAMERA_Z);
    camera.lookAt(0, 0, -CYLINDER_RADIUS);

    const geometry = new THREE.PlaneGeometry(CARD_WIDTH, CARD_HEIGHT, 24, 1);
    const placeholderTexture = createPlaceholderTexture();
    const bgColor = new THREE.Color("#f8f9fc");
    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();

    // Load one texture per unique item, shared across ring slots
    const loadedTextures: Array<{
      texture: THREE.Texture;
      aspect: number;
      ready: boolean;
    }> = items.map(() => ({
      texture: placeholderTexture,
      aspect: PLANE_ASPECT,
      ready: false,
    }));

    const ownedCanvasTextures: THREE.Texture[] = [];

    // Distribute slots cleanly around 2π cylinder as an exact multiple of items.length
    const repeats = Math.max(1, Math.round(TARGET_RING_SLOTS / items.length));
    const totalSlots = items.length * repeats;
    const angleStep = (Math.PI * 2) / totalSlots;
    const halfAngularWidth = (CARD_WIDTH * 0.5) / CYLINDER_RADIUS;

    const slots: SlotRecord[] = Array.from(
      { length: totalSlots },
      (_, slotIdx) => {
        const itemIndex = slotIdx % items.length;
        const material = new THREE.ShaderMaterial({
          vertexShader: VERTEX_SHADER,
          fragmentShader: FRAGMENT_SHADER,
          transparent: true,
          depthWrite: false,
          uniforms: {
            uAngleOffset: { value: 0 },
            uRadius: { value: CYLINDER_RADIUS },
            uHover: { value: 0 },
            uTexture: { value: placeholderTexture },
            uImageAspect: { value: PLANE_ASPECT },
            uPlaneAspect: { value: PLANE_ASPECT },
            uHasTexture: { value: 0 },
            uBgColor: { value: bgColor },
          },
        });

        const mesh = new THREE.Mesh(geometry, material);
        mesh.frustumCulled = false;
        scene.add(mesh);

        return {
          mesh,
          material,
          itemIndex,
          baseAngle: slotIdx * angleStep,
          currentHover: 0,
        };
      },
    );

    items.forEach((item, itemIdx) => {
      loadScaledTexture(
        item.image,
        maxAnisotropy,
        (texture, aspect) => {
          ownedCanvasTextures.push(texture);
          loadedTextures[itemIdx] = { texture, aspect, ready: true };
          for (const slot of slots) {
            if (slot.itemIndex === itemIdx) {
              slot.material.uniforms.uTexture.value = texture;
              slot.material.uniforms.uImageAspect.value = aspect;
              slot.material.uniforms.uHasTexture.value = 1;
            }
          }
        },
        () => cancelled,
      );
    });

    // Interaction state
    let rotationAngle = 0;
    let velocity = 0;
    let isDragging = false;
    let pointerInside = false;
    let lastPointerX = 0;
    let dragDistance = 0;
    let lastScrollY = window.scrollY;
    let hoveredSlotIdx: number | null = null;
    let lastReportedCenterItem = 0;
    let lastReportedHoverItem: number | null = null;

    const pointerNDC = new THREE.Vector2(99, 99);
    const raycaster = new THREE.Raycaster();

    stepImpulseRef.current = (direction: -1 | 1) => {
      // Clicking right (1) brings the next card from the right into center (negative angle shift)
      velocity += -direction * angleStep * 4.5;
    };

    const updatePointerNDC = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNDC.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointerNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    };

    // Exact analytic ray-cylinder intersection matching the vertex shader surface
    const pickSlotAtPointer = (): number | null => {
      if (!pointerInside || isDragging) return null;
      raycaster.setFromCamera(pointerNDC, camera);
      const { origin, direction } = raycaster.ray;

      const a = direction.x * direction.x + direction.z * direction.z;
      if (a < 1e-6) return null;
      const b = 2 * (origin.x * direction.x + origin.z * direction.z);
      const c =
        origin.x * origin.x +
        origin.z * origin.z -
        CYLINDER_RADIUS * CYLINDER_RADIUS;
      const disc = b * b - 4 * a * c;
      if (disc < 0) return null;

      const t = (-b + Math.sqrt(disc)) / (2 * a);
      if (t <= 0) return null;

      const hitX = origin.x + t * direction.x;
      const hitY = origin.y + t * direction.y;
      const hitZ = origin.z + t * direction.z;

      if (Math.abs(hitY) > CARD_HEIGHT * 0.5) return null;

      const hitAngle = Math.atan2(hitX, -hitZ);
      if (Math.abs(hitAngle) > 1.32) return null;

      let closestIdx: number | null = null;
      let closestDist = halfAngularWidth;

      for (let i = 0; i < slots.length; i++) {
        const slotAngle = wrapAngle(slots[i].baseAngle + rotationAngle);
        const dist = Math.abs(wrapAngle(hitAngle - slotAngle));
        if (dist <= closestDist) {
          closestDist = dist;
          closestIdx = i;
        }
      }

      return closestIdx;
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      pointerInside = true;
      lastPointerX = e.clientX;
      dragDistance = 0;
      updatePointerNDC(e.clientX, e.clientY);
      if (e.pointerType === "mouse") {
        renderer.domElement.setPointerCapture(e.pointerId);
      }
      renderer.domElement.style.cursor = "grabbing";
    };

    const onPointerMove = (e: PointerEvent) => {
      pointerInside = true;
      updatePointerNDC(e.clientX, e.clientY);

      if (!isDragging) return;
      const dx = e.clientX - lastPointerX;
      lastPointerX = e.clientX;
      dragDistance += Math.abs(dx);

      const deltaAngle = dx * 0.0028;
      rotationAngle += deltaAngle;
      velocity = deltaAngle * 42;
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      if (renderer.domElement.hasPointerCapture(e.pointerId)) {
        renderer.domElement.releasePointerCapture(e.pointerId);
      }
      updatePointerNDC(e.clientX, e.clientY);

      if (dragDistance < 6) {
        const clickedSlot = pickSlotAtPointer();
        if (clickedSlot !== null) {
          const targetItem = items[slots[clickedSlot].itemIndex];
          if (targetItem) {
            navigate(`/Gallery/${targetItem.id}`, {
              state: { fromAllPhotos: true },
            });
          }
        }
      }
    };

    const onPointerLeave = () => {
      pointerInside = false;
      if (!isDragging) {
        hoveredSlotIdx = null;
        renderer.domElement.style.cursor = "grab";
      }
    };

    const onScroll = () => {
      const currentY = window.scrollY;
      const dy = currentY - lastScrollY;
      lastScrollY = currentY;

      const rect = container.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < window.innerHeight) {
        const nudge = THREE.MathUtils.clamp(-dy * 0.0022, -0.45, 0.45);
        velocity += nudge;
      }
    };

    const domEl = renderer.domElement;
    domEl.style.cursor = "grab";
    domEl.addEventListener("pointerdown", onPointerDown);
    domEl.addEventListener("pointermove", onPointerMove);
    domEl.addEventListener("pointerup", onPointerUp);
    domEl.addEventListener("pointercancel", onPointerUp);
    domEl.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("scroll", onScroll, { passive: true });

    const resizeObserver = new ResizeObserver(() => {
      const w = container.clientWidth;
      const h = Math.max(1, container.clientHeight);
      const aspect = w / h;
      camera.aspect = aspect;
      camera.fov = aspect < 1.2 ? 54 : 46;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    let rafId = 0;
    let lastTime = performance.now();

    const animate = (now: number) => {
      if (cancelled) return;
      rafId = requestAnimationFrame(animate);

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!isDragging) {
        const baseDrift =
          prefersReducedMotion || hoveredSlotIdx !== null ? 0 : -0.065;
        rotationAngle += (velocity + baseDrift) * dt;
        // Smooth spring-like damping
        velocity *= Math.pow(0.03, dt);
        if (Math.abs(velocity) < 0.0005) velocity = 0;
      }

      hoveredSlotIdx = pickSlotAtPointer();
      const hoveredItem =
        hoveredSlotIdx !== null ? slots[hoveredSlotIdx].itemIndex : null;

      if (hoveredItem !== lastReportedHoverItem) {
        lastReportedHoverItem = hoveredItem;
        setHoveredIndex(hoveredItem);
      }

      if (!isDragging) {
        domEl.style.cursor = hoveredSlotIdx !== null ? "pointer" : "grab";
      }

      let centerSlotIdx = 0;
      let minCenterAbs = Infinity;

      for (let i = 0; i < slots.length; i++) {
        const slot = slots[i];
        const angle = wrapAngle(slot.baseAngle + rotationAngle);
        const absAngle = Math.abs(angle);

        slot.mesh.visible = absAngle < 1.42;
        slot.material.uniforms.uAngleOffset.value = angle;

        const targetHover = hoveredSlotIdx === i ? 1 : 0;
        slot.currentHover +=
          (targetHover - slot.currentHover) * Math.min(1, dt * 12);
        slot.material.uniforms.uHover.value = slot.currentHover;

        if (absAngle < minCenterAbs) {
          minCenterAbs = absAngle;
          centerSlotIdx = i;
        }
      }

      const centerItem = slots[centerSlotIdx].itemIndex;
      if (centerItem !== lastReportedCenterItem) {
        lastReportedCenterItem = centerItem;
        setActiveIndex(centerItem);
      }

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
      domEl.removeEventListener("pointerdown", onPointerDown);
      domEl.removeEventListener("pointermove", onPointerMove);
      domEl.removeEventListener("pointerup", onPointerUp);
      domEl.removeEventListener("pointercancel", onPointerUp);
      domEl.removeEventListener("pointerleave", onPointerLeave);

      for (const slot of slots) {
        slot.material.dispose();
      }
      for (const tex of ownedCanvasTextures) {
        tex.dispose();
      }
      placeholderTexture.dispose();
      geometry.dispose();
      renderer.dispose();
      if (domEl.parentNode === container) {
        container.removeChild(domEl);
      }
    };
  }, [items, navigate, webglSupported]);

  if (!webglSupported) {
    return (
      <div className="w-full overflow-x-auto snap-x snap-mandatory flex gap-4 px-6 py-8 scrollbar-hide">
        {items.map((item) => (
          <div key={item.id} className="snap-center shrink-0">
            <Card item={item} mobile />
          </div>
        ))}
      </div>
    );
  }

  const displayItem = items[hoveredIndex ?? activeIndex] ?? items[0];
  const displayNum = String((hoveredIndex ?? activeIndex) + 1).padStart(2, "0");
  const totalNum = String(items.length).padStart(2, "0");

  return (
    <div className="w-full flex flex-col gap-4">
      <div
        ref={containerRef}
        className="w-full h-[340px] sm:h-[430px] md:h-[520px] relative select-none touch-pan-y"
        aria-label="Interactive curved photography gallery"
      />

      {/* Minimal HUD readout & stepping controls */}
      {displayItem && (
        <div className="px-6 sm:px-12 md:px-20 lg:mx-35 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-4">
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            <span className="font-mono text-xs text-[var(--text-muted)] shrink-0">
              {displayNum} / {totalNum}
            </span>
            <span className="w-1 h-1 rounded-full bg-[var(--accent)] shrink-0" />
            <span className="font-mono text-xs uppercase tracking-widest text-[var(--accent)] shrink-0">
              {displayItem.category}
            </span>
            <span className="font-display text-lg sm:text-xl text-[var(--text)] truncate">
              {displayItem.label}
            </span>
          </div>

          <div className="flex items-center gap-4 ml-auto">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => stepImpulseRef.current(-1)}
                aria-label="Rotate gallery left"
                className="w-8 h-8 border border-[var(--border)] flex items-center justify-center font-mono text-sm text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => stepImpulseRef.current(1)}
                aria-label="Rotate gallery right"
                className="w-8 h-8 border border-[var(--border)] flex items-center justify-center font-mono text-sm text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
              >
                →
              </button>
            </div>

            <Link
              to={`/Gallery/${displayItem.id}`}
              state={{ fromAllPhotos: true }}
              className="font-mono text-xs uppercase tracking-widest text-[var(--accent)] hover:text-[var(--text)] transition-colors whitespace-nowrap"
            >
              Inspect Frame →
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default WebGLCurvedCarousel;
