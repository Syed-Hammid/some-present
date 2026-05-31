import { useEffect, useState } from 'react';
import { useStore } from '../Store';
import { ScreenWrapper } from './ScreenWrapper';
import { motion, AnimatePresence } from 'framer-motion';

export const LoadingScreen = () => {
  const { nextScreen } = useStore();
  const [msgIndex, setMsgIndex] = useState(0);
  
  const messages = [
    "Gathering your birthday energy...",
    "Consulting the stars...",
    "Wrapping up something special...",
    "Almost ready... 🎂"
  ];
  const icons = ['🎂', '✨', '🎊', '🌟'];

  useEffect(() => {
    const interval = setInterval(() => {
      setMsgIndex(prev => {
        if (prev === messages.length - 1) {
          clearInterval(interval);
          setTimeout(nextScreen, 1200);
          return prev;
        }
        return prev + 1;
      });
    }, 1500);
    return () => clearInterval(interval);
  }, [nextScreen, messages.length]);

  return (
    <ScreenWrapper>
      <div className="w-full max-w-xs flex flex-col items-center">
        
        <div className="h-32 relative flex items-center justify-center mb-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={msgIndex}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0, 1.2, 1], opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="text-7xl absolute drop-shadow-xl"
            >
              {icons[msgIndex % icons.length]}
            </motion.div>
          </AnimatePresence>
        </div>
        
        <div className="h-12 relative w-full flex items-center justify-center text-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={msgIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="text-lg font-bold text-primary absolute w-full px-4"
            >
              {messages[msgIndex]}
            </motion.p>
          </AnimatePresence>
        </div>

        <div className="w-full h-2 bg-surface-container-highest rounded-full mt-10 overflow-hidden shadow-inner">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${((msgIndex + 1) / messages.length) * 100}%` }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="h-full bg-primary rounded-full"
          />
        </div>
      </div>
    </ScreenWrapper>
  );
};
