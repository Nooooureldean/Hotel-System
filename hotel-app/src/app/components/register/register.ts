import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { AbstractControl, FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NotificationService } from '../../notification-service';

@Component({
  selector: 'app-register',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {

  registrationForm: FormGroup;

  _NotificationService= inject(NotificationService)

  constructor(private fb: FormBuilder) {
    this.registrationForm = this.fb.nonNullable.group({
      personalInfo: this.fb.group({
        fullName: ['', [Validators.required, Validators.minLength(3)]],
        nationalId: ['', [Validators.required, this.nationalIdValidator]],
        dateOfBirth: ['', Validators.required],
        gender: ['', Validators.required],

        credentials: this.fb.group(
          {
            password: ['', Validators.required],
            confirmPassword: ['', Validators.required],
          },
          { validators: this.passwordMatchValidator }
        )
      }),

      stayInfo: this.fb.group({
        roomType: ['', Validators.required],
        checkIn: ['', Validators.required],
        nights: [1, [Validators.required, Validators.min(1)]],
        specialRequests: ['', [Validators.maxLength(200)]],

        preferences: this.fb.array([]) 
      })
    });
  }

  // ====== Cross-field Validator ======
  passwordMatchValidator(control: AbstractControl) {
    const password = control.get('password')?.value;
    const confirmPassword = control.get('confirmPassword')?.value;

    if (password !== confirmPassword) {
      return { passwordMismatch: { message: 'Passwords do not match' } };
    }

    return null;
  }

  // ====== Custom Validator ======
  nationalIdValidator(control: AbstractControl) {
    const value = control.value;
    if (!value) return null;
    const isValid = /^[0-9]{14}$/.test(value);
    return isValid ? null : { invalidNationalId: true };
  }

  // ====== Getters ======
  get personalInfo() {
    return this.registrationForm.get('personalInfo') as FormGroup;
  }

  get stayInfo() {
    return this.registrationForm.get('stayInfo') as FormGroup;
  }

  get credentials() {
    return this.personalInfo.get('credentials') as FormGroup;
  }

  get preferences(): FormArray {
    return this.stayInfo.get('preferences') as FormArray;
  }

  addPreference() {
    this.preferences.push(this.fb.control('', Validators.required));
  }

  removePreference(index: number) {
    this.preferences.removeAt(index);
  }

  // ====== Submit ======
  onSubmit() {
    if (this.registrationForm.valid) {
      console.log(this.registrationForm.getRawValue());

      this._NotificationService.addNotification("Booking added successfully")
    } else {
      console.log('Form is invalid');
      this.registrationForm.markAllAsTouched();
    }
  }
}