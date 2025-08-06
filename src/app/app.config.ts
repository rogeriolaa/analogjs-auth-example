import {
  provideHttpClient,
  withFetch,
  withInterceptors,
} from '@angular/common/http';
import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection,
} from '@angular/core';
import {
  provideClientHydration,
  withEventReplay,
} from '@angular/platform-browser';
import { provideFileRouter, requestContextInterceptor } from '@analogjs/router';
import { provideRouter } from '@angular/router';
import { authGuard } from './auth.guard';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideFileRouter(),
    provideHttpClient(
      withFetch(),
      withInterceptors([requestContextInterceptor])
    ),
    provideClientHydration(withEventReplay()),
    provideRouter([
      {
        path: '',
        loadComponent: () => import('./pages/(home).page'),
      },
      {
        path: 'profile', // The route we want to protect
        loadComponent: () => import('./pages/profile.page'),
        canActivate: [authGuard], // <-- HIRE THE DOORMAN FOR THIS ROUTE
      },
    ]),
  ],
};
