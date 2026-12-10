import { Declaration } from '../models/pollution';

// Actions typées du state des favoris (convention NGXS : '[Source] Intention')
export class AjouterFavori {
  static readonly type = '[Favoris] Ajouter';
  constructor(public pollution: Declaration) {}
}

export class RetirerFavori {
  static readonly type = '[Favoris] Retirer';
  constructor(public pollutionId: string) {}
}

export class ViderFavoris {
  static readonly type = '[Favoris] Vider';
}

export class BasculerFavori {
  static readonly type = '[Favoris] Basculer';
  constructor(public pollution: Declaration) {}
}
