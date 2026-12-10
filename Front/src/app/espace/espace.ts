import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Store } from '@ngxs/store';
import { AuthService } from '../services/auth.service';
import { FavorisState } from '../store/favorites.state';

// Mise en page des pages réservées aux personnes connectées
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-espace',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './espace.html',
  styleUrl: './espace.css',
})
export class Espace {
  private readonly router = inject(Router);
  private readonly store = inject(Store);
  protected readonly auth = inject(AuthService);

  // Nombre de favoris affiché dans le badge, mis à jour en temps réel
  protected readonly nombreFavoris = this.store.selectSignal(FavorisState.nombre);

  async deconnecter(): Promise<void> {
    this.auth.deconnecter();
    await this.router.navigateByUrl('/connexion');
  }
}
