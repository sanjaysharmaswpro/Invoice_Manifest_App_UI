import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
    const router = inject(Router);
    const toastr = inject(ToastrService);
    //console.log('ErrorInterceptor: Intercepting request: CALL');
    return next(req).pipe(
        catchError((error: any) => {

            if (error.status === 401) {

             
  toastr.error('Session expired. Please login again.', 'Session Expired');


                router.navigate(["/"]);


            } else {
                console.log('ErrorInterceptor: Error occurred 123:', error);
                //toastr.error(error.message || 'An error occurred');
                
                toastr.error('Session expired. Please login again.', 'Session Expired');

    
            
                router.navigate(["/"]);
            }
            return throwError(() => error); 
        })
    );
};