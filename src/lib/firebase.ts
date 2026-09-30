import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getAuth, Auth } from 'firebase/auth';
import { getFirestore, Firestore } from 'firebase/firestore';

// Environment variables or fallback demo config for development
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'demo-ingrain-helpdesk-key',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'ingrain-helpdesk.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'ingrain-helpdesk',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'ingrain-helpdesk.appspot.com',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '1234567890',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:1234567890:web:abcdef123456'
};

// Singleton Firebase initialization
let app: FirebaseApp;
let auth: Auth | null = null;
let db: Firestore | null = null;

try {
  app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
} catch (err) {
  console.warn('[Firebase] Initialized in local offline storage mode:', err);
  app = {} as FirebaseApp;
}

export { app, auth, db };

// Firestore collection identifiers as requested:
export const FIRESTORE_COLLECTIONS = {
  USERS: 'users',
  ROLES: 'roles',
  PERMISSIONS: 'permissions',
  ACTIVITY_LOGS: 'activity_logs',
  LOGIN_HISTORY: 'login_history',
  TICKETS: 'tickets',
  KNOWLEDGE_ARTICLES: 'knowledge_articles',
  FAQ_SUGGESTIONS: 'faq_suggestions',
  SEARCH_HISTORY: 'search_history'
} as const;
