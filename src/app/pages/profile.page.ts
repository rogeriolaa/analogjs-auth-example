import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../service/auth.service';
import { Router } from '@angular/router';
import { RouteMeta } from '@analogjs/router';
import { authGuard } from '../auth.guard';

export const routeMeta: RouteMeta = {
  title: 'The VIP Lounge',
  canActivate: [authGuard],
};

@Component({
  selector: 'app-profile-page',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container my-5">
      @if (authService.currentUser(); as user) {
      <div class="card p-4 shadow-sm text-center bg-light">
        <div class="card-header border-bottom-0 bg-transparent">
          <h2 class="card-title text-success">The VIP Lounge</h2>
        </div>
        <div class="card-body">
          <div class="d-flex flex-column align-items-center mb-3">
            <img
              src="https://avatar.iran.liara.run/public"
              alt="Profile picture of the user"
              class="rounded-circle border border-success border-3 mb-3"
              style="width: 150px; height: 150px;"
            />
            <h3 class="h4 card-subtitle mb-2">
              Welcome back, {{ user.name }}!
            </h3>
          </div>
          <p class="text-muted">
            <i class="bi bi-envelope me-2"></i>Your VIP Email:
            <span class="fw-bold text-primary">{{ user.email }}</span>
          </p>
          <p class="mt-4">
            You have successfully bypassed the doorman. Enjoy the exclusive
            content.
          </p>
        </div>
        <div class="card-footer bg-transparent border-top-0">
          <button (click)="logout()" class="btn btn-danger">
            Log Out & Leave Club
          </button>
        </div>
      </div>
      } @else {
      <div
        class="d-flex flex-column align-items-center justify-content-center p-4 bg-light rounded shadow-sm"
      >
        <div class="spinner-border text-primary" role="status">
          <span class="visually-hidden">Loading...</span>
        </div>
        <p class="mt-3 text-muted">Loading profile...</p>
      </div>
      }
    </div>
  `,
})
export default class ProfilePage {
  authService = inject(AuthService);
  private router = inject(Router);
  logout() {
    this.authService.logout().subscribe(() => {
      this.router.navigate(['/']);
    });
  }
}
