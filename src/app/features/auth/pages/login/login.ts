import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Auth } from '../../services/auth';
import { RouterLink, Router } from '@angular/router';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-login',
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login {

  readonly loginForm = new FormGroup({
      email: new FormControl('', {nonNullable: true, validators: [Validators.required, Validators.email, Validators.maxLength(100)]}),
      password: new FormControl('', {nonNullable: true, validators: [Validators.required, Validators.maxLength(255)]})
  });

  private readonly auth = inject(Auth);
  private readonly router = inject(Router);
  protected loginError = signal('');

  onSubmit() {
    if(this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }
    
    const dados = this.loginForm.getRawValue();
    
    this.loginError.set('');

    this.auth.login(dados).subscribe({
      next: (response) => {
        this.auth.saveToken(response.token);
        this.router.navigate(['/dashboard']);
      },
      error: (erro) => {
        const message = erro.status == 401 ? 'E-mail ou senha inválidos.' : 'Não foi possível entrar. Tente novamente.';
        this.loginError.set(message);
      }
    });
  }

}

