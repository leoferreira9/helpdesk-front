import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Auth } from '../../services/auth';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-register',
  styleUrl: './register.scss',
  templateUrl: './register.html',
})
export class Register {

  private readonly auth = inject(Auth);
  protected registerError = signal('');
  protected registerSuccess = signal('');

  readonly registerForm = new FormGroup({
      name: new FormControl('', {nonNullable: true, validators: [Validators.required, Validators.maxLength(150)]}),
      email: new FormControl('', {nonNullable: true, validators: [Validators.required, Validators.email, Validators.maxLength(100)]}),
      password: new FormControl('', {nonNullable: true, validators: [Validators.required, Validators.maxLength(255)]})
  });


  onSubmit() {
    if(this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    const dados = this.registerForm.getRawValue();

    this.registerError.set('');
    this.registerSuccess.set('');

    this.auth.register(dados).subscribe({
      next: () => {
        this.registerSuccess.set('Cadastro realizado! Confira seu e-mail para ativar sua conta.')
      },
      error: (erro) => {
        this.registerError.set('Não foi possível concluir o cadastro. Tente novamente.');
      }
    })
  }
}
