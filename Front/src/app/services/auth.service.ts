import { Injectable, inject } from '@angular/core';
import { Store } from '@ngxs/store';
import { Observable, tap } from 'rxjs';
import { Login, Logout } from '../store/auth.actions';
import { AuthState } from '../store/auth.state';
import { Inscription, Utilisateur } from '../models/utilisateur';
import { UtilisateurService } from './utilisateur.service';

/**
 * Session de la personne connectée.
 * Les comptes sont gérés par l'API (UtilisateurService), la session par le store NGXS.
 */
@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly api = inject(UtilisateurService);
  private readonly store = inject(Store);

  readonly utilisateur = this.store.selectSignal(AuthState.user);
  readonly connecte = this.store.selectSignal(AuthState.isAuthenticated);

  // Une inscription réussie connecte directement
  inscrire(inscription: Inscription): Observable<Utilisateur> {
    return this.api.inscrire(inscription).pipe(tap((u) => this.ouvrirSession(u)));
  }

  connecter(login: string, motDePasse: string): Observable<Utilisateur> {
    return this.api.connecter(login, motDePasse).pipe(tap((u) => this.ouvrirSession(u)));
  }

  deconnecter(): void {
    this.store.dispatch(new Logout());
  }

  private ouvrirSession(u: Utilisateur): void {
    this.store.dispatch(new Login({ login: u.login, email: u.email, nom: `${u.prenom} ${u.nom}` }));
  }
}
