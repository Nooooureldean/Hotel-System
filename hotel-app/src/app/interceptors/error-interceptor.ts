import { inject } from '@angular/core';
import { HttpRequest, HttpHandlerFn, HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';
import { Router } from '@angular/router';

export const errorInterceptor: HttpInterceptorFn = (req: HttpRequest<any>, next: HttpHandlerFn) => {

  const router = inject(Router);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {

      if (error.status === 0) {
        alert('Cannot connect to server');
      } 
      else if (error.status === 401) {
        alert('Session expired');
        router.navigate(['/login']);
      } 
      else if (error.status === 404) {
        alert('Not found');
      } 
      else if (error.status === 500) {
        alert('Server error');
      }

      return throwError(() => error);
    })
  );
};