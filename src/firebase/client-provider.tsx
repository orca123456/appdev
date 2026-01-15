'use client';
import { initializeFirebase } from '@/firebase';
import { FirebaseProvider } from '@/firebase/provider';
import { seedInitialData } from '@/lib/seed-data';

const { firebaseApp, firestore, auth } = initializeFirebase();

if (firestore) {
  // Automatically seed data if the database is empty
  seedInitialData(firestore).catch(console.error);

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
      value={{
        firebaseApp,
        auth,
        firestore,
      }}
    >
      {children}
    </FirebaseProvider>
  );
}
