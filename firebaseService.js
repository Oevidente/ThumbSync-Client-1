import { initializeApp, getApps } from 'firebase/app';
import { getFirestore, doc, getDoc, setDoc } from 'firebase/firestore';
import firebaseConfig from './firebase-applet-config.json';

let app = null;
let db = null;
let isFirebaseConnected = false;
let firebaseErrorMessage = '';
let lastSyncTime = null;

try {
  if (!getApps().length) {
    app = initializeApp(firebaseConfig);
  } else {
    app = getApps()[0];
  }
  db = getFirestore(app);
} catch (e) {
  console.warn("Erro ao inicializar Firebase:", e);
  firebaseErrorMessage = e.message;
}

export const firebaseService = {
  isConfigured() {
    return !!db;
  },

  getStatus() {
    return {
      connected: isFirebaseConnected,
      errorMessage: firebaseErrorMessage,
      lastSyncTime: lastSyncTime
    };
  },

  async saveData(docId, payload) {
    if (!db) {
      isFirebaseConnected = false;
      return false;
    }
    try {
      const docRef = doc(db, 'app_data', docId);
      const dataToSave = {
        ...payload,
        updatedAt: new Date().toISOString()
      };
      await setDoc(docRef, dataToSave, { merge: true });
      isFirebaseConnected = true;
      firebaseErrorMessage = '';
      lastSyncTime = new Date().toLocaleTimeString();
      return true;
    } catch (e) {
      console.warn(`Erro ao salvar '${docId}' no Firebase:`, e);
      isFirebaseConnected = false;
      firebaseErrorMessage = e.message;
      return false;
    }
  },

  async loadData(docId) {
    if (!db) {
      isFirebaseConnected = false;
      return null;
    }
    try {
      const docRef = doc(db, 'app_data', docId);
      const snapshot = await getDoc(docRef);
      if (snapshot.exists()) {
        isFirebaseConnected = true;
        firebaseErrorMessage = '';
        lastSyncTime = new Date().toLocaleTimeString();
        return snapshot.data();
      } else {
        isFirebaseConnected = true;
        return null;
      }
    } catch (e) {
      console.warn(`Erro ao ler '${docId}' do Firebase:`, e);
      isFirebaseConnected = false;
      firebaseErrorMessage = e.message;
      return null;
    }
  },

  async loadAllData() {
    if (!db) {
      isFirebaseConnected = false;
      return null;
    }
    try {
      const [lista, tags, history, dates, emerson] = await Promise.all([
        this.loadData('lista'),
        this.loadData('tags'),
        this.loadData('history'),
        this.loadData('dates'),
        this.loadData('emerson_accounts')
      ]);

      return {
        lista,
        tags,
        history,
        dates,
        emerson
      };
    } catch (e) {
      console.warn("Erro ao carregar dados do Firebase:", e);
      isFirebaseConnected = false;
      firebaseErrorMessage = e.message;
      return null;
    }
  }
};
