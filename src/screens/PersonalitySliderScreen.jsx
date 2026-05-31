import { useStore } from '../Store';
import { ScreenWrapper } from './ScreenWrapper';
import { motion } from 'framer-motion';
import { playSliderSound, playSkipSound } from '../utils/sounds';

export const PersonalitySliderScreen = () => {
  const { nextScreen, sliderValue, setSliderValue } = useStore();
  
  const getEmojiAndText = () => {
    if (sliderValue < 20) return { emoji: '😴', text: 'Total Couch Potato' };
    if (sliderValue < 40) return { emoji: '🙂', text: 'Chill & Relaxed' };
    if (sliderValue < 60) return { emoji: '😊', text: 'Perfectly Balanced' };
    if (sliderValue < 80) return { emoji: '🥳', text: 'Ready to Party' };
    return { emoji: '🤩', text: 'Absolute Firecracker!' };
  };

  const { emoji, text } = getEmojiAndText();

  return (
    <ScreenWrapper>
      <h2 className="text-3xl font-extrabold mb-4 text-center text-on-surface">Your Energy Level?</h2>
      <p className="text-on-surface-variant text-center mb-12 font-light">Drag to match your vibe today.</p>
      
      <motion.div 
        key={emoji}
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="text-8xl mb-4 drop-shadow-xl"
      >
        {emoji}
      </motion.div>
      <h3 className="text-xl font-bold text-primary mb-12 h-8">{text}</h3>
      
      <input 
        type="range" 
        min="0" max="100" 
        value={sliderValue}
        onChange={(e) => {
          setSliderValue(Number(e.target.value));
          if (Math.random() > 0.5) playSliderSound(e.target.value);
        }}
        className="w-full max-w-xs mb-16 h-3 rounded-full appearance-none outline-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-7 [&::-webkit-slider-thumb]:h-7 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:shadow-[0_0_0_3px_rgba(160,59,86,0.4)] [&::-webkit-slider-thumb]:cursor-grab"
        style={{ 
          background: `linear-gradient(to right, #93c5fd 0%, #818cf8 30%, #f472b6 70%, #ff85a1 100%)`
        }}
      />
      
      <button 
        onClick={() => {
          playSkipSound();
          nextScreen();
        }}
        className="w-full max-w-xs py-5 rounded-full bg-gradient-to-br from-secondary-container to-primary text-on-primary font-bold text-lg shadow-[0_10px_30px_rgba(255,133,161,0.25)] hover:scale-95 transition-transform active:scale-90"
      >
        Next
      </button>
    </ScreenWrapper>
  );
};
