import admin from 'firebase-admin';
import { readFileSync } from 'fs';

// Load service account (mocking or using actual depending on what is available in the environment)
const serviceAccount = JSON.parse(readFileSync('./firebase-applet-config.json', 'utf8'));

admin.initializeApp({
  credential: admin.credential.cert({
    projectId: serviceAccount.projectId,
    clientEmail: serviceAccount.clientEmail,
    privateKey: serviceAccount.privateKey
  }),
  databaseURL: `https://${serviceAccount.projectId}.firebaseio.com`
});

const db = admin.firestore();

async function seed() {
  const docRef = db.collection('app_data').doc('emerson_accounts');
  const doc = await docRef.get();
  
  let accounts = [];
  if (doc.exists) {
    accounts = doc.data().items || [];
  }
  
  if (!accounts.includes('emerson@betdasorte.com')) {
    accounts.push('emerson@betdasorte.com');
    await docRef.set({ items: accounts }, { merge: true });
    console.log('Added emerson@betdasorte.com to db');
  } else {
    console.log('Already exists');
  }
}

seed().catch(console.error).finally(() => process.exit());
