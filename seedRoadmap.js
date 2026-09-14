import { cert, initializeApp } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { readFileSync } from 'fs';
import { roadmapSeed } from './src/roadmapSeed.js';

const serviceAccount = JSON.parse(readFileSync('./serviceAccountKey.json', 'utf8'));
const app = initializeApp({ credential: cert(serviceAccount) });
const db = getFirestore(app);
const batch = db.batch();

roadmapSeed.forEach(({ id, resources = [], ...module }) => {
  // Firestore permits arrays of objects, but not arrays inside arrays.
  const safeResources = resources.map(([title, type, url]) => ({ title, type, url }));
  batch.set(db.collection('roadmap').doc(id), { ...module, resources: safeResources }, { merge: true });
});

await batch.commit();
console.log(`Seeded ${roadmapSeed.length} private roadmap modules.`);
