import { motion } from "framer-motion";

const LinkCard = () => {
  return (
    <motion.div
      className="flex flex-col gap-5 px-6 sm:px-10 md:px-20 lg:px-40 my-16 sm:my-20 md:my-24 lg:my-30 overflow-hidden"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <motion.div
        className="flex flex-col items-end gap-1"
        variants={{
          hidden: { opacity: 0, x: 48 },
          visible: {
            opacity: 1,
            x: 0,
            transition: { type: "spring", stiffness: 150, damping: 18 },
          },
        }}
      >
        <p className="font-mono text-xs sm:text-sm uppercase tracking-widest text-[var(--accent)]">
          Also a
        </p>
        <h2 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-[var(--text)]">
          Software Developer
        </h2>
      </motion.div>
      <motion.div
        variants={{
          hidden: { opacity: 0, x: -32 },
          visible: {
            opacity: 1,
            x: 0,
            transition: {
              type: "spring",
              stiffness: 140,
              damping: 18,
              delay: 0.1,
            },
          },
        }}
      ></motion.div>
    </motion.div>
  );
};

export default LinkCard;
