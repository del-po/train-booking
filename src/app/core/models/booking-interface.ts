// მონაცემების აღწერა (როგორ გამოიყურება API-ს პასუხი)
export interface Schedule {
  id: number;
  origin: string;
  destination: string;
  departureTime: string;
  trainId: number;
  trainName: string;
  trainNumber: number;
}

export interface Coach {
  id: number;
  number: number;
  class: string;
  price: number;
  trainId: number;
  seatCount: number;
}

export interface TrainDetails {
  id: number;
  number: number;
  name: string;
  thumbnail: string;
  coachesCount: number;
  totalSeats: number;
  schedules: Schedule[];
  coaches: Coach[];
}

export interface Seat {
  id: number;
  number: string;
  coachId: number;
  isAvailable: boolean;
}

// ერთი ჯავშანი (My Bookings გვერდისთვის)
export interface BookingItem {
  id: number;
  travelDate: string;
  scheduleId: number;
  origin: string;
  destination: string;
  departureTime: string;
  price: number;
  seatId: number;
  seatNumber: string;
  coachNumber: number;
  coachClass: string;
  trainNumber: number;
  trainName: string;
  createdAt: string;
}

// გვერდებად დაყოფილი პასუხი
export interface BookingPage {
  items: BookingItem[];
  currentPage: number;
  totalPages: number;
  totalCount: number;
  pageSize: number;
  hasMore: boolean;
}

// ჯავშნის შექმნა (POST /api/bookings)
export interface CreateBookingRequest {
  scheduleId: number;
  seatId: number[];
  travelDate: string;
}
