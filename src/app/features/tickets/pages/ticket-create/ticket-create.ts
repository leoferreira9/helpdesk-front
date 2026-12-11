import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { TicketService } from '../../services/ticket-service';
import { finalize } from 'rxjs';

@Component({
  imports: [ ReactiveFormsModule ],
  selector: 'app-ticket-create',
  styleUrl: './ticket-create.scss',
  templateUrl: './ticket-create.html',
})
export class TicketCreate {

  private readonly ticketService = inject(TicketService);
  private readonly router = inject(Router);
  protected readonly createError = signal('');
  protected readonly saving = signal(false);

  readonly formGroup = new FormGroup({
    title: new FormControl('', {nonNullable: true, validators: [Validators.required, Validators.maxLength(150)]}),
    description: new FormControl('', {nonNullable: true, validators: [Validators.required, Validators.maxLength(10000)]}),
    priority: new FormControl('', {nonNullable: true, validators: [Validators.required]})
  });

  onSubmit() {
    if(this.saving()) {
      return;
    }

    if(this.formGroup.invalid) {
      this.formGroup.markAllAsTouched();
      return;
    }

    this.createError.set('');

    const dados = this.formGroup.getRawValue();
    this.saving.set(true);

    this.ticketService.createTicket(dados).pipe(finalize(() => this.saving.set(false))).subscribe({
      next: () => this.router.navigate(['/tickets']),
      error: () => this.createError.set('Não foi possível criar o chamado. Tente novamente.')
    })
  }
}
