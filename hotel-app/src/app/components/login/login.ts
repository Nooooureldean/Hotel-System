import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { AuthService } from '../../auth-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent implements OnInit {
  username = '';
  password = '';
  errorMsg = '';
  returnUrl = '/bookings';

  private authService = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  ngOnInit(): void {
    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/bookings';
  }

  login() {
    this.errorMsg = '';

    const success = this.authService.Login(this.username, this.password);

    if (success) {
      // ⚡ التنقل بعد فترة قصيرة ليضمن Angular تحديث BehaviorSubject
      setTimeout(() => {
        this.router.navigateByUrl(this.returnUrl);
      });
    } else {
      this.errorMsg = 'Invalid username or password';
    }
  }
}