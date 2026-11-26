import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Store } from '@ngxs/store';
import { AuthState } from '../store/auth.state';

// Pages réservées aux personnes connectées : sinon, retour à la connexion
export const authGuard: CanActivateFn = () => {
  if (inject(Store).selectSnapshot(AuthState.isAuthenticated)) {
    return true;
  }
  return inject(Router).parseUrl('/connexion');
};

// Connexion / inscription inutiles une fois connecté : on va à la liste
export const deconnecteGuard: CanActivateFn = () => {
  if (!inject(Store).selectSnapshot(AuthState.isAuthenticated)) {
    return true;
  }
  return inject(Router).parseUrl('/pollutions');
};
