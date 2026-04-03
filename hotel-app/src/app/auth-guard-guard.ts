import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from './auth-service';

export const authGuardGuard: CanActivateFn = (route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (auth.isLogged()) return true;

  // لو مش مسجل دخول، redirect للـ login
  router.navigate(['/login'], { queryParams: { returnUrl: state.url } });
  return false;
};