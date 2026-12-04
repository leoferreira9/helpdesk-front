import { HttpClient } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { LoginRequest } from '../models/login-request';
import { LoginResponse } from '../models/login-response';
import { Observable } from 'rxjs';

@Service()
export class Auth {
    private readonly http = inject(HttpClient);
    private readonly apiUrl = environment.apiUrl;
    private readonly tokenKey = "helpdesk_token"

    login(request: LoginRequest): Observable<LoginResponse> {
        return this.http.post<LoginResponse>(
            this.apiUrl + '/login',
            request
        );
    }

    saveToken(token: string): void {
        sessionStorage.setItem(this.tokenKey, token);
    }
}
