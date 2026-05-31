import { motion } from 'framer-motion';

const pageVariants = {
  initial: { opacity: 0, x: 100 },
  in: { opacity: 1, x: 0 },
  out: { opacity: 0, x: -100 }
};

const pageTransition = {
  type: 'spring',
  stiffness: 300,
  damping: 30
};

export const ScreenWrapper = ({ children, className = "", style = {} }) => (
  <motion.div
    initial="initial"
    animate="in"
    exit="out"
    variants={pageVariants}
    transition={pageTransition}
    style={style}
    className={`absolute inset-0 w-full h-full flex flex-col items-center justify-center p-6 ${className}`}
  >
    {children}
  </motion.div>
);
