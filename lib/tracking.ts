'use client';

import { addDoc, collection } from 'firebase/firestore';
import { db, ts } from '@/lib/firebase';
import { User } from 'firebase/auth';

export async function logEvent(eventType: string, metadata?: any, user?: User | null) {
  try {
    const uid = user?.uid ?? (await import('firebase/auth')).getAuth().currentUser?.uid ?? null;
    await addDoc(collection(db, 'clickstream'), {
      eventType,
      metadata: metadata ?? {},
      uid,
      ts: ts(),
      userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : null,
      path: typeof location !== 'undefined' ? location.pathname : null,
    });
  } catch (e) {
    // Fail silently to avoid blocking UX
    console.error('logEvent error', e);
  }
}
