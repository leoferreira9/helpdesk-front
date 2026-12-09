import { HttpClient } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { LoginRequest } from '../models/login-request';
import { LoginResponse } from '../models/login-response';
import { Observable } from 'rxjs';
import { RegisterRequest } from '../models/register-request';

@Service()
export class Auth {
    private readonly http = inject(HttpClient);
    private readonly apiUrl = environment.apiUrl;
    private readonly tokenKey = "helpdesk_token"

    register(request: RegisterRequest): Observable<void> {
        return this.http.post<void>(
            this.apiUrl + '/register', 
            request
        );
    }

    login(request: LoginRequest): Observable<LoginResponse> {
        return this.http.post<LoginResponse>(
            this.apiUrl + '/login',
            request
        );
    }

    saveToken(token: string): void {
        sessionStorage.setItem(this.tokenKey, token);
    }

    getToken() {
        return sessionStorage.getItem(this.tokenKey);
    }

    clearToken() {
        sessionStorage.removeItem(this.tokenKey);
    }
}
