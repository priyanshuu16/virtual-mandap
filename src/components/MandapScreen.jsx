import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Flame, ShieldAlert, Sparkles, Hand } from 'lucide-react';
import SacredAgniFire from './SacredAgniFire';
import MarigoldPetals from './MarigoldPetals';

const VOW_TITLES = [
  { num: 1, name: "Pratham Phera", topic: "Nourishment & Support" },
  { num: 2, name: "Dwitiya Phera", topic: "Strength & Harmony" },
  { num: 3, name: "Tritiya Phera", topic: "Prosperity & Dreams" },
  { num: 4, name: "Chaturtha Phera", topic: "Family & Joy" },
  { num: 5, name: "Panchama Phera", topic: "Love & Trust" },
  { num: 6, name: "Shashth Phera", topic: "Health & Togetherness" },
  { num: 7, name: "Saptama Phera", topic: "Lifelong Companionship" },
];

export default function MandapScreen({ syncState }) {
  const {
    role,
    partnerRole,
    roomState,
    startHoldingHand,
    stopHoldingHand
  } = syncState;

  const [isPressing, setIsPressing] = useState(false);

  const currentVow = VOW_TITLES[roomState.currentVowIndex || 0] || VOW_TITLES[0];

  const myHolding = roomState.holdingHand?.[role];
  const partnerHolding = roomState.holdingHand?.[partnerRole];
  const bothHolding = myHolding && partnerHolding;
  const isOneHolding = (myHolding || partnerHolding) && !bothHolding;

  const pheraPercent = Math.min(100, roomState.pheraProgress || 0);

  const myName = role === 'sanyam' ? 'Sanyam' : 'Architaaa';
  const partnerName = partnerRole === 'sanyam' ? 'Sanyam' : 'Architaaa';

  const handlePointerDown = (e) => {
    e.preventDefault();
    setIsPressing(true);
    startHoldingHand();
  };

  const handlePointerUp = () => {
    setIsPressing(false);
    stopHoldingHand();
  };

  return (
    <div className="relative min-h-[calc(100vh-60px)] flex flex-col items-center justify-between p-4 sm:p-6 overflow-hidden select-none">
      <MarigoldPetals count={30} />

      {/* Top Header Card: Current Phera Info */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-lg glass-panel-dark rounded-2xl p-4 text-center border border-amber-500/30 shadow-[0_0_30px_rgba(255,180,0,0.15)]"
      >
        <div className="flex items-center justify-between text-xs text-amber-400 font-cinzel font-semibold tracking-wider">
          <span>PHERA {currentVow.num} OF 7</span>
          <span className="text-amber-200">{currentVow.name}</span>
        </div>
        <h3 className="text-lg sm:text-xl font-bold font-playfair gold-gradient-text mt-1">
          {currentVow.topic}
        </h3>
      </motion.div>

      {/* Central Visual: Sacred Agni with SVG Circular Phera Gauge */}
      <div className="relative z-10 my-auto flex flex-col items-center justify-center">
        {/* SVG Circular Progress Ring */}
        <div className="relative flex items-center justify-center">
          <svg className="w-80 h-80 sm:w-96 sm:h-96 -rotate-90 transform pointer-events-none">
            {/* Outer Track Ring */}
            <circle
              cx="50%"
              cy="50%"
              r="42%"
              className="stroke-amber-950/40 fill-none"
              strokeWidth="10"
            />
            
            {/* Animated Filling Circular Ring */}
            <circle
              cx="50%"
              cy="50%"
              r="42%"
              className={`fill-none transition-all duration-150 ${
                isOneHolding && pheraPercent === 0 
                  ? 'stroke-red-600 shadow-[0_0_20px_#dc2626]' 
                  : 'stroke-gradient-to-r stroke-amber-400 shadow-[0_0_25px_#f59e0b]'
              }`}
              strokeWidth="12"
              strokeDasharray={2 * Math.PI * 150}
              strokeDashoffset={2 * Math.PI * 150 * (1 - pheraPercent / 100)}
              strokeLinecap="round"
            />
          </svg>

          {/* Central Sacred Agni Fire */}
          <div className="absolute inset-0 flex items-center justify-center">
            <SacredAgniFire isHolding={bothHolding} isError={isOneHolding && pheraPercent === 0} />
          </div>
        </div>

        {/* Progress Percentage Badge */}
        <div className="mt-2 flex items-center gap-2">
          <span className="font-cinzel text-xs font-bold tracking-widest text-amber-300 uppercase">
            Phera Progress:
          </span>
          <span className={`font-mono text-base font-bold ${bothHolding ? 'text-emerald-400' : 'text-amber-200'}`}>
            {Math.round(pheraPercent)}%
          </span>
        </div>
      </div>

      {/* Real-time Hand Holding Status Banner */}
      <div className="relative z-10 w-full max-w-md my-2 text-center">
        <AnimatePresence mode="wait">
          {bothHolding ? (
            <motion.div
              key="both"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="p-3.5 rounded-2xl bg-emerald-950/80 border border-emerald-500/50 text-emerald-200 text-sm font-semibold flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(16,185,129,0.3)] animate-pulse"
            >
              <Heart className="w-5 h-5 text-emerald-400 fill-emerald-400" />
              <span>Both holding hands! Taking Phera {currentVow.num} around the Agni...</span>
            </motion.div>
          ) : isOneHolding ? (
            <motion.div
              key="one"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="p-3.5 rounded-2xl bg-red-950/80 border border-red-500/50 text-red-200 text-sm font-semibold flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(239,68,68,0.3)]"
            >
              <ShieldAlert className="w-5 h-5 text-red-400 animate-bounce" />
              <span>
                {myHolding
                  ? `Holding! Waiting for ${partnerName} to press & hold...`
                  : `${partnerName} is holding! Quick, press & hold your hand!`}
              </span>
            </motion.div>
          ) : (
            <motion.div
              key="none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="p-3.5 rounded-2xl bg-black/60 border border-amber-500/20 text-amber-300/80 text-xs sm:text-sm font-medium flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Both partners must press &amp; hold "Hold My Hand" together.</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Hold My Hand Prominent Button */}
      <div className="relative z-10 w-full max-w-md pb-4 flex flex-col items-center">
        <motion.button
          onMouseDown={handlePointerDown}
          onMouseUp={handlePointerUp}
          onMouseLeave={handlePointerUp}
          onTouchStart={handlePointerDown}
          onTouchEnd={handlePointerUp}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.95 }}
          className={`w-full py-5 px-8 rounded-3xl font-cinzel font-bold text-lg sm:text-xl tracking-wider transition-all select-none flex items-center justify-center gap-3 cursor-pointer ${
            myHolding
              ? 'bg-gradient-to-r from-amber-600 via-amber-400 to-amber-600 text-black shadow-[0_0_40px_rgba(255,215,0,0.8)] border-2 border-yellow-200 scale-98'
              : 'bg-gradient-to-r from-red-800 via-amber-700 to-red-900 text-amber-100 shadow-[0_0_30px_rgba(184,15,38,0.5)] hover:shadow-[0_0_50px_rgba(255,180,0,0.6)] border border-amber-500/40 animate-pulse-ring'
          }`}
        >
          <Hand className={`w-6 h-6 ${myHolding ? 'text-black fill-black animate-bounce' : 'text-amber-300'}`} />
          <span>{myHolding ? '🤝 Holding Hand...' : '🤝 Hold My Hand'}</span>
        </motion.button>

        <p className="mt-2 text-[11px] text-amber-400/60 tracking-wide uppercase font-cinzel">
          Press &amp; Hold to walk around the sacred fire
        </p>
      </div>
    </div>
  );
}
