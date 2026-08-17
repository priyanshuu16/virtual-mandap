import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, UserCheck, Flame, ShieldAlert, KeyRound } from 'lucide-react';
import MarigoldPetals from './MarigoldPetals';

export default function LobbyScreen({ syncState }) {
  const {
    role,
    selectRole,
    partnerRole,
    roomState,
    toggleReadyToEnter,
    isConfigured
  } = syncState;

  const myPresence = roomState.presence?.[role]?.online;
  const partnerPresence = roomState.presence?.[partnerRole]?.online;
  const bothConnected = myPresence && partnerPresence;

  const myReady = roomState.readyToEnter?.[role];
  const partnerReady = roomState.readyToEnter?.[partnerRole];

  const myName = role === 'sanyam' ? 'Sanyam' : 'Architaaa';
  const partnerName = partnerRole === 'sanyam' ? 'Sanyam' : 'Architaaa';

  return (
    <div className="relative min-h-[calc(100vh-60px)] flex flex-col items-center justify-center p-4 sm:p-6 overflow-hidden">
      {/* Background Marigold Petals */}
      <MarigoldPetals count={40} />

      {/* Main Glassmorphism Card */}
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="relative z-10 w-full max-w-lg glass-panel rounded-3xl p-6 sm:p-10 shadow-[0_0_50px_rgba(184,15,38,0.25)] border border-amber-500/30 text-center flex flex-col items-center gap-6"
      >
        {/* Header Om & Floral Motif */}
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-600 via-red-600 to-amber-700 p-[2px] shadow-[0_0_20px_rgba(255,215,0,0.4)]">
            <div className="w-full h-full bg-[#18070e] rounded-full flex items-center justify-center">
              <span className="font-cinzel text-amber-300 text-2xl font-bold">ॐ</span>
            </div>
          </div>
          <span className="mt-3 font-cinzel text-amber-400/80 text-xs tracking-[0.3em] uppercase">
            Shubh Vivah Mandap
          </span>
          <h2 className="mt-1 font-cinzel text-2xl sm:text-3xl font-bold text-amber-100 gold-gradient-text">
            Virtual Saat Phere
          </h2>
        </div>

        {/* Partner Connection Status Badges */}
        <div className="w-full grid grid-cols-2 gap-3 my-2">
          {/* My Card */}
          <div className={`p-3.5 rounded-2xl border transition-all ${
            myPresence 
              ? 'bg-amber-950/40 border-amber-500/40 text-amber-200'
              : 'bg-black/40 border-red-900/30 text-amber-400/60'
          }`}>
            <div className="flex items-center justify-between">
              <span className="text-xs font-cinzel tracking-wider text-amber-300 font-semibold">{myName}</span>
              <span className={`w-2.5 h-2.5 rounded-full ${myPresence ? 'bg-emerald-400 shadow-[0_0_8px_#34d399]' : 'bg-red-500'}`} />
            </div>
            <p className="text-[11px] mt-1 font-medium text-left">
              {myPresence ? (myReady ? '✓ Ready at Mandap' : 'Connected') : 'Connecting...'}
            </p>
          </div>

          {/* Partner Card */}
          <div className={`p-3.5 rounded-2xl border transition-all ${
            partnerPresence 
              ? 'bg-amber-950/40 border-amber-500/40 text-amber-200'
              : 'bg-black/40 border-red-900/30 text-amber-400/60'
          }`}>
            <div className="flex items-center justify-between">
              <span className="text-xs font-cinzel tracking-wider text-amber-300 font-semibold">{partnerName}</span>
              <span className={`w-2.5 h-2.5 rounded-full ${partnerPresence ? 'bg-emerald-400 shadow-[0_0_8px_#34d399]' : 'bg-amber-500 animate-ping'}`} />
            </div>
            <p className="text-[11px] mt-1 font-medium text-left">
              {partnerPresence ? (partnerReady ? '✓ Ready at Mandap' : 'Connected') : 'Waiting to join...'}
            </p>
          </div>
        </div>

        {/* Main Status Text & Interactive Button */}
        <div className="w-full py-2">
          {!bothConnected ? (
            <div className="space-y-3">
              <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-500/20 text-amber-200 text-sm flex items-center justify-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400 animate-spin" />
                <span>Waiting for your partner ({partnerName}) to arrive at the Mandap...</span>
              </div>
              <p className="text-xs text-amber-300/60">
                Share this link or open a 2nd tab/window to join as {partnerName}.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-amber-100 font-medium text-base sm:text-lg">
                Both partners connected. Ready to take the 7 Vows?
              </p>
              
              <div className="text-xs text-amber-300/70">
                {myReady && !partnerReady && (
                  <p className="text-amber-400 font-semibold animate-pulse">
                    You are ready! Waiting for {partnerName} to click Enter Mandap...
                  </p>
                )}
                {!myReady && partnerReady && (
                  <p className="text-emerald-400 font-semibold">
                    {partnerName} is waiting for you at the Mandap!
                  </p>
                )}
                {myReady && partnerReady && (
                  <p className="text-amber-300 font-semibold">
                    Both ready! Entering Sacred Mandap...
                  </p>
                )}
              </div>

              {/* Glowing Gold "Enter Mandap" Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                onClick={toggleReadyToEnter}
                className={`w-full py-4 px-6 rounded-2xl font-cinzel font-bold text-base sm:text-lg tracking-wider transition-all flex items-center justify-center gap-3 ${
                  myReady
                    ? 'bg-emerald-600 text-white shadow-[0_0_25px_rgba(16,185,129,0.5)] border border-emerald-400'
                    : 'bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-600 text-black shadow-[0_0_30px_rgba(255,215,0,0.5)] hover:shadow-[0_0_45px_rgba(255,215,0,0.8)] border border-amber-200'
                }`}
              >
                <Flame className={`w-5 h-5 ${myReady ? 'text-white' : 'text-amber-950 fill-amber-950'}`} />
                <span>{myReady ? '✓ Ready! Waiting for Partner' : 'Enter Mandap'}</span>
              </motion.button>
            </div>
          )}
        </div>

        {/* User Identity Indicator */}
        <div className="w-full pt-4 border-t border-amber-500/20 flex flex-wrap items-center justify-between text-xs text-amber-300/70">
          <span>You are logged in as: <strong className="text-amber-200">{myName}</strong></span>
          <button
            onClick={() => selectRole(role === 'sanyam' ? 'architaaa' : 'sanyam')}
            className="text-amber-400 hover:text-amber-200 underline font-semibold"
          >
            Switch to {partnerName}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
