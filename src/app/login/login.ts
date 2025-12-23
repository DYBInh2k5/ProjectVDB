import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule, FormGroup,
  Validators, FormsModule} from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Auth1 } from '../services/auth1';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {
  authService = inject(Auth1);
  router = inject(Router);
  route = inject(ActivatedRoute);
  
  frmLogin = new FormGroup({
    email: new FormControl('', {validators: [Validators.required, Validators.email]}),
    password: new FormControl('', {validators: Validators.required})
  });
  
  isSubmitting = false;
  errorMessage: string | null = null;
  
  async submitLogin() {
    this.errorMessage = null;
    if (this.frmLogin.invalid) {
      this.errorMessage = 'Please fix validation errors.';
      return;
    }
    this.isSubmitting = true;
    try {
      const email = this.frmLogin.value.email || '';
      const password = this.frmLogin.value.password || '';
      const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl') || undefined;
      await this.authService.login(email, password, returnUrl);
      // authService.login() already navigates to /home on success
    } catch (err: any) {
      console.error('Login failed', err);
      this.errorMessage = err?.message || 'Login failed. Please try again.';
    } finally {
      this.isSubmitting = false;
    }
  }

  async loginWithGoogle() {
    this.isSubmitting = true;
    this.errorMessage = null;
    try {
      const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl') || undefined;
      await this.authService.loginWithGoogle(returnUrl);
    } catch (err: any) {
      this.errorMessage = err?.message || 'Login with Google failed.';
    } finally {
      this.isSubmitting = false;
    }
  }
}
