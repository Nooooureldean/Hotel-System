import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { BookingService } from '../../booking';

import { Booking } from './../../ibooking';
import { NotificationService } from '../../notification-service';

@Component({
  selector: 'app-booking-form',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './booking-form.html',
  styleUrls: ['./booking-form.css'],
})
export class BookingFormComponent {

  // الحالة الأولية للحجز
  booking: Partial<Booking> = {
    id:'',
    guestName: '',
    email: '',
    phone: '',
    roomNumber: null,
    roomType: '',
    checkIn: '',
    nights: 1
  };

  private bookingService = inject(BookingService);
  private notification = inject(NotificationService);

  // states
  isLoading = false;
  errorMessage: string | null = null;
  submitted = false;

  onSubmit(form: NgForm) {
    this.submitted = true;
    this.isLoading = true;
    this.errorMessage = null;

    this.bookingService.createBooking(this.booking as Booking).subscribe({
      next: (res) => {
        this.isLoading = false;
        console.log('Booking created:', res);
        this.notification.Show('Booking created successfully!');

        // Reset form after submission
        form.resetForm({ nights: 1 });
        this.booking = { guestName: '', email: '', phone: '', roomNumber: null, roomType: '', checkIn: '', nights: 1 };
        this.submitted = false;
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = 'Failed to create booking. Please try again later.';
        console.error('Error creating booking:', err);
      }
    });
  }

  onReset(form: NgForm) {
    this.submitted = false;
    this.booking = { guestName: '', email: '', phone: '', roomNumber: null, roomType: '', checkIn: '', nights: 1 };
    form.resetForm({ nights: 1 });
    this.errorMessage = null;
  }
}