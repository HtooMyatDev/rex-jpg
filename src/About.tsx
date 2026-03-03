import { useRef } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";

export default function SectionScroll() {
    const ref = useRef(null);

    const { scrollYProgress, scrollY } = useScroll({
        target: ref,
        offset: ["start end", "end start"],
    });


    useMotionValueEvent(scrollY, "change", (val) => {
        console.log(val);

    })
    const scaleProgress1 = useTransform(scrollY, [0, 100], [0, 2])
    const scaleProgress2 = useTransform(scrollY, [200, 300], [0, 2])

    return (
        <section
            ref={ref}
            className="mt-80 flex flex-col h-screen gap-50 items-center justify-center w-full bg-amber-700"
        >
            <motion.img
                src="../public/ArtWork30.jpg"
                style={{ scale: scaleProgress1 }}
                className="w-80 h-80 bg-indigo-600 rounded-lg object-cover"
            />

            <motion.img
                src="../public/ArtWork31.jpg"
                style={{ scale: scaleProgress2 }}
                className="w-80 h-80 bg-indigo-600 rounded-lg object-cover"
            />
        </section>
    );
}
