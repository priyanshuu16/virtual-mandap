import React from 'react';
import { motion } from 'framer-motion';

export default function SacredAgniFire({ isHolding = false, isError = false }) {
  return (
    <div className="relative flex flex-col items-center justify-center my-4">
      {/* Background Radial Glow */}
      <motion.div
        animate={{
          scale: isHolding ? [1.1, 1.25, 1.15] : isError ? [1.1, 1.3, 1] : [1, 1.12, 1],
          opacity: isHolding ? [0.8, 1, 0.85] : isError ? [0.9, 0.4, 0.9] : [0.6, 0.8, 0.65],
        }}
        transition={{
          repeat: Infinity,
          duration: isHolding ? 1.2 : 2.5,
          ease: "easeInOut"
        }}
        className={`absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full filter blur-3xl pointer-events-none transition-colors duration-500 ${
          isError ? 'bg-red-600/40' : isHolding ? 'bg-amber-500/50' : 'bg-orange-600/30'
        }`}
      />

      {/* Traditional Havan Kund (Sacred Fireplace Vessel) Base */}
      <div className="relative z-10 w-64 sm:w-80 h-32 flex flex-col items-center justify-end">
        
        {/* Fire Flames Layer */}
        <div className="relative w-48 h-48 -mb-4 flex items-center justify-center">
          
          {/* Outer Orange Flame */}
          <motion.div
            animate={{
              scaleY: isHolding ? [1, 1.2, 0.95, 1.15, 1] : [1, 1.08, 0.92, 1.04, 1],
              scaleX: isHolding ? [1, 0.95, 1.05, 0.98, 1] : [1, 0.97, 1.03, 0.99, 1],
              rotate: [0, -1, 1.5, -0.5, 0],
            }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            className={`absolute bottom-0 w-36 h-44 rounded-b-full rounded-t-full filter blur-sm ${
              isError ? 'bg-gradient-to-t from-red-800 via-red-500 to-amber-400' : 'bg-gradient-to-t from-orange-800 via-amber-600 to-yellow-400'
            }`}
          />

          {/* Mid Yellow Flame */}
          <motion.div
            animate={{
              scaleY: isHolding ? [1.05, 1.25, 0.98, 1.18, 1.05] : [1, 1.12, 0.94, 1.08, 1],
              scaleX: isHolding ? [0.95, 1.05, 0.96, 1.02, 0.95] : [1, 0.98, 1.02, 0.99, 1],
              rotate: [0, 2, -2, 1, 0],
            }}
            transition={{ repeat: Infinity, duration: 1.4, ease: "easeInOut" }}
            className="absolute bottom-2 w-28 h-36 rounded-b-full rounded-t-full bg-gradient-to-t from-orange-600 via-yellow-400 to-amber-200 filter blur-[1px]"
          />

          {/* Inner Core Bright White/Gold Flame */}
          <motion.div
            animate={{
              scaleY: [1, 1.15, 0.9, 1.1, 1],
              scaleX: [1, 0.92, 1.08, 0.95, 1],
              opacity: [0.9, 1, 0.85, 1, 0.9]
            }}
            transition={{ repeat: Infinity, duration: 1.1, ease: "easeInOut" }}
            className="absolute bottom-4 w-16 h-24 rounded-b-full rounded-t-full bg-gradient-to-t from-amber-400 via-yellow-100 to-white shadow-[0_0_25px_#fff]"
          />

          {/* Floating Embers / Sparks */}
          {Array.from({ length: 8 }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ y: 0, opacity: 1, scale: Math.random() * 0.8 + 0.4 }}
              animate={{
                y: -120 - Math.random() * 60,
                x: (Math.random() - 0.5) * 60,
                opacity: [1, 0.8, 0],
                scale: [1, 0.5, 0.1]
              }}
              transition={{
                repeat: Infinity,
                duration: 1.5 + Math.random() * 1.5,
                delay: i * 0.25,
                ease: "easeOut"
              }}
              className="absolute bottom-10 w-2 h-2 rounded-full bg-amber-300 shadow-[0_0_8px_#ffd700]"
            />
          ))}
        </div>

        {/* Havan Kund Copper Metallic Vessel Stand */}
        <div className="relative w-full h-12 bg-gradient-to-r from-[#4a1c10] via-[#8c3b1e] to-[#4a1c10] rounded-t-lg rounded-b-xl border-t-2 border-amber-500/60 shadow-2xl flex flex-col items-center justify-center overflow-hidden">
          {/* Ornate Gold Trim */}
          <div className="w-11/12 h-1 bg-gradient-to-r from-amber-700 via-amber-300 to-amber-700 rounded-full mb-1 opacity-80" />
          
          {/* Sanskrit Symbol / Om Engraving */}
          <div className="text-amber-300/80 font-cinzel text-xs tracking-widest uppercase flex items-center gap-2">
            <span>✧</span>
            <span>पवित्र अग्नि</span>
            <span>✧</span>
          </div>

          <div className="w-full h-1 bg-gradient-to-r from-transparent via-amber-500/30 to-transparent mt-1" />
        </div>

        {/* Havan Base Pedestal */}
        <div className="w-11/12 h-4 bg-gradient-to-r from-[#21090f] via-[#3d121c] to-[#21090f] rounded-b-md border-t border-amber-900/50 shadow-md" />
      </div>

      {/* Floating Sacred Aura Label */}
      <motion.p 
        animate={{ opacity: [0.7, 1, 0.7] }}
        transition={{ repeat: Infinity, duration: 3 }}
        className="mt-3 text-xs tracking-[0.25em] font-cinzel uppercase text-amber-300/80"
      >
        Pavitra Agni • Sacred Flame
      </motion.p>
    </div>
  );
}
