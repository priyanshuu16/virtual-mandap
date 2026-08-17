import { initializeApp, getApps } from 'firebase/app';
import { getDatabase, ref, onValue, set, update, onDisconnect, serverTimestamp } from 'firebase/database';

// User's Live Firebase configuration
export const firebaseConfig = {
  apiKey: "AIzaSyCbkGKLOOkUqeH8DJ82Utq23ign4vk3iI0",
  authDomain: "virtual-mandap.firebaseapp.com",
  databaseURL: "https://virtual-mandap-default-rtdb.firebaseio.com",
  projectId: "virtual-mandap",
  storageBucket: "virtual-mandap.firebasestorage.app",
  messagingSenderId: "587593823211",
  appId: "1:587593823211:web:559f606f321f1d08a11fae",
  measurementId: "G-KBVK4FF2ZF"
};

// Check if valid user config is provided
export const isFirebaseConfigured = () => {
  return (
    firebaseConfig.apiKey &&
    !firebaseConfig.apiKey.includes("YOUR_API_KEY") &&
    firebaseConfig.databaseURL &&
    !firebaseConfig.databaseURL.includes("your-app")
  );
};

let firebaseApp = null;
let realtimeDb = null;

if (isFirebaseConfigured()) {
  try {
    if (!getApps().length) {
      firebaseApp = initializeApp(firebaseConfig);
    } else {
      firebaseApp = getApps()[0];
    }
    realtimeDb = getDatabase(firebaseApp);
  } catch (err) {
    console.warn("Firebase initialization error, using local fallback mode:", err);
  }
}

export { firebaseApp, realtimeDb, ref, onValue, set, update, onDisconnect, serverTimestamp };
