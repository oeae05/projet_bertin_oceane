import { Injectable } from '@angular/core';
import { Action, Selector, State, StateContext } from '@ngxs/store';
import { Login, Logout } from './auth.actions';

export interface UserProfile {
  id: number;
  // login : identité envoyée à l'API (en-tête X-Utilisateur, auteur des pollutions)
  login: string;
  email: string;
  nom: string;
  role: string;
}

export interface AuthStateModel {
  user: UserProfile | null;
  isAuthenticated: boolean;
}

const ETAT_INITIAL: AuthStateModel = { user: null, isAuthenticated: false };

// name 'auth' : clé utilisée par le StoragePlugin dans le localStorage
@State<AuthStateModel>({ name: 'auth', defaults: ETAT_INITIAL })
@Injectable()
export class AuthState {
  @Selector()
  static user(state: AuthStateModel): UserProfile | null {
    return state.user;
  }

  @Selector()
  static isAuthenticated(state: AuthStateModel): boolean {
    return state.isAuthenticated;
  }

  @Selector()
  static username(state: AuthStateModel): string {
    return state.user?.nom ?? '';
  }

  @Action(Login)
  login(ctx: StateContext<AuthStateModel>, { payload }: Login): void {
    // profil simulé : id et rôle ne viennent pas encore de l'API
    ctx.patchState({
      user: { id: Date.now(), role: 'utilisateur', ...payload },
      isAuthenticated: true,
    });
  }

  @Action(Logout)
  logout(ctx: StateContext<AuthStateModel>): void {
    ctx.setState(ETAT_INITIAL);
  }
}
