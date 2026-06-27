import { motion } from 'framer-motion'

interface GreetingProps {
    greeting: {
        text: string,
        lang: string
    }
}
const Greeting = ({ greeting }: GreetingProps) => {
    const motionProps = {
        initial: { opacity: 0, y: 20 },
        animate: {
            opacity: 1,
            y: 0,
        },
        exit: {
            opacity: 0,
            y: -20,
        },
        transition: { type: "spring" as const, bounce: 0.25 },
    }

    return (
        <motion.h1 className="text-[80px] sm:text-[120px] md:text-[150px] lg:text-[180px] text-[var(--text)] inset-0 flex justify-center items-center absolute"  {...motionProps}>{greeting.text}</motion.h1>
    )
}

export default Greeting
