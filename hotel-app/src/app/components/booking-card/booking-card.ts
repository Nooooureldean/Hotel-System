import { Component, Input, OnInit, OnChanges, SimpleChanges, AfterViewInit, OnDestroy, ViewChild, ElementRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Booking } from './../../ibooking';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-booking-card',
  standalone: true,
  imports: [CommonModule,RouterLink],
  templateUrl: './booking-card.html',
  styleUrls: ['./booking-card.css'],
})
export class BookingCardComponent implements OnInit, OnChanges, AfterViewInit, OnDestroy {

  router = inject(Router)
  @Input() bookingCard!: Booking;

  @ViewChild('notesInput') notesInput!: ElementRef;

  onlineSeconds: number = 0;
  private timerId: any;

  ngOnInit(): void {
    this.timerId = setInterval(() => {
      this.onlineSeconds++;
    }, 1000);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['bookingCard']) {
      console.log('Booking input changed:', changes['bookingCard'].currentValue);
    }
  }

 
  
  ngAfterViewInit(): void {
    if (this.notesInput) {
      this.notesInput.nativeElement.focus();
    }
  }


  ngOnDestroy(): void {
    if (this.timerId) {
      clearInterval(this.timerId);
    }
  }

}