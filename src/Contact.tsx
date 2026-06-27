import { motion, type Variants } from 'framer-motion'
import { useRef, useState, type FormEvent } from 'react'
import emailjs from '@emailjs/browser'
import Footer from './components/Footer'
import LinkCard from './components/LinkCard'
import { useSEO } from './hooks/useSEO'

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.12,
        },
    },
}

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.5,
            ease: 'easeOut',
        },
    },
}

const Contact = () => {
    useSEO({ title: "Contact", description: "Get in touch to create something together." });
    const form = useRef<HTMLFormElement>(null);
    const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

    const sendEmail = (e: FormEvent) => {
        e.preventDefault();

        if (!form.current) return;

        // Set the exact time of submission for the {{time}} template variable
        const timeInput = form.current.elements.namedItem('time') as HTMLInputElement;
        if (timeInput) {
            timeInput.value = new Date().toLocaleString('en-US', {
                dateStyle: 'medium',
                timeStyle: 'short'
            });
        }

        setStatus('sending');

        // You will need to replace these with your actual EmailJS keys from .env
        const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
        const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
        const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

        if (!serviceId || !templateId || !publicKey) {
            console.error("Missing EmailJS environment variables!");
            setStatus('error');
            return;
        }

        emailjs
            .sendForm(serviceId, templateId, form.current, {
                publicKey: publicKey,
            })
            .then(
                () => {
                    setStatus('success');
                    form.current?.reset();
                    setTimeout(() => setStatus('idle'), 5000);
                },
                (error) => {
                    console.error('FAILED...', error.text);
                    setStatus('error');
                    setTimeout(() => setStatus('idle'), 5000);
                }
            );
    };

    return (
        <div className="flex flex-col gap-16 sm:gap-20">
            {/* Hero Header */}
            <header className="px-6 sm:px-12 md:px-20 lg:mx-35 flex flex-col gap-6 pt-8 sm:pt-10">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    <motion.p
                        className="text-[var(--accent)] uppercase tracking-widest text-xs sm:text-sm mb-3 font-sans"
                        variants={itemVariants}
                    >
                        Get in touch
                    </motion.p>
                    <motion.h1
                        className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-tight text-[var(--text)]"
                        variants={itemVariants}
                    >
                        <span className="text-[var(--accent)]">Let's create</span> something
                        <br />
                        together.
                    </motion.h1>
                </motion.div>
            </header>

            {/* Contact Info + Form Grid */}
            <section className="px-6 sm:px-12 md:px-20 lg:mx-35 grid md:grid-cols-2 gap-12 md:gap-20 items-start">

                {/* Left – Contact Details */}
                <motion.div
                    className="flex flex-col gap-8 sm:gap-10"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                >
                    <motion.div className="flex flex-col gap-2" variants={itemVariants}>
                        <p className="text-[var(--accent)] uppercase tracking-widest text-xs font-sans">Email</p>
                        <a
                            href="mailto:itshtunyk@gmail.com"
                            className="text-xl sm:text-2xl text-[var(--text)] hover:text-[var(--accent)] transition-colors duration-200 font-serif"
                        >
                            itshtunyk@gmail.com
                        </a>
                    </motion.div>

                    <motion.div className="flex flex-col gap-2" variants={itemVariants}>
                        <p className="text-[var(--accent)] uppercase tracking-widest text-xs font-sans">Phone</p>
                        <a
                            href="tel:+1234567890"
                            className="text-xl sm:text-2xl text-[var(--text)] hover:text-[var(--accent)] transition-colors duration-200 font-serif"
                        >
                            +65 06-565-607-11
                        </a>
                    </motion.div>

                    <motion.div className="flex flex-col gap-2" variants={itemVariants}>
                        <p className="text-[var(--accent)] uppercase tracking-widest text-xs font-sans">Based in</p>
                        <p className="text-xl sm:text-2xl font-serif text-[var(--text)]">Chiang Rai, Thailand</p>
                    </motion.div>

                    <motion.div className="flex flex-col gap-2" variants={itemVariants}>
                        <p className="text-[var(--accent)] uppercase tracking-widest text-xs font-sans">Follow</p>
                        <div className="flex gap-6">
                            <a href="https://www.instagram.com/itshtunyk/" className="text-base sm:text-lg text-[var(--text)] hover:text-[var(--accent)] transition-colors duration-200 font-sans" target='_blank'>Instagram</a>
                            <a href="https://www.linkedin.com/in/htoo-myat-aung-609997310/" className="text-base sm:text-lg text-[var(--text)] hover:text-[var(--accent)] transition-colors duration-200 font-sans" target='_blank'>LinkedIn</a>
                        </div>
                    </motion.div>
                </motion.div>

                {/* Right – Form */}
                <motion.form
                    ref={form}
                    onSubmit={sendEmail}
                    className="flex flex-col gap-6 sm:gap-8"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                >
                    {/* Hidden input for template time variable */}
                    <input type="hidden" name="time" value="" />

                    <motion.div className="flex flex-col gap-2" variants={itemVariants}>
                        <label htmlFor="name" className="text-[var(--accent)] uppercase tracking-widest text-xs font-sans">
                            Name
                        </label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            required
                            className="w-full px-0 py-3 bg-transparent border-b border-[var(--border)] text-[var(--input-text)] text-base sm:text-lg focus:outline-none focus:border-[var(--accent)] transition-colors duration-200 placeholder:text-[var(--text-muted)] font-sans"
                            placeholder="Your name"
                        />
                    </motion.div>

                    <motion.div className="flex flex-col gap-2" variants={itemVariants}>
                        <label htmlFor="email" className="text-[var(--accent)] uppercase tracking-widest text-xs font-sans">
                            Email
                        </label>
                        <input
                            type="email"
                            id="email"
                            name="user_email"
                            required
                            className="w-full px-0 py-3 bg-transparent border-b border-[var(--border)] text-[var(--input-text)] text-base sm:text-lg focus:outline-none focus:border-[var(--accent)] transition-colors duration-200 placeholder:text-[var(--text-muted)] font-sans"
                            placeholder="your@email.com"
                        />
                    </motion.div>

                    <motion.div className="flex flex-col gap-2" variants={itemVariants}>
                        <label htmlFor="message" className="text-[var(--accent)] uppercase tracking-widest text-xs font-sans">
                            Message
                        </label>
                        <textarea
                            id="message"
                            name="message"
                            rows={5}
                            required
                            className="w-full px-0 py-3 bg-transparent border-b border-[var(--border)] text-[var(--input-text)] text-base sm:text-lg focus:outline-none focus:border-[var(--accent)] transition-colors duration-200 resize-none placeholder:text-[var(--text-muted)] font-sans"
                            placeholder="Tell me about your project…"
                        />
                    </motion.div>

                    <motion.div variants={itemVariants} className="flex flex-wrap gap-4 items-center">
                        <motion.button
                            type="submit"
                            disabled={status === 'sending'}
                            className="px-6 py-3 bg-[var(--navy-dark)] text-white font-sans text-sm sm:text-base hover:bg-[var(--accent)] dark:bg-[var(--accent)] dark:hover:bg-[var(--accent-light)] transition-colors duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                            whileHover={status === 'sending' ? {} : { opacity: 0.85 }}
                            whileTap={status === 'sending' ? {} : { scale: 0.97 }}
                        >
                            {status === 'sending' ? 'Sending...' : 'Send Message'}
                        </motion.button>
                        <motion.button
                            type="reset"
                            disabled={status === 'sending'}
                            className="px-6 py-3 text-[var(--accent)] border border-[var(--accent)] font-sans text-sm sm:text-base hover:bg-[var(--accent)] hover:text-white transition-colors duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                            whileHover={status === 'sending' ? {} : { opacity: 0.7 }}
                            whileTap={status === 'sending' ? {} : { scale: 0.97 }}
                        >
                            Clear
                        </motion.button>

                        {status === 'success' && (
                            <span className="text-green-600 text-sm font-sans">Message sent successfully!</span>
                        )}
                        {status === 'error' && (
                            <span className="text-red-600 text-sm font-sans">Failed to send. Check console.</span>
                        )}
                    </motion.div>
                </motion.form>
            </section>

            <LinkCard />
            <Footer />
        </div>
    )
}

export default Contact
