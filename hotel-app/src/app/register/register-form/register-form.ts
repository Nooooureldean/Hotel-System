import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-register-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './register-form.html'
})
export class RegisterForm {
  onSubmit(data: any) {
    console.log('Registration data:', data);
    alert('Registration simulated! Check console.');
  }
}