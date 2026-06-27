import { motion, useScroll, useTransform } from "motion/react"
import { useRef } from 'react'
import Card from "./Card"

import items from "../assets/images/index.js"

const HorizontalScrollCarousel = () => {
    const containerRef = useRef(null)
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    })

    const x = useTransform(scrollYProgress, [0, 1], ["0", "-75%"])

    return (
        <div>
            {/* Intro Section */}
            <section className="flex items-center justify-center py-8 sm:py-0">
                <h1 className="text-[clamp(24px,6vw,72px)] uppercase text-center px-4 text-[var(--text)]">Capture in Chiang Rai</h1>
            </section>

            {/* Desktop: sticky horizontal parallax scroll */}
            <div className="hidden md:block">
                <div ref={containerRef} className="relative h-[300vh]">
                    <div className="sticky top-0 h-screen mx-auto flex items-center overflow-hidden">
                        <motion.div
                            className="flex gap-8 px-10 will-change-transform pl-[calc(50vw-200px)]"
                            style={{ x }}
                        >
                            {items.map((item: any, index: number) => (
                                <Card item={item} key={index} />
                            ))}
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Mobile: horizontal snap scroll row */}
            <div className="md:hidden w-full overflow-x-auto snap-x snap-mandatory flex gap-4 px-6 py-8 scrollbar-hide">
                {items.map((item: any, index: number) => (
                    <div key={index} className="snap-center shrink-0">
                        <Card item={item} mobile />
                    </div>
                ))}
            </div>

            {/* Ending Section */}
            <section className="h-48 sm:h-screen flex items-center justify-center">
                <motion.div
                    className="flex items-baseline gap-2 whitespace-nowrap"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.5 }}
                >
                    <motion.h1
                        className="text-[clamp(24px,6vw,72px)] uppercase text-[var(--text)]"
                        variants={{
                            hidden: { opacity: 0, x: -30 },
                            visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
                        }}
                    >
                        That is all for it
                    </motion.h1>
                    <motion.div
                        className="bg-[var(--accent)] shrink-0 mb-[0.15em]"
                        style={{ width: 'clamp(5px, 1.2vw, 14px)', height: 'clamp(5px, 1.2vw, 14px)' }}
                        variants={{
                            hidden: { opacity: 0, scale: 0 },
                            visible: { opacity: 1, scale: 1, transition: { duration: 0.35, ease: "easeOut", delay: 0.55 } },
                        }}
                    />
                </motion.div>
            </section>
        </div>
    )
}

export default HorizontalScrollCarousel
