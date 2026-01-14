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
  userId: string;
  fullName: string;
  email: string;
  role: 'client' | 'admin';
  walletBalance: number;
  activeRental: string | null;
};

export type Rental = {
  rentalId: string;
  userId: string;
  bikeId: string;
  startTime: Date;
  rentalDurationHours: number;
  totalCost: number;
  paymentStatus: 'paid' | 'unpaid';
};

export const bikes: Bike[] = [
  { id: 'ERD-001', status: 'available', batteryLevel: 88, location: { lat: 7.0722, lng: 125.6131 }, stationName: 'SM City Davao', currentUser: null },
  { id: 'ERD-002', status: 'rented', batteryLevel: 62, location: { lat: 7.0745, lng: 125.6110 }, stationName: 'SM City Davao', currentUser: 'USR-001' },
  { id: 'ERD-003', status: 'available', batteryLevel: 95, location: { lat: 7.0891, lng: 125.6101 }, stationName: 'Abreeza Mall', currentUser: null },
  { id: 'ERD-004', status: 'locked', batteryLevel: 31, location: { lat: 7.0880, lng: 125.6095 }, stationName: 'Abreeza Mall', currentUser: 'USR-002' },
  { id: 'ERD-005', status: 'maintenance', batteryLevel: 0, location: { lat: 7.0645, lng: 125.5947 }, stationName: 'Gaisano Mall', currentUser: null },
  { id: 'ERD-006', status: 'available', batteryLevel: 76, location: { lat: 7.0650, lng: 125.5955 }, stationName: 'Gaisano Mall', currentUser: null },
];

export const users: User[] = [
  { userId: 'USR-001', fullName: 'Juan Dela Cruz', email: 'juan.cruz@email.com', role: 'client', walletBalance: 500, activeRental: 'REN-001' },
  { userId: 'USR-002', fullName: 'Maria Clara', email: 'maria.clara@email.com', role: 'client', walletBalance: 150, activeRental: 'REN-002' },
  { userId: 'USR-003', fullName: 'Admin Owner', email: 'admin@eride.davao', role: 'admin', walletBalance: 0, activeRental: null },
  { userId: 'USR-004', fullName: 'John Doe', email: 'john.doe@email.com', role: 'client', walletBalance: 1200, activeRental: null },
];

export const rentals: Rental[] = [
    { rentalId: 'REN-001', userId: 'USR-001', bikeId: 'ERD-002', startTime: new Date(Date.now() - 3600000 * 1.5), rentalDurationHours: 1.5, totalCost: 145, paymentStatus: 'paid' },
    { rentalId: 'REN-002', userId: 'USR-002', bikeId: 'ERD-004', startTime: new Date(Date.now() - 3600000 * 2.2), rentalDurationHours: 2.2, totalCost: 170, paymentStatus: 'unpaid' },
    { rentalId: 'REN-003', userId: 'USR-004', bikeId: 'ERD-001', startTime: new Date(Date.now() - 3600000 * 0.5), rentalDurationHours: 0.5, totalCost: 120, paymentStatus: 'paid' },
    { rentalId: 'REN-004', userId: 'USR-001', bikeId: 'ERD-003', startTime: new Date(Date.now() - 86400000 * 2), rentalDurationHours: 1, totalCost: 120, paymentStatus: 'paid' },
];
