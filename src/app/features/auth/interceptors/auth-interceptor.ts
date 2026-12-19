import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Auth } from '../services/auth';
import { environment } from '../../../../environments/environment';


export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(Auth).getToken();
  const baseUrl = environment.apiUrl + '/api/v1/'

  if(!token || !req.url.startsWith(baseUrl)) {
    return next(req);
  }

  const authClone = req.clone({
    setHeaders: { Authorization: `Bearer ${token}` }
  })

  return next(authClone);
};
