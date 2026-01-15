import { Firestore, collection, doc, writeBatch, getDocs } from 'firebase/firestore';
import type { Bike } from './data';

// Note: The 'id' property is explicitly included here for seeding, 
// even though Firestore generates its own IDs. This is to maintain
// consistency with other parts of the app that reference specific bike IDs (e.g., map markers).
const sampleBikes: Omit<Bike, 'id'>[] = [
  {
    status: 'available',
    batteryLevel: 98,
    location: { lat: 7.0722, lng: 125.6131 },
    stationName: 'SM City Davao',
    currentUser: null,
  },
  {
    status: 'available',
    batteryLevel: 85,
    location: { lat: 7.0722, lng: 125.6131 },
    stationName: 'SM City Davao',
    currentUser: null,
  },
  {
    status: 'maintenance',
    batteryLevel: 30,
    location: { lat: 7.0891, lng: 125.6101 },
    stationName: 'Abreeza Mall',
    currentUser: null,
  },
  {
    status: 'available',
    batteryLevel: 92,
    location: { lat: 7.0891, lng: 125.6101 },
    stationName: 'Abreeza Mall',
    currentUser: null,
  },
  {
    status: 'rented',
    batteryLevel: 76,
    location: { lat: 7.0675, lng: 125.6094 },
    stationName: 'Gaisano Mall',
    currentUser: 'USR-002', // Placeholder user ID
  },
  {
    status: 'locked',
    batteryLevel: 100,
    location: { lat: 7.0675, lng: 125.6094 },
    stationName: 'Gaisano Mall',
    currentUser: null,
  },
];

const bikeIds = ["ERD-001", "ERD-002", "ERD-003", "ERD-004", "ERD-005", "ERD-006"];

export async function seedInitialData(firestore: Firestore) {
  if (!firestore) {
    throw new Error("Firestore instance is not available.");
  }

  const bikesCollection = collection(firestore, 'bikes');
  
  try {
    // Check if the collection is empty before seeding
    const snapshot = await getDocs(bikesCollection);
    if (!snapshot.empty) {
      console.log('Bike data already exists. Skipping seed.');
      return;
    }
    
    console.log('Seeding initial bike data...');
    const batch = writeBatch(firestore);

    sampleBikes.forEach((bikeData, index) => {
      const bikeId = bikeIds[index];
      const docRef = doc(bikesCollection, bikeId);
      batch.set(docRef, bikeData);
    });

    await batch.commit();
    console.log('Initial bike data seeded successfully.');
  } catch (error) {
    console.error("Error seeding data:", error);
    // Don't re-throw the error, as it might crash the app on startup.
    // The app can still function without seeded data, although it will be empty.
  }
}
