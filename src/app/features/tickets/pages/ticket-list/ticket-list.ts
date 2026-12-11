import { Component, signal } from '@angular/core';
import { inject } from '@angular/core';
import { OnInit } from '@angular/core';
import { TicketService } from '../../services/ticket-service';
import { Ticket } from '../../models/ticket';
import { Auth } from '../../../auth/services/auth';
import { Router, RouterLink } from '@angular/router';

@Component({
  imports: [ RouterLink ],
  selector: 'app-ticket-list',
  styleUrl: './ticket-list.scss',
  templateUrl: './ticket-list.html',
})
export class TicketList implements OnInit {
  private readonly ticketService = inject(TicketService);
  protected readonly tickets = signal<Ticket[]>([])
  protected readonly loaded = signal(false);
  protected readonly loadError = signal('');
  private readonly auth = inject(Auth);
  private readonly router = inject(Router);

  ngOnInit(): void {
    this.ticketService.getTickets().subscribe({
      next: (response) => {
        this.tickets.set(response.content);
        this.loaded.set(true);
      },
      error: (erro) => {
        if(erro.status == 401) {
          this.auth.clearToken();
          this.router.navigate(['/login']);
          return;
        }
        this.loadError.set('Não foi possível carregar os chamados.');
      }
    })
  }

}
