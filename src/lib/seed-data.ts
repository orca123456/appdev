import { Firestore, collection, doc, writeBatch, getDocs } from 'firebase/firestore';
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

export async function seedInitialData(firestore: Firestore) {
  if (!firestore) {
    throw new Error("Firestore instance is not available.");
  }

  const bikesCollection = collection(firestore, 'bikes');
  
  // Check if the collection is empty before seeding
  const snapshot = await getDocs(bikesCollection);
  if (!snapshot.empty) {
    console.log('Bike data already exists. Skipping seed.');
    return;
  }
  
  console.log('Seeding initial bike data...');
  const batch = writeBatch(firestore);

  sampleBikes.forEach((bikeData) => {
    // The 'id' property is part of the bikeData object.
    const bikeId = (bikeData as any).id;
    if (bikeId) {
      const docRef = doc(bikesCollection, bikeId);
      batch.set(docRef, bikeData);
    }
  });

  await batch.commit();
  console.log('Initial bike data seeded successfully.');
}
