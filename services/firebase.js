import { initializeApp } from 'firebase/app';
import { getDatabase, ref, update, serverTimestamp } from 'firebase/database';

const firebaseConfig = {
  apiKey: 'AIzaSyDBT67-ce4dL6gvizRAoC0gScS2zzz0_LE',
  authDomain: 'hvac-705df.firebaseapp.com',
  databaseURL: 'https://hvac-705df-default-rtdb.firebaseio.com',
  projectId: 'hvac-705df',
  storageBucket: 'hvac-705df.firebasestorage.app',
  messagingSenderId: '720667211560',
  appId: '1:720667211560:web:fc75cab006b707294c821d',
  measurementId: 'G-K2ML126CQ4',
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

export function controlLoad(relayNum, command) {
  return update(ref(db, `relays/relay${relayNum}`), {
    command,
    status: 'processing',
    lastUpdated: serverTimestamp(),
  });
}

export function resetRelay(relayNum) {
  return update(ref(db, `relays/relay${relayNum}`), {
    command: 'reset',
    status: 'processing',
    lastUpdated: serverTimestamp(),
  });
}
