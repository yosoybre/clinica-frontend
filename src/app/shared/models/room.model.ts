export type RoomStatus = 'available'| 'occupied';

export interface Room {
    _id: string; 
    number: string;
    description?: string;
    status: RoomStatus;
    createdAt: string;
    updatedAt: string;
  }