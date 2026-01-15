// This file is no longer in use. All data is now fetched from Firestore.
// The mock data has been removed to prevent confusion.

export type Bike = {
  id: string;
  status: 'available' | 'rented' | 'locked' | 'maintenance';
  batteryLevel: number;
  location: {
    lat: number;
    lng: number;
  };
  stationName: string;
  currentUser: string | null;
};

export type User = {
  id?: string; // Firestore ID
  userId: string;
  fullName: string;
  email: string;
  role: 'client' | 'admin';
  walletBalance: number;
  activeRental: string | null;
};

export type Rental = {
  id?: string; // Firestore ID
  rentalId: string;
  userId: string;
  bikeId: string;
  startTime: any; // Firestore Timestamp
  rentalDurationHours: number;
  totalCost: number;
  paymentStatus: 'paid' | 'unpaid';
};
