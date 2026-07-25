import { motion } from 'framer-motion'
import BlackButton from './BlackButton'

const LinkCard = () => {
    return (
        <motion.div
            className="flex flex-col gap-5 px-6 sm:px-10 md:px-20 lg:px-40 my-16 sm:my-20 md:my-24 lg:my-30"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
        >
            <div className="flex flex-col items-end">
                <p className='font-sans text-sm sm:text-base text-[var(--text-secondary)]'>Also a</p>
                <h2 className='text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-[var(--text)]'>Software Developer</h2>
            </div>
            <BlackButton text="Check Out Here" href="https://portfolio-developer-ten-pied.vercel.app/" />
        </motion.div>
    )
}

export default LinkCard
