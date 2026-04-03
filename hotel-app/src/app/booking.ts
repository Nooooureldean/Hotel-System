import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Booking } from './ibooking';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class BookingService {

  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/bookings'; // JSON Server endpoint

  // ===========================
  // GET ALL BOOKINGS
  // ===========================
  getAll(): Observable<Booking[]> {
    return this.http.get<Booking[]>(this.apiUrl)
      .pipe(catchError(this.handleError));
  }

  // ===========================
  // GET BOOKING BY ID
  // ===========================
  getBooking(id: string): Observable<Booking> {
    return this.http.get<Booking>(`${this.apiUrl}/${id}`)
      .pipe(catchError(this.handleError));
  }

  // ===========================
  // CREATE NEW BOOKING
  // ===========================
  createBooking(booking: Booking): Observable<Booking> {
    return this.http.post<Booking>(this.apiUrl, booking)
      .pipe(catchError(this.handleError));
  }

  // ===========================
  // UPDATE BOOKING
  // ===========================
  updateBooking(id: string, booking: Booking) {
  return this.http.put<Booking>(`http://localhost:3000/bookings/${id}`, booking);
}

  // ===========================
  // DELETE BOOKING
  // ===========================
  deleteBooking(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`)
      .pipe(catchError(this.handleError));
  }

  // ===========================
  // ERROR HANDLER
  // ===========================
  private handleError(error: HttpErrorResponse) {
    console.error('An error occurred:', error.message);
    return throwError(() => new Error('Something bad happened; please try again later.'));
  }
}