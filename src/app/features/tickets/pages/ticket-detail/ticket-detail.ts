import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TicketService } from '../../services/ticket-service';
import { Ticket } from '../../models/ticket';
import { Auth } from '../../../auth/services/auth';
import { TicketComment } from '../../models/ticket-comment';


@Component({
  imports: [ RouterLink ],
  selector: 'app-ticket-detail',
  styleUrl: './ticket-detail.scss',
  templateUrl: './ticket-detail.html',
})
export class TicketDetail implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly ticketService = inject(TicketService);
  protected readonly ticket = signal<Ticket | null>(null);
  protected readonly loadError = signal("");
  protected readonly auth = inject(Auth);
  protected readonly router = inject(Router);
  protected readonly comments = signal<TicketComment[]>([])
  protected readonly commentsLoaded = signal(false);
  protected readonly commentsError = signal('');


  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    
    if(id == null) {
      return;
    }

    this.ticketService.getTicketById(id).subscribe({
      next: (response) => {
        this.ticket.set(response);
        this.loadComments(id);
      },
      error: (erro) => {
         this.loadError.set("Não foi possível carregar o chamado.")
        
         if(erro.status == 401) {
            this.auth.clearToken();
            this.router.navigate(['/login']);
            return;
        }

        if(erro.status == 403) {
          this.loadError.set("Você não tem permissão para acessar este chamado.");
        }

        if(erro.status == 404) {
          this.loadError.set("Chamado não encontrado.");
        }
      }
    })
  }

  loadComments(ticketId: string) {
    this.ticketService.getComments(ticketId).subscribe({
      next: (comments) => {
        this.comments.set(comments);
        this.commentsLoaded.set(true);
      },
      error: (erro) => {
        if(erro.status == 401) {
          this.auth.clearToken();
          this.router.navigate(['/login'])
        } else {
          this.commentsError.set("Não foi possível carregar os comentários.")
        }
      }
    })
  }
}
