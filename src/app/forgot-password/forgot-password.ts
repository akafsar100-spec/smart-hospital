import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './forgot-password.html',
  styleUrl: './forgot-password.css'
})
export class ForgotPassword {
  step = signal<'email' | 'otp' | 'password' | 'success'>('email');
  email = '';
  otpValues = ['', '', '', ''];
  newPassword = '';
  confirmPassword = '';
  
  loading = signal(false);
  otpError = signal(false);
  passwordError = signal(false);
  
  private readonly FAKE_OTP = '1234';

  sendOtp() {
    this.loading.set(true);
    // Simulate API call
    setTimeout(() => {
      this.loading.set(false);
      this.step.set('otp');
    }, 1500);
  }

  onOtpInput(index: number, event: any) {
    const value = event.target.value;
    if (value && index < 3) {
      const nextInput = event.target.nextElementSibling as HTMLInputElement;
      if (nextInput) nextInput.focus();
    }
  }

  onOtpKeyDown(index: number, event: KeyboardEvent) {
    if (event.key === 'Backspace' && !this.otpValues[index] && index > 0) {
      const prevInput = (event.target as HTMLElement).previousElementSibling as HTMLInputElement;
      if (prevInput) prevInput.focus();
    }
  }

  verifyOtp() {
    const enteredOtp = this.otpValues.join('');
    if (enteredOtp === this.FAKE_OTP) {
      this.otpError.set(false);
      this.step.set('password');
    } else {
      this.otpError.set(true);
    }
  }

  resetPassword() {
    if (this.newPassword === this.confirmPassword) {
      this.passwordError.set(false);
      this.loading.set(true);
      setTimeout(() => {
        this.loading.set(false);
        this.step.set('success');
      }, 1500);
    } else {
      this.passwordError.set(true);
    }
  }

  resendOtp() {
    // Logic for resending OTP
  }
}
