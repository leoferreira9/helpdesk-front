import { HttpClient } from "@angular/common/http";
import { inject, Service } from "@angular/core";
import { environment } from "../../../../environments/environment";
import { TicketPage } from "../models/ticket-page";
import { TicketRequest } from "../models/ticket-request";
import { Observable } from "rxjs";
import { Ticket } from "../models/ticket";

@Service()
export class TicketService {
    private readonly http = inject(HttpClient);
    private readonly apiUrl = environment.apiUrl;

    getTickets() {
        return this.http.get<TicketPage>(this.apiUrl + '/api/v1/tickets');
    }

    createTicket(request: TicketRequest): Observable<Ticket> {
        return this.http.post<Ticket>(
            this.apiUrl + '/api/v1/tickets',
            request
        );
    }
}