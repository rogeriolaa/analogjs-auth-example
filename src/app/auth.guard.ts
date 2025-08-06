import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './service/auth.service';
import { filter, map, take, tap } from 'rxjs';
export const authGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);
  return authService.getAuthStatusChecked().pipe(
    filter((isChecked) => isChecked),
    take(1), // Ensure we only take the first emission
    map(() => {
      console.log({ user: authService.currentUser() });
      if (authService.currentUser()) {
        return true; // User is logged in, allow access
      } else {
        return router.createUrlTree(['/']); // User is not logged in, redirect
      }
    })
  );
};
