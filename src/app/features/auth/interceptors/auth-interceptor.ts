import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Auth } from '../services/auth';
import { environment } from '../../../../environments/environment';


export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(Auth).getToken();

  const summaryUrl = environment.apiUrl + '/api/v1/dashboard/summary';

  if(!token || req.url != summaryUrl) {
    return next(req);
  }

  const authClone = req.clone({
    setHeaders: { Authorization: `Bearer ${token}` }
  })

  return next(authClone);
};
