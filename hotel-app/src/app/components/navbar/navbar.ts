import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NotificationService } from '../../notification-service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink,CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {


  _NotificationService= inject(NotificationService)
   
 
  isOpen = false;

toggleNotifications() {
  this.isOpen = !this.isOpen;
}


}
