import React, { useEffect } from 'react';
import { useSyncState } from './hooks/useSyncState';
import HeaderBar from './components/HeaderBar';
import LobbyScreen from './components/LobbyScreen';
import MandapScreen from './components/MandapScreen';
import VowModal from './components/VowModal';
import CertificateScreen from './components/CertificateScreen';
import SimulatorControls from './components/SimulatorControls';

export default function App() {
  const syncState = useSyncState('sanyam');
  const { roomState, simulatorMode } = syncState;

  // Web Audio subtle chime on screen transitions
  useEffect(() => {
    try {
      if (typeof window !== 'undefined' && window.AudioContext) {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        if (ctx.state === 'running') {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
          gain.gain.setValueAtTime(0.05, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + 0.5);
        }
      }
    } catch (e) {
      // Audio autoplay restrictions ignored safely
    }
  }, [roomState.screen, roomState.currentVowIndex]);

  return (
    <div className="min-h-screen bg-mandap-gradient text-amber-50 relative selection:bg-amber-500 selection:text-black overflow-x-hidden">
      {/* Navigation Header */}
      <HeaderBar syncState={syncState} />

      {/* Screen Router */}
      <main className="relative z-10">
        {roomState.screen === 'lobby' && (
          <LobbyScreen syncState={syncState} />
        )}

        {(roomState.screen === 'mandap' || roomState.screen === 'vows') && (
          <>
            <MandapScreen syncState={syncState} />
            {roomState.screen === 'vows' && (
              <VowModal syncState={syncState} />
            )}
          </>
        )}

        {roomState.screen === 'blessing' && (
          <CertificateScreen syncState={syncState} />
        )}
      </main>

      {/* Simulator Overlay */}
      {simulatorMode && (
        <SimulatorControls syncState={syncState} />
      )}
    </div>
  );
}
