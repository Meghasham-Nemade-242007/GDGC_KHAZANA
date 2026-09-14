import { initializeApp, cert } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { readFileSync } from 'fs';

// 1. Read the service account key
// Make sure you have downloaded it and named it exactly "serviceAccountKey.json" in this folder.
const serviceAccount = JSON.parse(readFileSync('./serviceAccountKey.json', 'utf8'));

// 2. Initialize the Admin SDK
initializeApp({
  credential: cert(serviceAccount)
});

// 3. Put your admin email here!
// Make sure you have already created this user in the Firebase Console -> Authentication tab.
const ADMIN_EMAIL = 'meghashamnemade@gmail.com'; 

async function setAdmin() {
  try {
    console.log(`Looking up user by email: ${ADMIN_EMAIL}`);
    const userRecord = await getAuth().getUserByEmail(ADMIN_EMAIL);
    
    console.log(`Setting admin claim for user UID: ${userRecord.uid}`);
    await getAuth().setCustomUserClaims(userRecord.uid, { admin: true });
    
    console.log('\x1b[32m%s\x1b[0m', '✅ Success! The user is now an Admin.');
    console.log('You can now log in at http://localhost:5173/admin/login');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error setting admin claim:', error.message);
    process.exit(1);
  }
}

setAdmin();
