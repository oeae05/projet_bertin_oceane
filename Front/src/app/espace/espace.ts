import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Store } from '@ngxs/store';
import { Logout } from '../store/auth.actions';
import { AuthState } from '../store/auth.state';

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

  protected readonly username = this.store.selectSignal(AuthState.username);

  async deconnecter(): Promise<void> {
    this.store.dispatch(new Logout());
    await this.router.navigateByUrl('/connexion');
  }
}
