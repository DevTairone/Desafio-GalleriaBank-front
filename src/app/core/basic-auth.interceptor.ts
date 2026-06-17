import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from './auth.service';

export const basicAuthInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const authHeader = authService.getAuthorizationHeader();

  if (!authHeader) {
    return next(req);
  }

  const authReq = req.clone({
    setHeaders: {
      Authorization: authHeader
    }
  });

  return next(authReq);
};

