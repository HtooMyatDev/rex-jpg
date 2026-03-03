import { motion } from 'framer-motion'

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
        },
    },
}

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.5,
        },
    },
}

const Contact = () => {
    return (
        <motion.div
            className="min-h-screen bg-white py-16 px-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
        >
            <div className="max-w-4xl mx-auto">
                <motion.div
                    className="border-4 border-black mb-12 p-8 bg-black text-white"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                >
                    <h1 className="text-6xl font-black uppercase tracking-tighter mb-4">CONTACT</h1>
                    <p className="text-xl font-bold uppercase">GET IN TOUCH</p>
                </motion.div>

                <motion.div
                    className="grid md:grid-cols-2 gap-8 mb-12"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                >
                    <motion.div
                        className="border-4 border-black p-8 bg-white"
                        variants={itemVariants}
                        whileHover={{ scale: 1.05, rotate: 2 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <h2 className="text-3xl font-black uppercase mb-4 tracking-tight">EMAIL</h2>
                        <a
                            href="mailto:hello@example.com"
                            className="text-2xl font-bold hover:underline"
                        >
                            hello@example.com
                        </a>
                    </motion.div>

                    <motion.div
                        className="border-4 border-black p-8 bg-white"
                        variants={itemVariants}
                        whileHover={{ scale: 1.05, rotate: -2 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <h2 className="text-3xl font-black uppercase mb-4 tracking-tight">PHONE</h2>
                        <a
                            href="tel:+1234567890"
                            className="text-2xl font-bold hover:underline"
                        >
                            +1 (234) 567-890
                        </a>
                    </motion.div>
                </motion.div>

                <motion.form
                    className="border-4 border-black p-8 bg-white"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.5 }}
                >
                    <motion.div
                        className="space-y-6"
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                    >
                        <motion.div variants={itemVariants}>
                            <label htmlFor="name" className="block text-xl font-black uppercase mb-2">
                                NAME
                            </label>
                            <motion.input
                                type="text"
                                id="name"
                                className="w-full px-4 py-3 border-4 border-black bg-white text-black font-bold focus:outline-none focus:bg-black focus:text-white transition-colors"
                                placeholder="YOUR NAME"
                                whileFocus={{ scale: 1.02 }}
                            />
                        </motion.div>

                        <motion.div variants={itemVariants}>
                            <label htmlFor="email" className="block text-xl font-black uppercase mb-2">
                                EMAIL
                            </label>
                            <motion.input
                                type="email"
                                id="email"
                                className="w-full px-4 py-3 border-4 border-black bg-white text-black font-bold focus:outline-none focus:bg-black focus:text-white transition-colors"
                                placeholder="YOUR EMAIL"
                                whileFocus={{ scale: 1.02 }}
                            />
                        </motion.div>

                        <motion.div variants={itemVariants}>
                            <label htmlFor="message" className="block text-xl font-black uppercase mb-2">
                                MESSAGE
                            </label>
                            <motion.textarea
                                id="message"
                                rows={6}
                                className="w-full px-4 py-3 border-4 border-black bg-white text-black font-bold focus:outline-none focus:bg-black focus:text-white transition-colors resize-none"
                                placeholder="YOUR MESSAGE"
                                whileFocus={{ scale: 1.02 }}
                            />
                        </motion.div>

                        <motion.button
                            type="submit"
                            className="w-full px-8 py-4 bg-black text-white border-4 border-black font-black uppercase text-xl hover:bg-white hover:text-black transition-all duration-200"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            SEND MESSAGE
                        </motion.button>
                    </motion.div>
                </motion.form>
            </div>
        </motion.div>
    )
}

export default Contact
