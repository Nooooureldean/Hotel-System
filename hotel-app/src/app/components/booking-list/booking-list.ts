import { Component, inject, OnInit } from '@angular/core';
import { Booking } from '../../ibooking';
import { CommonModule } from '@angular/common';
import { BookingCardComponent } from '../booking-card/booking-card';
import { BehaviorSubject } from 'rxjs';
import { BookingService } from '../../booking';

@Component({
  selector: 'app-booking-list',
  imports: [CommonModule, BookingCardComponent],
  templateUrl: './booking-list.html',
  styleUrls: ['./booking-list.css'], // صححت هنا
})
export class BookingList implements OnInit {

  private bookingService = inject(BookingService);

  bookingslist: Booking[] = [];

  private bookingCount = new BehaviorSubject<number>(0);
  bookingCount$ = this.bookingCount.asObservable();

  showDetails(booking: Booking) {
    console.log('Selected Booking:', booking);
  }

  bookingsAll(): void {
    this.bookingService.getAll().subscribe({
      next: res => {
        this.bookingslist = res;
        this.bookingCount.next(res.length);
      },
      error: err => console.error(err)
    });
  }

  ngOnInit(): void {
    this.bookingsAll();
  }
}