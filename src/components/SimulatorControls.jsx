import React from 'react';
import { motion } from 'framer-motion';
import { Users, Hand, Heart, Check, Play, RefreshCw, X } from 'lucide-react';

export default function SimulatorControls({ syncState }) {
  const {
    role,
    partnerRole,
    roomState,
    setSimulatorMode,
    togglePartnerPresence,
    togglePartnerReady,
    togglePartnerHolding,
    togglePartnerPromise
  } = syncState;

  const partnerName = partnerRole === 'sanyam' ? 'Sanyam' : 'Architaaa';
  const partnerOnline = roomState.presence?.[partnerRole]?.online;
  const partnerReady = roomState.readyToEnter?.[partnerRole];
  const partnerHolding = roomState.holdingHand?.[partnerRole];
  const partnerPromised = roomState.promised?.[partnerRole];

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 50 }}
      className="fixed bottom-4 right-4 z-50 w-80 glass-panel-dark rounded-2xl p-4 border-2 border-amber-500/50 shadow-[0_0_40px_rgba(255,215,0,0.4)] text-xs text-amber-100"
    >
      <div className="flex items-center justify-between border-b border-amber-500/30 pb-2 mb-3">
        <div className="flex items-center gap-1.5 font-cinzel font-bold text-amber-300">
          <Users className="w-4 h-4 text-amber-400" />
          <span>Partner Simulator ({partnerName})</span>
        </div>
        <button
          onClick={() => setSimulatorMode(false)}
          className="text-amber-400/60 hover:text-amber-200 p-0.5 rounded"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <p className="text-[11px] text-amber-300/70 mb-3">
        Simulate actions for <strong>{partnerName}</strong> directly in this window:
      </p>

      <div className="space-y-2">
        {/* Toggle Presence */}
        <button
          onClick={togglePartnerPresence}
          className={`w-full py-2 px-3 rounded-lg border font-semibold flex items-center justify-between transition-all ${
            partnerOnline
              ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-300'
              : 'bg-black/40 border-amber-500/30 text-amber-300/70'
          }`}
        >
          <span>1. Presence ({partnerName})</span>
          <span className="font-bold">{partnerOnline ? 'ONLINE ✓' : 'OFFLINE'}</span>
        </button>

        {/* Toggle Ready to Enter Mandap */}
        <button
          onClick={togglePartnerReady}
          className={`w-full py-2 px-3 rounded-lg border font-semibold flex items-center justify-between transition-all ${
            partnerReady
              ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-300'
              : 'bg-black/40 border-amber-500/30 text-amber-300/70'
          }`}
        >
          <span>2. Enter Mandap ({partnerName})</span>
          <span className="font-bold">{partnerReady ? 'READY ✓' : 'NOT READY'}</span>
        </button>

        {/* Toggle Press & Hold Hand */}
        <button
          onMouseDown={togglePartnerHolding}
          onMouseUp={togglePartnerHolding}
          className={`w-full py-2 px-3 rounded-lg border font-semibold flex items-center justify-between transition-all ${
            partnerHolding
              ? 'bg-amber-500 text-black font-bold shadow-[0_0_12px_rgba(255,215,0,0.6)]'
              : 'bg-black/40 border-amber-500/30 text-amber-300/70'
          }`}
        >
          <span>3. Hold Hand ({partnerName})</span>
          <span className="font-bold">{partnerHolding ? 'HOLDING 🤝' : 'RELEASED'}</span>
        </button>

        {/* Toggle I Promise */}
        <button
          onClick={togglePartnerPromise}
          className={`w-full py-2 px-3 rounded-lg border font-semibold flex items-center justify-between transition-all ${
            partnerPromised
              ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-300'
              : 'bg-black/40 border-amber-500/30 text-amber-300/70'
          }`}
        >
          <span>4. Click Promise ({partnerName})</span>
          <span className="font-bold">{partnerPromised ? 'PROMISED ❤️' : 'PENDING'}</span>
        </button>
      </div>

      <div className="mt-3 pt-2 border-t border-amber-500/20 text-[10px] text-amber-400/60 text-center">
        Tip: You can also open 2 separate browser tabs to test real-time sync across windows!
      </div>
    </motion.div>
  );
}
