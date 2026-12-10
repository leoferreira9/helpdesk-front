import { Component, inject, OnInit, signal } from '@angular/core';
import { Auth } from '../../../auth/services/auth';
import { Router, RouterLink } from '@angular/router';
import { DashboardService } from '../../services/dashboard-service';
import { DashboardSummary } from '../../models/DashboardSummary';

@Component({
  imports: [RouterLink],
  selector: 'app-dashboard',
  styleUrl: './dashboard.scss',
  templateUrl: './dashboard.html',
})
export class Dashboard implements OnInit {
  private readonly auth = inject(Auth);
  private readonly router = inject(Router);
  private readonly dashboard = inject(DashboardService);
  protected readonly summary = signal<DashboardSummary | null>(null)
  protected readonly summaryError = signal('');

  logout() {
    this.auth.clearToken();
    this.router.navigate(['/login']);
  }

  ngOnInit(): void {
    this.dashboard.getSummary().subscribe({
      next: (response) => {
        this.summary.set(response)
      },
      error: (erro) => {

        if(erro.status == 401) {
          this.logout();
          return;
        }

        this.summaryError.set("Não foi possível carregar os chamados.")
      }
    });
  }
}
