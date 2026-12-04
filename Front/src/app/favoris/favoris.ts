import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Store } from '@ngxs/store';
import { BoutonFavori } from '../champs/bouton-favori';
import { ViderFavoris } from '../store/favorites.actions';
import { FavorisState } from '../store/favorites.state';

// Page « Mes Favoris » : liste des pollutions épinglées, restaurées depuis le localStorage
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-favoris',
  imports: [DatePipe, RouterLink, BoutonFavori],
  templateUrl: './favoris.html',
  styleUrl: './favoris.css',
})
export class Favoris {
  private readonly store = inject(Store);

  protected readonly favoris = this.store.selectSignal(FavorisState.liste);

  vider(): void {
    if (this.favoris().length && confirm('Vider tous vos favoris ?')) {
      this.store.dispatch(new ViderFavoris());
    }
  }
}
