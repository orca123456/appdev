import { Firestore, collection, writeBatch } from 'firebase/firestore';
import type { Bike } from './data';

const sampleBikes: Omit<Bike, 'id'>[] = [
  {
    id: "ERD-001",
    status: 'available',
    batteryLevel: 98,
    location: { lat: 7.0722, lng: 125.6131 },
    stationName: 'SM City Davao',
    currentUser: null,
  },
  {
    id: "ERD-002",
    status: 'available',
    batteryLevel: 85,
    location: { lat: 7.0722, lng: 125.6131 },
    stationName: 'SM City Davao',
    currentUser: null,
  },
  {
    id: "ERD-003",
    status: 'maintenance',
    batteryLevel: 30,
    location: { lat: 7.0891, lng: 125.6101 },
    stationName: 'Abreeza Mall',
    currentUser: null,
  },
  {
    id: "ERD-004",
    status: 'available',
    batteryLevel: 92,
    location: { lat: 7.0891, lng: 125.6101 },
    stationName: 'Abreeza Mall',
    currentUser: null,
  },
  {
    id: "ERD-005",
    status: 'rented',
    batteryLevel: 76,
    location: { lat: 7.0675, lng: 125.6094 },
    stationName: 'Gaisano Mall',
    currentUser: 'USR-002', // Placeholder user ID
  },
  {
    id: "ERD-006",
    status: 'locked',
    batteryLevel: 100,
    location: { lat: 7.0675, lng: 125.6094 },
    stationName: 'Gaisano Mall',
    currentUser: null,
  },
];

export async function seedBikeData(firestore: Firestore) {
  const batch = writeBatch(firestore);
  const bikesCollection = collection(firestore, 'bikes');

  sampleBikes.forEach((bike) => {
    const docRef = doc(bikesCollection, bike.id);
    batch.set(docRef, bike);
  });

  await batch.commit();
}

// We need a version of doc that is compatible with the modular SDK
// that can be used in the seedBikeData function. This is a workaround
// for the fact that the `doc` function from `firebase/firestore` is not
// directly usable in a server-side context without a full Firebase app instance.
// This is a simplified version for our seeding purposes.
const doc = (collectionRef: any, id: string) => {
    return {
        ...collectionRef,
        path: `${collectionRef.path}/${id}`,
        id,
        withConverter: () => {},
        // This is a hacky way to get a DocumentReference-like object
        // that can be used in the batch.set() call.
        // It's not a full DocumentReference, but it's enough for our needs.
        // It relies on the internal structure of the Firestore SDK, which
        // is not ideal, but it's the simplest way to get this working.
        _key: {
            path: {
                segments: [...collectionRef._key.path.segments, id]
            }
        },
    };
}
