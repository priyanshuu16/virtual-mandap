import { useState, useEffect, useRef, useCallback } from 'react';
import { realtimeDb, isFirebaseConfigured, ref, onValue, set, update, onDisconnect, serverTimestamp } from '../firebase';

const DEFAULT_ROOM = "sanyam-architaaa-mandap";

const initialRoomState = {
  screen: 'lobby', // 'lobby' | 'mandap' | 'vows' | 'blessing'
  presence: {
    sanyam: { online: false, lastSeen: null },
    architaaa: { online: false, lastSeen: null }
  },
  readyToEnter: {
    sanyam: false,
    architaaa: false
  },
  holdingHand: {
    sanyam: false,
    architaaa: false
  },
  pheraProgress: 0,
  currentVowIndex: 0,
  promised: {
    sanyam: false,
    architaaa: false
  },
  completedAt: null
};

export function useSyncState(initialRole = 'sanyam', roomCode = DEFAULT_ROOM) {
  const [role, setRole] = useState(() => {
    return localStorage.getItem('virtual_mandap_role') || initialRole;
  });

  const [roomState, setRoomState] = useState(initialRoomState);
  const [simulatorMode, setSimulatorMode] = useState(false);
  const [connectionType, setConnectionType] = useState(isFirebaseConfigured() ? 'firebase' : 'local-channel');

  const partnerRole = role === 'sanyam' ? 'architaaa' : 'sanyam';
  const channelRef = useRef(null);
  const pheraIntervalRef = useRef(null);

  // Synchronize role change with localStorage
  const selectRole = (newRole) => {
    setRole(newRole);
    localStorage.setItem('virtual_mandap_role', newRole);
  };

  // Channel & Broadcast Setup for Local Tab Syncing (Fallback & Dual Tab support)
  useEffect(() => {
    if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
      const channel = new BroadcastChannel(`mandap_${roomCode}`);
      channelRef.current = channel;

      channel.onmessage = (event) => {
        if (event.data && event.data.type === 'SYNC_STATE') {
          setRoomState(event.data.payload);
        }
      };

      return () => {
        channel.close();
      };
    }
  }, [roomCode]);

  // Helper to publish state updates to Firebase AND Local BroadcastChannel
  const broadcastState = useCallback((newState) => {
    setRoomState(newState);

    // Save local copy
    try {
      localStorage.setItem(`mandap_state_${roomCode}`, JSON.stringify(newState));
    } catch (e) {
      console.error(e);
    }

    // Broadcast to other local tabs
    if (channelRef.current) {
      channelRef.current.postMessage({
        type: 'SYNC_STATE',
        payload: newState
      });
    }

    // Update Firebase RTDB if configured
    if (isFirebaseConfigured() && realtimeDb) {
      const roomRef = ref(realtimeDb, `rooms/${roomCode}`);
      set(roomRef, newState).catch(err => console.error("Firebase update failed:", err));
    }
  }, [roomCode]);

  // Listen to Firebase RTDB changes if configured
  useEffect(() => {
    if (isFirebaseConfigured() && realtimeDb) {
      const roomRef = ref(realtimeDb, `rooms/${roomCode}`);
      
      const unsubscribe = onValue(roomRef, (snapshot) => {
        const data = snapshot.val();
        if (data) {
          setRoomState(data);
        } else {
          // Initialize empty room in Firebase
          set(roomRef, initialRoomState);
        }
      });

      // Presence handling for current user
      const userPresenceRef = ref(realtimeDb, `rooms/${roomCode}/presence/${role}`);
      set(userPresenceRef, { online: true, lastSeen: Date.now() });

      const onDisconnectRef = onDisconnect(userPresenceRef);
      onDisconnectRef.set({ online: false, lastSeen: Date.now() });

      return () => {
        unsubscribe();
        set(userPresenceRef, { online: false, lastSeen: Date.now() });
      };
    } else {
      // Local storage hydration if no Firebase keys
      const saved = localStorage.getItem(`mandap_state_${roomCode}`);
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          setRoomState(prev => ({
            ...parsed,
            presence: {
              ...parsed.presence,
              [role]: { online: true, lastSeen: Date.now() }
            }
          }));
        } catch (e) {
          console.error(e);
        }
      } else {
        // Set self as online locally
        setRoomState(prev => ({
          ...prev,
          presence: {
            ...prev.presence,
            [role]: { online: true, lastSeen: Date.now() }
          }
        }));
      }
    }
  }, [role, roomCode]);

  // PHERA PROGRESS MOTOR: Fills circle when BOTH partners are holding down their hand button
  useEffect(() => {
    const isBothHolding = roomState.holdingHand?.sanyam && roomState.holdingHand?.architaaa;

    if (isBothHolding && roomState.screen === 'mandap') {
      pheraIntervalRef.current = setInterval(() => {
        setRoomState(prev => {
          if (!prev.holdingHand?.sanyam || !prev.holdingHand?.architaaa) {
            clearInterval(pheraIntervalRef.current);
            return prev;
          }

          const nextProgress = Math.min(100, (prev.pheraProgress || 0) + 2.5); // ~4 seconds for full circle (100%)

          const updated = {
            ...prev,
            pheraProgress: nextProgress
          };

          // If circle completes (100%), switch to Vow Modal screen automatically!
          if (nextProgress >= 100) {
            clearInterval(pheraIntervalRef.current);
            updated.screen = 'vows';
            updated.holdingHand = { sanyam: false, architaaa: false };
            updated.promised = { sanyam: false, architaaa: false };
          }

          broadcastState(updated);
          return updated;
        });
      }, 100);
    } else {
      // If either user releases, progress resets or stops
      if (pheraIntervalRef.current) {
        clearInterval(pheraIntervalRef.current);
      }

      if ((!roomState.holdingHand?.sanyam || !roomState.holdingHand?.architaaa) && roomState.pheraProgress > 0 && roomState.screen === 'mandap') {
        // Smoothly drain/reset progress on release
        const resetState = {
          ...roomState,
          pheraProgress: 0
        };
        broadcastState(resetState);
      }
    }

    return () => {
      if (pheraIntervalRef.current) {
        clearInterval(pheraIntervalRef.current);
      }
    };
  }, [roomState.holdingHand?.sanyam, roomState.holdingHand?.architaaa, roomState.screen, broadcastState]);

  // Action methods
  const toggleReadyToEnter = () => {
    const nextReady = !roomState.readyToEnter[role];
    const updatedReady = {
      ...roomState.readyToEnter,
      [role]: nextReady
    };

    let nextScreen = roomState.screen;

    // If BOTH are ready, transition to Mandap!
    if (updatedReady.sanyam && updatedReady.architaaa) {
      nextScreen = 'mandap';
    }

    const updatedState = {
      ...roomState,
      readyToEnter: updatedReady,
      screen: nextScreen
    };

    broadcastState(updatedState);
  };

  const startHoldingHand = () => {
    if (roomState.screen !== 'mandap') return;
    const updatedState = {
      ...roomState,
      holdingHand: {
        ...roomState.holdingHand,
        [role]: true
      }
    };
    broadcastState(updatedState);
  };

  const stopHoldingHand = () => {
    if (roomState.screen !== 'mandap') return;
    const updatedState = {
      ...roomState,
      holdingHand: {
        ...roomState.holdingHand,
        [role]: false
      },
      pheraProgress: 0 // turned red & reset on release
    };
    broadcastState(updatedState);
  };

  const confirmPromise = () => {
    if (roomState.screen !== 'vows') return;

    const updatedPromised = {
      ...roomState.promised,
      [role]: true
    };

    let nextVowIndex = roomState.currentVowIndex;
    let nextScreen = 'vows';
    let completedAt = roomState.completedAt;

    // Check if BOTH users have clicked "I Promise"
    if (updatedPromised.sanyam && updatedPromised.architaaa) {
      if (roomState.currentVowIndex < 6) {
        // Advance to next Phera/Vow round
        nextVowIndex = roomState.currentVowIndex + 1;
        nextScreen = 'mandap'; // back to fire for next Phera circle!
      } else {
        // All 7 Vows completed! Trigger Screen 4: Blessing & Certificate
        nextScreen = 'blessing';
        completedAt = new Date().toLocaleDateString('en-US', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        });
      }
    }

    const updatedState = {
      ...roomState,
      promised: updatedPromised,
      currentVowIndex: nextVowIndex,
      screen: nextScreen,
      pheraProgress: 0,
      holdingHand: { sanyam: false, architaaa: false },
      completedAt
    };

    broadcastState(updatedState);
  };

  const resetMandap = () => {
    const freshState = {
      ...initialRoomState,
      presence: {
        sanyam: { online: true, lastSeen: Date.now() },
        architaaa: { online: true, lastSeen: Date.now() }
      }
    };
    broadcastState(freshState);
  };

  // Simulator helper methods (for single-window multi-partner testing)
  const togglePartnerPresence = () => {
    const updatedState = {
      ...roomState,
      presence: {
        ...roomState.presence,
        [partnerRole]: {
          online: !roomState.presence[partnerRole]?.online,
          lastSeen: Date.now()
        }
      }
    };
    broadcastState(updatedState);
  };

  const togglePartnerReady = () => {
    const nextReady = !roomState.readyToEnter[partnerRole];
    const updatedReady = {
      ...roomState.readyToEnter,
      [partnerRole]: nextReady
    };
    let nextScreen = roomState.screen;
    if (updatedReady.sanyam && updatedReady.architaaa) {
      nextScreen = 'mandap';
    }

    const updatedState = {
      ...roomState,
      readyToEnter: updatedReady,
      screen: nextScreen
    };
    broadcastState(updatedState);
  };

  const togglePartnerHolding = () => {
    const currentHolding = !!roomState.holdingHand[partnerRole];
    const updatedState = {
      ...roomState,
      holdingHand: {
        ...roomState.holdingHand,
        [partnerRole]: !currentHolding
      }
    };
    broadcastState(updatedState);
  };

  const togglePartnerPromise = () => {
    const updatedPromised = {
      ...roomState.promised,
      [partnerRole]: !roomState.promised[partnerRole]
    };

    let nextVowIndex = roomState.currentVowIndex;
    let nextScreen = 'vows';
    let completedAt = roomState.completedAt;

    if (updatedPromised.sanyam && updatedPromised.architaaa) {
      if (roomState.currentVowIndex < 6) {
        nextVowIndex = roomState.currentVowIndex + 1;
        nextScreen = 'mandap';
      } else {
        nextScreen = 'blessing';
        completedAt = new Date().toLocaleDateString('en-US', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        });
      }
    }

    const updatedState = {
      ...roomState,
      promised: updatedPromised,
      currentVowIndex: nextVowIndex,
      screen: nextScreen,
      pheraProgress: 0,
      holdingHand: { sanyam: false, architaaa: false },
      completedAt
    };

    broadcastState(updatedState);
  };

  return {
    role,
    partnerRole,
    roomCode,
    roomState,
    simulatorMode,
    setSimulatorMode,
    isConfigured: isFirebaseConfigured(),
    selectRole,
    toggleReadyToEnter,
    startHoldingHand,
    stopHoldingHand,
    confirmPromise,
    resetMandap,
    // Simulator controls
    togglePartnerPresence,
    togglePartnerReady,
    togglePartnerHolding,
    togglePartnerPromise
  };
}
