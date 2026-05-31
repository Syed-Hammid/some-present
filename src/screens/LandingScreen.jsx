import { useStore } from '../Store';
import { ScreenWrapper } from './ScreenWrapper';
import { motion } from 'framer-motion';
import { playSelectSound, startBackgroundMusic } from '../utils/sounds';

export const LandingScreen = () => {
  const { nextScreen } = useStore();

  const floatingIcons = [
    { emoji: '❤️', top: '10%', left: '15%', delay: 0, dur: 6 },
    { emoji: '⭐', top: '25%', left: '80%', delay: 1, dur: 7 },
    { emoji: '🎉', top: '70%', left: '10%', delay: 2, dur: 8 },
    { emoji: '✨', top: '60%', left: '85%', delay: 1.5, dur: 6.5 },
    { emoji: '❤️', top: '85%', left: '75%', delay: 0.5, dur: 7.5 }
  ];

  return (
    <ScreenWrapper>
      {/* Background Floating Icons */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {floatingIcons.map((icon, i) => (
          <motion.div
            key={i}
            className="absolute text-2xl opacity-60"
            style={{ top: icon.top, left: icon.left }}
            animate={{ y: [0, -20, 0] }}
            transition={{
              duration: icon.dur,
              repeat: Infinity,
              delay: icon.delay,
              ease: "easeInOut"
            }}
          >
            {icon.emoji}
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 w-full flex flex-col items-center">
        {/* Main Cake Illustration */}
        <motion.div
          initial={{ scale: 0.5, opacity: 0, y: 50 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          className="text-[180px] drop-shadow-2xl mb-8 leading-none"
        >
          🎂
        </motion.div>

        <h1 className="text-4xl font-black text-primary mb-4 text-center leading-tight tracking-tight">
          Someone made something special for you 🎂
        </h1>
        <p className="text-lg text-on-surface-variant text-center mb-12 font-light px-4">
          A little journey before your big surprise...
        </p>

        <motion.button 
          onClick={() => {
            playSelectSound();
            startBackgroundMusic();
            nextScreen();
          }}
          animate={{ 
            boxShadow: [
              "0px 0px 0px rgba(255,133,161,0.4)", 
              "0px 0px 20px 10px rgba(255,133,161,0.4)", 
              "0px 0px 0px rgba(255,133,161,0.4)"
            ] 
          }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-full max-w-xs py-5 rounded-full bg-gradient-to-r from-secondary-container to-primary-container text-on-primary-container font-bold text-xl hover:scale-105 active:scale-95 z-20 relative"
        >
          Let's Go! 🎉
        </motion.button>
      </div>
    </ScreenWrapper>
  );
};
