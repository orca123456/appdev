'use client';
import { initializeFirebase } from '@/firebase';
import { FirebaseProvider } from '@/firebase/provider';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const { firebaseApp, firestore, auth } = initializeFirebase();

if (firestore) {
  // enableMultiTabIndexedDbPersistence(firestore).catch((err) => {
  //   if (err.code == 'failed-precondition') {
  //     console.log(
  //       'Multiple tabs open, persistence can only be enabled in one tab at a time.'
  //     );
  //   } else if (err.code == 'unimplemented') {
  //     console.log(
  //       'The current browser does not support all of the features required to enable persistence.'
  //     );
  //   }
  // });
}

export function FirebaseClientProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <FirebaseProvider
      firebaseApp={firebaseApp}
      auth={auth}
      firestore={firestore}
    >
      {children}
    </FirebaseProvider>
  );
}
