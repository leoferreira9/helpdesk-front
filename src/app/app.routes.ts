import { Routes } from '@angular/router';
import { Login } from './features/auth/pages/login/login';
import { Register } from './features/auth/pages/register/register';
import { Dashboard } from './features/dashboard/pages/dashboard/dashboard';
import { authGuard } from './features/auth/guards/auth-guard';
import { TicketList } from './features/tickets/pages/ticket-list/ticket-list';
import { TicketCreate } from './features/tickets/pages/ticket-create/ticket-create';
import { TicketDetail } from './features/tickets/pages/ticket-detail/ticket-detail';

export const routes: Routes = [
    { path: '', redirectTo: 'login', pathMatch: 'full'},
    { path: 'login', component: Login },
    { path: 'register', component: Register },
    { path: 'dashboard', component: Dashboard, canActivate: [authGuard] },
    { path: 'tickets', component: TicketList, canActivate: [authGuard] },
    { path: 'tickets/new', component: TicketCreate, canActivate: [authGuard] },
    { path: 'tickets/:id', component: TicketDetail, canActivate: [authGuard] }
];
