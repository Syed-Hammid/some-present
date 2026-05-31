import { useStore } from '../Store';
import { ScreenWrapper } from './ScreenWrapper';
import { motion } from 'framer-motion';
import { playSkipSound, playSparkleSound } from '../utils/sounds';

export const MakeWishScreen = () => {
  const { nextScreen, wishText, setWishText } = useStore();
  
  const stars = Array.from({ length: 10 }).map((_, i) => ({
    id: i,
    top: `${Math.random() * 100}%`,
    left: `${Math.random() * 100}%`,
    delay: Math.random() * 2,
    dur: 1.5 + Math.random() * 2
  }));

  const handleWish = () => {
    if (wishText.trim()) {
      playSparkleSound();
      nextScreen();
    }
  };

  return (
    <ScreenWrapper>
      {/* Dark background — renders inside the animation, no flash */}
      <div 
        className="absolute inset-0"
        style={{ background: 'linear-gradient(180deg, #2d1f4e 0%, #1a0f2e 100%)' }}
      />
      {/* Star Field */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {stars.map(star => (
          <motion.div
            key={star.id}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{ top: star.top, left: star.left }}
            animate={{ opacity: [0.2, 0.8, 0.2] }}
            transition={{ duration: star.dur, delay: star.delay, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
      </div>

      <div className="relative z-10 w-full max-w-xs flex flex-col items-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-6xl mb-6 drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]"
        >
          🌠
        </motion.div>
        
        <h2 className="text-3xl font-extrabold mb-3 text-center text-white drop-shadow-md leading-tight">
          Close your eyes... <br/> and make a wish
        </h2>
        <p className="text-white/70 text-center mb-10 font-light text-lg">
          The universe is listening
        </p>

        <textarea 
          value={wishText}
          onChange={(e) => setWishText(e.target.value)}
          className="w-full h-40 p-6 rounded-3xl border border-white/30 bg-white/10 mb-6 focus:ring-4 focus:ring-primary/50 focus:border-white/50 outline-none resize-none shadow-inner text-lg text-white placeholder:text-white/40 backdrop-blur-sm transition-all"
          placeholder="I wish for..."
        />
        
        <button 
          onClick={handleWish}
          className="w-full py-5 mb-4 rounded-full bg-gradient-to-br from-secondary-container to-primary text-on-primary font-bold text-xl shadow-[0_10px_30px_rgba(255,133,161,0.3)] hover:scale-105 active:scale-95 transition-all"
        >
          Submit Wish
        </button>

        <button 
          onClick={() => {
            playSkipSound();
            nextScreen();
          }}
          className="w-full py-4 rounded-full bg-white/5 text-white/50 font-bold hover:bg-white/10 transition-colors"
        >
          Skip
        </button>
      </div>
    </ScreenWrapper>
  );
};
