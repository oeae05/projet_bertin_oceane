// Actions NGXS : ce qu'on demande au store, avec un identifiant explicite
export class Login {
  static readonly type = '[Auth] Login';
  constructor(public payload: { login: string; email: string; nom: string }) {}
}

export class Logout {
  static readonly type = '[Auth] Logout';
}
