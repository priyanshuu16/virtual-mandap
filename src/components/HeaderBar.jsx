import React from 'react';
import { Heart, Sparkles, RefreshCw, Users, ShieldAlert } from 'lucide-react';

export default function HeaderBar({ syncState }) {
  const {
    role,
    selectRole,
    roomCode,
    roomState,
    simulatorMode,
    setSimulatorMode,
    isConfigured,
    resetMandap
  } = syncState;

  const partnerRole = role === 'sanyam' ? 'architaaa' : 'sanyam';
  const partnerOnline = roomState.presence?.[partnerRole]?.online;

  return (
    <header className="relative z-20 w-full px-4 py-3 bg-[#11050b]/80 backdrop-blur-md border-b border-amber-500/20 flex flex-wrap items-center justify-between gap-3 text-sm">
      {/* Title / Brand */}
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-600 to-red-600 flex items-center justify-center shadow-[0_0_12px_rgba(255,180,0,0.5)]">
          <Heart className="w-4 h-4 text-amber-100 fill-amber-100 animate-pulse" />
        </div>
        <div>
          <h1 className="font-cinzel text-amber-200 font-bold tracking-wider text-base sm:text-lg flex items-center gap-1.5">
            <span>Sanyam</span>
            <span className="text-red-400 font-script text-xl">&amp;</span>
            <span>Architaaa</span>
          </h1>
          <p className="text-[10px] text-amber-400/70 font-cinzel tracking-widest uppercase">
            Synchronized Virtual Mandap
          </p>
        </div>
      </div>

      {/* Connection & Presence Info */}
      <div className="flex items-center gap-2 bg-black/40 px-3 py-1.5 rounded-full border border-amber-500/20">
        <span className={`w-2.5 h-2.5 rounded-full ${partnerOnline ? 'bg-emerald-400 shadow-[0_0_8px_#34d399]' : 'bg-amber-500 animate-ping'}`} />
        <span className="text-xs font-medium text-amber-200">
          Partner ({partnerRole === 'sanyam' ? 'Sanyam' : 'Architaaa'}):{' '}
          <strong className={partnerOnline ? 'text-emerald-400' : 'text-amber-400'}>
            {partnerOnline ? 'Connected' : 'Waiting...'}
          </strong>
        </span>
      </div>

      {/* Quick Controls */}
      <div className="flex items-center gap-2">
        {/* Role Toggle */}
        <div className="flex bg-amber-950/60 p-0.5 rounded-lg border border-amber-500/30">
          <button
            onClick={() => selectRole('sanyam')}
            className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-all ${
              role === 'sanyam'
                ? 'bg-gradient-to-r from-amber-600 to-red-700 text-white shadow-md'
                : 'text-amber-300/70 hover:text-amber-200'
            }`}
          >
            Sanyam
          </button>
          <button
            onClick={() => selectRole('architaaa')}
            className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-all ${
              role === 'architaaa'
                ? 'bg-gradient-to-r from-amber-600 to-red-700 text-white shadow-md'
                : 'text-amber-300/70 hover:text-amber-200'
            }`}
          >
            Architaaa
          </button>
        </div>

        {/* Test Simulator Toggle Button */}
        <button
          onClick={() => setSimulatorMode(!simulatorMode)}
          title="Toggle Dual-Partner Simulator Controls"
          className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold border transition-all ${
            simulatorMode
              ? 'bg-amber-500 text-black border-amber-300 shadow-[0_0_12px_rgba(255,215,0,0.5)]'
              : 'bg-black/50 text-amber-300 border-amber-500/30 hover:border-amber-400'
          }`}
        >
          <Users className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Partner Simulator</span>
        </button>

        {/* Reset Mandap Session */}
        <button
          onClick={resetMandap}
          title="Reset Mandap Session"
          className="p-1.5 rounded-lg bg-red-950/40 text-red-300 border border-red-800/40 hover:bg-red-900/60 transition-all"
        >
          <RefreshCw className="w-3.5 h-3.5" />
        </button>
      </div>
    </header>
  );
}
