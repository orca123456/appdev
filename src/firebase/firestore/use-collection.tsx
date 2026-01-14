import {
  onSnapshot,
  collection,
  query,
  where,
  getDocs,
  Query,
  DocumentData,
  CollectionReference,
  QuerySnapshot,
  FirestoreError,
} from 'firebase/firestore';
import { useEffect, useState } from 'react';
import { useFirestore } from '../provider';

export function useCollection<T>(
  collectionName: string
): { data: T[] | null; loading: boolean; error: FirestoreError | null } {
  const firestore = useFirestore();
  const [data, setData] = useState<T[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<FirestoreError | null>(null);

  useEffect(() => {
    const collRef = collection(
      firestore,
      collectionName
    ) as CollectionReference<T>;

    const unsubscribe = onSnapshot(
      collRef,
      (snapshot: QuerySnapshot<T>) => {
        setData(snapshot.docs.map((doc) => ({ ...doc.data(), id: doc.id })));
        setLoading(false);
      },
      (err: FirestoreError) => {
        setError(err);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [firestore, collectionName]);

  return { data, loading, error };
}
