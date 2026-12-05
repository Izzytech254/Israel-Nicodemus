import fs from 'node:fs';
import path from 'node:path';

export interface FirebaseClientConfig {
  projectId: string;
  appId: string;
  apiKey: string;
  authDomain: string;
  firestoreDatabaseId: string;
  storageBucket: string;
  messagingSenderId: string;
}

interface RawAppletConfig {
  projectId?: string;
  appId?: string;
  apiKey?: string;
  authDomain?: string;
  firestoreDatabaseId?: string;
  storageBucket?: string;
  messagingSenderId?: string;
}

function readLocalAppletConfig(): RawAppletConfig | null {
  try {
    const filePath = path.resolve(process.cwd(), 'firebase-applet-config.json');
    const raw = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(raw) as RawAppletConfig;
  } catch {
    return null;
  }
}

export function getServerFirebaseConfig(): FirebaseClientConfig | null {
  const fileConfig = readLocalAppletConfig();

  const apiKey =
    process.env.NEXT_PUBLIC_FIREBASE_API_KEY?.trim() || fileConfig?.apiKey?.trim() || '';
  const projectId =
    process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID?.trim() || fileConfig?.projectId?.trim() || '';
  const appId =
    process.env.NEXT_PUBLIC_FIREBASE_APP_ID?.trim() || fileConfig?.appId?.trim() || '';

  if (!apiKey || !projectId || !appId) {
    return null;
  }

  return {
    apiKey,
    projectId,
    appId,
    authDomain:
      process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN?.trim() ||
      fileConfig?.authDomain?.trim() ||
      `${projectId}.firebaseapp.com`,
    firestoreDatabaseId:
      process.env.NEXT_PUBLIC_FIREBASE_DATABASE_ID?.trim() ||
      fileConfig?.firestoreDatabaseId?.trim() ||
      '(default)',
    storageBucket:
      process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET?.trim() ||
      fileConfig?.storageBucket?.trim() ||
      '',
    messagingSenderId:
      process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID?.trim() ||
      fileConfig?.messagingSenderId?.trim() ||
      '',
  };
}
