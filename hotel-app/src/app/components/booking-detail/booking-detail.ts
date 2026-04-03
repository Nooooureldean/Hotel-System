import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BookingService } from '../../booking';
import { Booking } from '../../ibooking';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-booking-detail',
  templateUrl: './booking-detail.html',
  styleUrls: ['./booking-detail.css'],
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
})
export class BookingDetailComponent implements OnInit {
  bookingCard!: Booking;
  errorMessage: string = '';
  loading: boolean = false;
  editMode: boolean = false;
  bookingForm!: FormGroup;
  onlineSeconds: number = 0;

  private bookingService = inject(BookingService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private fb = inject(FormBuilder);

  ngOnInit(): void {
   const id = this.route.snapshot.paramMap.get('id');
if (!id) {
  this.errorMessage = 'Invalid Booking ID';
  return;
}

    this.loadBooking(id);

    // Counter for online seconds
    setInterval(() => this.onlineSeconds++, 1000);

    // Initialize reactive form
    this.bookingForm = this.fb.group({
      guestName: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern('01[0-9]{9}')]],
      roomNumber: [null, Validators.required],
      roomType: ['', Validators.required],
      checkIn: ['', Validators.required],
      nights: [1, [Validators.required, Validators.min(1), Validators.max(30)]],
    });
  }

  private loadBooking(id: string) {
    this.loading = true;
    this.bookingService.getBooking(id).subscribe({
      next: (res) => {
        this.bookingCard = res;
        this.bookingForm.patchValue(res); // pre-fill form
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = 'Failed to load booking details.';
        this.loading = false;
      },
    });
  }

  toggleEdit() {
    this.editMode = !this.editMode;
  }

 saveChanges() {
  if (this.bookingForm.invalid || !this.bookingCard.id) return;

  const updatedBooking: Booking = {
    ...this.bookingCard,
    ...this.bookingForm.value
  };

  this.bookingService.updateBooking(this.bookingCard.id, updatedBooking).subscribe({
    next: (res) => {
      this.bookingCard = res;
      this.bookingForm.patchValue(res);
      this.editMode = false;
      alert('Booking updated successfully!');
    },
    error: (err) => {
      console.error(err);
      alert('Failed to update booking.');
    },
  });
}
  deleteBooking() {
    if (!this.bookingCard.id) return;

    const confirmed = confirm('Are you sure you want to delete this booking?');
    if (!confirmed) return;

    this.bookingService.deleteBooking(this.bookingCard.id).subscribe({
      next: () => {
        alert('Booking deleted successfully!');
        this.router.navigate(['/booking-list']);
      },
      error: (err) => {
        console.error(err);
        alert('Failed to delete booking.');
      },
    });
  }

  back() {
    this.router.navigate(['/booking-list']);
  }
}