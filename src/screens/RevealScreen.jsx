import { useEffect, useState, useRef } from 'react';
import { useStore } from '../Store';
import { ScreenWrapper } from './ScreenWrapper';
import { motion } from 'framer-motion';
import { stopBackgroundMusic, playHappyBirthdaySong, pauseHappyBirthdaySong } from '../utils/sounds';

// Custom Confetti Canvas implementation
const ConfettiCanvas = () => {
  const canvasRef = useRef(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;
    
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resize);
    resize();
    
    const colors = ['#ff85a1', '#feb289', '#d2bfea', '#ffffff', '#a03b56', '#ffb1c0'];
    const shapes = ['circle', 'rect', 'star'];
    
    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height - canvas.height;
        this.r = Math.random() * 4 + 4;
        this.d = Math.random() * 150 + 10;
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.shape = shapes[Math.floor(Math.random() * shapes.length)];
        this.tilt = Math.floor(Math.random() * 10) - 10;
        this.tiltAngleInc = (Math.random() * 0.07) + 0.05;
        this.tiltAngle = 0;
        this.speed = Math.random() * 2 + 2;
      }
      
      draw() {
        ctx.beginPath();
        ctx.lineWidth = this.r;
        ctx.strokeStyle = this.color;
        ctx.fillStyle = this.color;
        
        const x = this.x + Math.sin(this.tiltAngle) * 20; // wobble
        
        if (this.shape === 'circle') {
          ctx.arc(x, this.y, this.r, 0, Math.PI * 2, false);
          ctx.fill();
        } else if (this.shape === 'rect') {
          ctx.rect(x - this.r, this.y - this.r, this.r * 2, this.r * 2);
          ctx.fill();
        } else if (this.shape === 'star') {
          const spikes = 5;
          const outerRadius = this.r * 1.5;
          const innerRadius = this.r * 0.5;
          let rot = Math.PI / 2 * 3;
          let cx = x;
          let cy = this.y;
          let step = Math.PI / spikes;

          ctx.beginPath();
          ctx.moveTo(cx, cy - outerRadius);
          for (let i = 0; i < spikes; i++) {
            cx = x + Math.cos(rot) * outerRadius;
            cy = this.y + Math.sin(rot) * outerRadius;
            ctx.lineTo(cx, cy);
            rot += step;

            cx = x + Math.cos(rot) * innerRadius;
            cy = this.y + Math.sin(rot) * innerRadius;
            ctx.lineTo(cx, cy);
            rot += step;
          }
          ctx.lineTo(x, this.y - outerRadius);
          ctx.closePath();
          ctx.fill();
        }
      }
    }
    
    const particles = Array.from({ length: 150 }).map(() => new Particle());
    
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.tiltAngle += p.tiltAngleInc;
        p.y += (Math.cos(p.d) + p.speed + p.r / 2) / 2;
        p.x += Math.sin(p.d) * 0.5;
        
        if (p.y > canvas.height) {
          p.x = Math.random() * canvas.width;
          p.y = -20;
          p.tilt = Math.floor(Math.random() * 10) - 10;
        }
        p.draw();
      });
      animationId = requestAnimationFrame(render);
    };
    
    render();
    
    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 z-50 pointer-events-none" />;
};

export const RevealScreen = () => {
  const { wishText, birthdayPersonName, birthdayPersonPhoto } = useStore();
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    stopBackgroundMusic();
    playHappyBirthdaySong();
    setIsPlaying(true);
    
    // Song is ~20 seconds long
    const t = setTimeout(() => {
      setIsPlaying(false);
    }, 20000);

    return () => clearTimeout(t);
  }, []);

  const togglePlay = () => {
    if (isPlaying) {
      pauseHappyBirthdaySong();
      setIsPlaying(false);
    } else {
      playHappyBirthdaySong();
      setIsPlaying(true);
    }
  };

  return (
    <ScreenWrapper className="!p-0 justify-start overflow-y-auto overflow-x-hidden relative h-full">
      <ConfettiCanvas />

      {/* Photo Section */}
      <div 
        className="absolute top-0 left-0 w-full h-[65vh] z-0 overflow-hidden"
        style={{
          WebkitMaskImage: 'linear-gradient(to bottom, black 40%, rgba(0,0,0,0.85) 60%, transparent 95%)',
          maskImage: 'linear-gradient(to bottom, black 40%, rgba(0,0,0,0.85) 60%, transparent 95%)'
        }}
      >
        <img 
          src={birthdayPersonPhoto} 
          alt="Birthday Person"
          className="w-full h-full object-cover"
        />
        {/* Golden Radial Vignette */}
        <div 
          className="absolute inset-0 mix-blend-multiply pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at center, transparent 30%, rgba(180,120,40,0.3) 100%)' }}
        />
      </div>

      {/* Music Toggle Button */}
      <button 
        onClick={togglePlay}
        className="absolute top-6 right-6 w-10 h-10 rounded-full bg-surface-container-lowest/30 backdrop-blur-md flex items-center justify-center text-xl shadow-lg z-50 text-white border border-white/20 hover:scale-105 transition-transform"
      >
        {isPlaying ? '🎵' : '🔇'}
      </button>

      {/* Content Section */}
      <div className="relative z-10 w-full min-h-full flex flex-col items-center pt-[52vh] px-6 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 100, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.2 }}
          className="flex flex-col items-center w-full"
        >
          <h1 className="text-[44px] font-black uppercase text-primary text-center leading-[1.1] mb-6 drop-shadow-[0_0_15px_rgba(255,255,255,0.8)]">
            HAPPY BIRTHDAY! 🎉
          </h1>

          {wishText && (
            <div className="inline-block bg-surface-container-lowest/50 backdrop-blur-xl rounded-full px-6 py-3 border border-white/40 shadow-sm mb-6">
              <p className="text-on-surface font-medium italic">Your wish: {wishText} 🌠</p>
            </div>
          )}

          <p className="font-light text-center text-on-surface/90 text-lg mb-8 max-w-xs">
            We hope this year brings you as much joy as you bring to everyone around you. Keep shining!
          </p>

          <p className="text-sm font-bold uppercase tracking-widest text-on-surface-variant flex items-center gap-2 mb-12">
            With all our love ❤️
          </p>

          <div className="relative flex flex-col items-center mt-auto">
            <motion.div 
              animate={{ y: [-10, 10, -10] }}
              transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
              className="text-[120px] drop-shadow-xl"
            >
              🎂
            </motion.div>
            <div className="w-24 h-4 bg-primary/20 blur-md rounded-full mt-2" />
          </div>
        </motion.div>
      </div>
    </ScreenWrapper>
  );
};
