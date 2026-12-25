// Firebase connection, used by the Memory Wall.
// The API key is NOT written here: it lives in .env.local (never committed to git),
// as VITE_FIREBASE_API_KEY=... . What people can read and write is controlled by the
// security rules in firestore.rules.
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: 'lost-and-found-minds.firebaseapp.com',
  projectId: 'lost-and-found-minds',
  storageBucket: 'lost-and-found-minds.firebasestorage.app',
  messagingSenderId: '682235752842',
  appId: '1:682235752842:web:6ab65eedb8bab470a15873',
}

// Firebase (the small "lite" version) is only downloaded when the Memory Wall needs it, so it doesn't
// slow down the rest of the page.
let dbPromise
export function getDb() {
  if (!dbPromise) {
    dbPromise = Promise.all([import('firebase/app'), import('firebase/firestore/lite')]).then(
      ([{ initializeApp }, firestore]) => ({
        db: firestore.getFirestore(initializeApp(firebaseConfig)),
        firestore,
      }),
    )
  }
  return dbPromise
}
