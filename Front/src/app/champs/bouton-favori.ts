import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { Store } from '@ngxs/store';
import { Declaration } from '../models/pollution';
import { BasculerFavori } from '../store/favorites.actions';
import { FavorisState } from '../store/favorites.state';

// Bouton réutilisable : épingle ou retire une pollution des favoris
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-bouton-favori',
  templateUrl: './bouton-favori.html',
  styleUrl: './bouton-favori.css',
})
export class BoutonFavori {
  private readonly store = inject(Store);
  private readonly favoris = this.store.selectSignal(FavorisState.liste);

  readonly pollution = input.required<Declaration>();

  protected readonly estFavori = computed(() =>
    this.favoris().some((p) => p.id === this.pollution().id),
  );

  basculer(evenement: Event): void {
    // Empêche le clic d'activer le lien parent (carte de la liste)
    evenement.stopPropagation();
    evenement.preventDefault();
    this.store.dispatch(new BasculerFavori(this.pollution()));
  }
}
