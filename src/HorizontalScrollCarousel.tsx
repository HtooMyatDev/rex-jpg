import { motion, useScroll, useTransform } from "motion/react"
import { useRef } from 'react'
import Card from "./components/Card"
// @ts-expect-error: images has no type declaration file
import items from "./assets/images"

const HorizontalScrollCarousel = () => {
    const containerRef = useRef(null)
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    })

    const x = useTransform(scrollYProgress, [0, 1], ["0", "-75%"])

    return (

        <div >
            {/* Intro Section */}
            <section className="flex items-center justify-center">
                <h1 className="text-[clamp(36px,8vw,72px)] uppercase">Capture in Chiang Rai</h1>
            </section>

            <div ref={containerRef} className="relative h-[300vh]">
                <div className="sticky top-0 h-screen mx-auto flex items-center overflow-hidden">
                    <motion.div
                        className="flex gap-8 px-10 will-change-transform pl-[calc(50vw-200px)]"
                        style={{ x }}
                    >
                        {items.map((item, index) => (
                            <Card item={item} key={index} />
                        ))}
                    </motion.div>
                </div>
            </div>
            {/* Ending Section */}
            <section className="h-[100vh] flex items-center justify-center">
                <h1 className="text-[clamp(36px,8vw,72px)] uppercase">That is all for it</h1>
            </section>
        </div>
    )
}

export default HorizontalScrollCarousel
