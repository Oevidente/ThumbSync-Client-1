import { initializeApp, getApps } from 'firebase/app';
import { getFirestore, doc, getDoc, setDoc, onSnapshot } from 'firebase/firestore';

const firebaseConfig = {
  projectId: "robotic-century-498520-e2",
  appId: "1:272601092637:web:444a89fb73d019aa3dacf4",
  apiKey: "AIzaSyAtFJkMRreLow6x8-yc4Vd7mn6avCuQz3o",
  authDomain: "robotic-century-498520-e2.firebaseapp.com",
  firestoreDatabaseId: "ai-studio-thumbsyncclient-9a070013-569f-4149-8f2d-5603146c9313",
  storageBucket: "robotic-century-498520-e2.firebasestorage.app",
  messagingSenderId: "272601092637"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApps()[0];
const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);

const COLLECTION_NAME = 'thumbsync_app';

/**
 * Lê um documento do Firestore
 */
export async function getFirebaseDoc(docId) {
  try {
    const docRef = doc(db, COLLECTION_NAME, docId);
    const snap = await getDoc(docRef);
    if (snap.exists()) {
      return snap.data();
    }
    return null;
  } catch (err) {
    console.warn(`[Firebase] Erro ao ler documento ${docId}:`, err);
    return null;
  }
}

/**
 * Salva/Atualiza um documento no Firestore
 */
export async function setFirebaseDoc(docId, data) {
  try {
    const docRef = doc(db, COLLECTION_NAME, docId);
    const payload = {
      ...data,
      updatedAt: new Date().toISOString()
    };
    await setDoc(docRef, payload, { merge: true });
    console.log(`[Firebase] Documento '${docId}' atualizado com sucesso.`);
    return true;
  } catch (err) {
    console.error(`[Firebase] Erro ao salvar documento ${docId}:`, err);
    return false;
  }
}

/**
 * Escuta alterações em tempo real de um documento
 */
export function listenFirebaseDoc(docId, callback) {
  try {
    const docRef = doc(db, COLLECTION_NAME, docId);
    return onSnapshot(docRef, (snap) => {
      if (snap.exists()) {
        callback(snap.data());
      }
    }, (err) => {
      console.warn(`[Firebase] Erro ao escutar documento ${docId}:`, err);
    });
  } catch (err) {
    console.warn(`[Firebase] Erro ao registrar listener para ${docId}:`, err);
    return () => {};
  }
}

/**
 * Busca todas as informações consumidas do site do Firebase
 */
export async function loadAllFromFirebase() {
  try {
    const [listaData, tagsData, historyData, datesData, accountsData] = await Promise.all([
      getFirebaseDoc('lista'),
      getFirebaseDoc('tags'),
      getFirebaseDoc('history'),
      getFirebaseDoc('added_dates'),
      getFirebaseDoc('emerson_accounts')
    ]);

    return {
      listContent: listaData?.content || null,
      customTags: tagsData?.tags || null,
      historyItems: historyData?.items || null,
      itemAddedDates: datesData?.dates || null,
      emersonAccounts: accountsData?.accounts || null
    };
  } catch (err) {
    console.error('[Firebase] Erro ao carregar dados gerais:', err);
    return {};
  }
}

export { db };
