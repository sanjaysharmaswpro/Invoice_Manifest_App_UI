import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter,withHashLocation } from '@angular/router';
import { provideHttpClient,withFetch, withInterceptors } from '@angular/common/http';
import { routes } from './app.routes';
import { DatePipe } from '@angular/common';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideToastr } from 'ngx-toastr';
import { errorInterceptor } from './Module/interceptors/error.interceptor';

export const appConfig: ApplicationConfig = {
/*  providers: [provideZoneChangeDetection({ eventCoalescing: true }), provideRouter(routes), provideToastr({
    timeOut: 3000,
    positionClass: "toast-bottom-center",
    preventDuplicates: true
  }), provideHttpClient(withFetch())]
};
*/

providers: [
  
  provideHttpClient(
      withInterceptors([errorInterceptor])
    ),
  provideRouter(routes, withHashLocation()),provideHttpClient(withFetch()), provideAnimations(), provideToastr({
  timeOut: 3000,
  positionClass: "toast-bottom-center",
  preventDuplicates: true
}), DatePipe, provideAnimationsAsync()
]
};
