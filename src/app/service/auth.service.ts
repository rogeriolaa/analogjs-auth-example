import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import {
  BehaviorSubject,
  catchError,
  EMPTY,
  Observable,
  ReplaySubject,
  Subject,
  tap,
} from 'rxjs';
export interface User {
  name: string;
  email: string;
}
@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  currentUser = signal<User | null | undefined>(undefined);
  private authStatusChecked$ = new BehaviorSubject(false);
  constructor() {
    this.checkAuthStatus();
  }

  getAuthStatusChecked(): Observable<boolean> {
    return this.authStatusChecked$.asObservable();
  }

  private checkAuthStatus() {
    this.http
      .get<{ profile: User }>('/api/profile')
      .pipe(
        catchError((e) => {
          this.currentUser.set(null);
          this.authStatusChecked$.next(true);
          console.error(e);
          return EMPTY;
        })
      )
      .subscribe((response) => {
        this.currentUser.set(response.profile);
        this.authStatusChecked$.next(true);
      });
  }

  login(credentials: { email: string; password: string }) {
    return this.http
      .post<{ user: User }>('/api/auth/login', credentials)
      .pipe(tap((response) => this.currentUser.set(response.user)));
  }

  logout() {
    return this.http
      .post('/api/auth/logout', {})
      .pipe(tap(() => this.currentUser.set(null)));
  }
}
