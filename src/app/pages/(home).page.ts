import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../service/auth.service';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { RouteMeta } from '@analogjs/router';
export const routeMeta: RouteMeta = {
  title: 'VIP Club',
};
@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],

  template: `
    <div class="container my-5">
      <header class="text-center mb-5">
        <h1 class="display-4 fw-bold">Welcome to the VIP Club ✨</h1>
        <p class="lead text-muted">
          Powered by AnalogJS & a very serious security team
        </p>
      </header>

      @if (authService.currentUser() === undefined) {
      <div
        class="d-flex flex-column align-items-center justify-content-center p-4 bg-light rounded shadow-sm"
      >
        <div class="spinner-border text-primary" role="status">
          <span class="visually-hidden">Loading...</span>
        </div>
        <p class="mt-3 text-muted">Checking the guest list...</p>
      </div>
      } @if (authService.currentUser(); as user) {
      <div class="p-4 bg-success text-white rounded shadow-sm">
        <h3 class="h4">Welcome back, {{ user.name }}!</h3>
        <p>You are already logged in. Head over to the exclusive content.</p>
        <a routerLink="/profile" class="btn btn-light mt-2"
          >Go to the VIP Lounge</a
        >
      </div>
      } @if (authService.currentUser() === null) {
      <div class="card p-4 shadow-sm w-50 mx-auto">
        <form [formGroup]="loginForm" (ngSubmit)="onLogin()">
          <h2 class="card-title text-center mb-4">Login Required 🔑</h2>
          <p class="card-subtitle text-center text-muted mb-4">
            Show us your credentials to get past the bouncer.
          </p>

          <div class="mb-3">
            <label for="email" class="form-label">Email</label>
            <input
              id="email"
              type="email"
              class="form-control"
              formControlName="email"
              placeholder="Enter your email"
            />
          </div>

          <div class="mb-3">
            <label for="password" class="form-label">Password</label>
            <input
              id="password"
              type="password"
              class="form-control"
              formControlName="password"
              placeholder="Enter your password"
            />
          </div>

          <button
            type="submit"
            [disabled]="loginForm.invalid"
            class="btn btn-primary w-100 mt-3"
          >
            Log In
          </button>

          @if(loginError) {
          <div class="alert alert-danger mt-3" role="alert">
            {{ loginError }}
          </div>
          }
          <p class="text-center text-muted mt-3">
            Hint: Try
            <code class="bg-light p-1 rounded">vip&#64;club.com</code> /
            <code class="bg-light p-1 rounded">password123</code>
          </p>
        </form>
      </div>
      }
    </div>
  `,
})
export default class HomePage {
  authService = inject(AuthService);
  private fb = inject(FormBuilder);
  loginError = '';
  loginForm = this.fb.group({
    email: ['vip@club.com', [Validators.required, Validators.email]],
    password: ['password123', [Validators.required]],
  });
  onLogin() {
    if (this.loginForm.invalid) return;
    const credentials = this.loginForm.getRawValue() as {
      password: string;
      email: string;
    };
    this.authService.login(credentials).subscribe({
      error: (err) => {
        this.loginError = err.statusText || 'Login failed.';
      },
    });
  }
}
