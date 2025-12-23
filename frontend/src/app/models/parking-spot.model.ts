export interface ParkingSpot {
  id: number;
  name: string;
  parkingName: string;
  location: string;
  isAvailable: boolean;
  status: 'Available' | 'Occupied' | 'Reserved';
  pricePerHour: number;
  formattedDate?: string;
}
