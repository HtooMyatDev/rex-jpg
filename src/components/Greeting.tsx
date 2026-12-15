import { motion } from "framer-motion";

interface GreetingProps {
  greeting: {
    text: string;
    lang: string;
  };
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
  };

  return (
    <motion.div
      className="inset-0 absolute flex justify-center items-center px-4"
      {...motionProps}
    >
      <h1 className="font-display font-medium text-[clamp(40px,10.5vw,170px)] leading-none tracking-[-0.03em] text-(--text) inline-flex items-baseline gap-2 sm:gap-3 md:gap-4 whitespace-nowrap">
        <span>{greeting.text}</span>
        <span className="font-mono font-normal text-sm sm:text-xl md:text-[15px] tracking-widest uppercase text-(--accent)">
          {greeting.lang}
        </span>
      </h1>
    </motion.div>
  );
};

export default Greeting;
