import  { useState, useEffect } from 'react';
import { Link } from 'react-router'; 
import { motion } from 'framer-motion';

const ComingSoon = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0, hours: 0, minutes: 0, seconds: 0
  });

  const launchDate = new Date('2026-06-01T00:00:00').getTime();

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = launchDate - now;

      setTimeLeft({
        days: Math.max(0, Math.floor(distance / (1000 * 60 * 60 * 24))),
        hours: Math.max(0, Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))),
        minutes: Math.max(0, Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60))),
        seconds: Math.max(0, Math.floor((distance % (1000 * 60)) / 1000)),
      });

      if (distance < 0) clearInterval(timer);
    }, 1000);

    return () => clearInterval(timer);
  }, [launchDate]);

  return (
    <div className="min-h-screen bg-neutral-950 flex flex-col items-center justify-center text-white p-6 selection:bg-indigo-500/30">
      
      {/* Decorative background element */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-64 bg-indigo-600/20 blur-[120px] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl text-center z-10"
      >
        <span className="px-3 py-1 text-sm font-medium border border-white/10 rounded-full bg-white/5 text-indigo-300">
          Work in progress
        </span>
        
        <h1 className="mt-8 text-5xl font-bold tracking-tight sm:text-7xl">
          Something new is <br /> 
          <span className="text-indigo-400">brewing.</span>
        </h1>
        
        <p className="mt-6 text-neutral-400 text-lg sm:text-xl max-w-lg mx-auto leading-relaxed">
          We're building something special. In the meantime, feel free to explore the rest of our site.
        </p>

        {/* Countdown */}
        <div className="mt-12 flex justify-center gap-3 sm:gap-6">
          {Object.entries(timeLeft).map(([unit, value]) => (
            <div key={unit} className="flex flex-col items-center min-w-[70px] sm:min-w-[90px]">
              <span className="text-3xl sm:text-5xl font-bold text-white">
                {String(value).padStart(2, '0')}
              </span>
              <span className="mt-1 uppercase text-[10px] tracking-[0.2em] text-neutral-500 font-bold">
                {unit}
              </span>
            </div>
          ))}
        </div>

        {/* Home Button */}
        <div className="mt-12">
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-white text-black hover:bg-neutral-200 font-semibold py-4 px-10 rounded-xl transition-all active:scale-95 shadow-lg shadow-white/5"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
            </svg>
            Return to Homepage
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default ComingSoon;