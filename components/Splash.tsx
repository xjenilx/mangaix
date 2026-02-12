
import React, { useEffect, useState } from 'react';

const Splash: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setStage(1), 500),
      setTimeout(() => setStage(2), 2000),
      setTimeout(() => onComplete(), 3000)
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-black z-[1000] flex flex-col items-center justify-center overflow-hidden">
      {/* Neural Background Grid */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-[radial-gradient(#e50914_1px,transparent_1px)] bg-[size:40px_40px] animate-[pulse_4s_infinite]" />
      </div>

      <div className={`transition-all duration-1000 ease-out flex flex-col items-center ${
        stage === 0 ? 'opacity-0 scale-50' : stage === 1 ? 'opacity-100 scale-110' : 'opacity-0 scale-150 blur-xl'
      }`}>
        <h1 className="text-8xl md:text-9xl font-netflix text-[#e50914] tracking-tighter drop-shadow-[0_0_30px_rgba(229,9,20,0.4)]">
          MANGAix
        </h1>
        <div className="mt-4 overflow-hidden h-1 w-48 bg-white/10 rounded-full relative">
          <div className="absolute inset-0 bg-[#e50914] animate-[shimmer_2s_infinite]" style={{
            backgroundImage: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)',
            backgroundSize: '200% 100%'
          }} />
        </div>
        <p className="mt-6 text-gray-500 font-bold uppercase tracking-[0.5em] text-xs animate-pulse">
          Neural Creation Engine
        </p>
      </div>

      <style>{`
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
      `}</style>
    </div>
  );
};

export default Splash;
