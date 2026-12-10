import { Injectable } from '@angular/core';
import { Action, Selector, State, StateContext } from '@ngxs/store';
import { Declaration } from '../models/pollution';
import { AjouterFavori, BasculerFavori, RetirerFavori, ViderFavoris } from './favorites.actions';

export interface FavorisStateModel {
  items: Declaration[];
}

@State<FavorisStateModel>({
  name: 'favorites',
  defaults: { items: [] },
})
@Injectable()
export class FavorisState {
  // Liste complète des pollutions mises en favori
  @Selector()
  static liste(state: FavorisStateModel): Declaration[] {
    return state.items;
  }

  // Nombre de favoris, consommé par le badge du header
  @Selector()
  static nombre(state: FavorisStateModel): number {
    return state.items.length;
  }

  // Ajout sans doublon (spread, pas de mutation directe du tableau)
  @Action(AjouterFavori)
  ajouter(ctx: StateContext<FavorisStateModel>, { pollution }: AjouterFavori): void {
    const { items } = ctx.getState();
    if (!items.some((p) => p.id === pollution.id)) {
      ctx.patchState({ items: [...items, pollution] });
    }
  }

  // Retrait par identifiant via filter (nouveau tableau)
  @Action(RetirerFavori)
  retirer(ctx: StateContext<FavorisStateModel>, { pollutionId }: RetirerFavori): void {
    const { items } = ctx.getState();
    ctx.patchState({ items: items.filter((p) => p.id !== pollutionId) });
  }

  // Vide intégralement la liste
  @Action(ViderFavoris)
  vider(ctx: StateContext<FavorisStateModel>): void {
    ctx.patchState({ items: [] });
  }

  // Bascule selon la présence de l'élément
  @Action(BasculerFavori)
  basculer(ctx: StateContext<FavorisStateModel>, { pollution }: BasculerFavori): void {
    const present = ctx.getState().items.some((p) => p.id === pollution.id);
    ctx.dispatch(present ? new RetirerFavori(pollution.id) : new AjouterFavori(pollution));
  }
}
