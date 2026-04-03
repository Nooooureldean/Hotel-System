export interface Booking {
  id: string; // ضع علامة ? لجعل id اختياري
  guestName: string;
  email: string;
  phone: string;
  roomNumber: number | null;
  roomType: string;
  checkIn: string;
  nights: number;
}