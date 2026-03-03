import { AnimatePresence, motion } from 'framer-motion'

import GridBackground from './components/GridBackground'
import Greeting from './components/Greeting'
import WhiteButton from './components/WhiteButton'
import BlackButton from './components/BlackButton'
import Footer from './components/Footer'

import { useState, useEffect } from 'react'
import HorizontalScrollCarousel from './HorizontalScrollCarousel'
const Home = () => {

    const greetings = [
        { text: "Hello", lang: "en" },
        { text: "Hola", lang: "es" },
        { text: "Bonjour", lang: "fr" },
        { text: "Hallo", lang: "de" },
        { text: "Ciao", lang: "it" },
        { text: "Olá", lang: "pt" },
        { text: "Merhaba", lang: "tr" },
        { text: "Zdravstvuyte", lang: "ru" },
        { text: "こんにちは", lang: "ja" },
        { text: "你好", lang: "zh" },
        { text: "नमस्ते", lang: "hi" },
        { text: "مرحبا", lang: "ar" },
        { text: "안녕하세요", lang: "ko" },
        { text: "Yassas", lang: "el" },
        { text: "Hej", lang: "da" }
    ];


    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const intervalId = setInterval(() => {
            setCurrentIndex(prevIndex => (prevIndex + 1) % greetings.length)
        }, 3000);

        return () => {
            clearInterval(intervalId)
        }
    }, [greetings.length])

    return (
        <div>
            <div className="relative px-4 p-20 overflow-hidden">
                {/* Grid Background */}
                <GridBackground />

                {/* Greeting */}
                <div className="flex justify-center items-center flex-col md:gap-5 lg:gap-10 z-10">
                    <div className="w-full h-56 relative">
                        <AnimatePresence mode="wait">
                            <Greeting key={currentIndex} greeting={greetings[currentIndex]} />
                        </AnimatePresence>
                    </div>

                    <p className='text-[12px] sm:text-[16px]'>Scroll down to explore</p>
                    <motion.div animate={{
                        y: [0, 10, 0],
                        transition: { duration: 2, repeat: Infinity, ease: "easeInOut" }
                    }} className="flex items-center gap-2">
                        <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                        </svg>
                    </motion.div>
                </div>
            </div>
            {/* Display 4 images */}
            <HorizontalScrollCarousel />

            {/* Start Meet, Htoo Myat Aung + my profile */}
            <div className="mx-40 flex justify-center items-center">
                {/* Left Side */}
                <div className="flex flex-col justify-center gap-5">
                    <h1 className='text-5xl'>Meet, <br />
                        Htoo Myat Aung.
                    </h1>
                    <p>Capturing moments, telling stories through the lens. Specializing in portrait, street, and documentary photography.</p>
                    <div className="flex items-center gap-5">
                        <BlackButton text="Check Gallery" />
                        <WhiteButton text="Get in Touch" />
                    </div>
                </div>
                {/* Right Side */}
                <div className="">
                    <img src="/Date3.jpg" className='size-96 object-cover' alt="" />
                </div>
            </div>
            {/* End Meet, Htoo Myat Aung + my profile */}

            <div className="flex flex-col gap-5 mx-40 my-30">
                <div className="flex flex-col items-end">
                    <p>Also a</p>
                    <h2 className='text-7xl'>Software Developer</h2>
                </div>
                <button className='bg-black text-white py-5'>Check Out Here</button>
            </div>

            <Footer />
        </div >
    );
};

export default Home;
