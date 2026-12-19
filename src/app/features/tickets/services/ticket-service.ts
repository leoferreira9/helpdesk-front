import { HttpClient, HttpParams } from "@angular/common/http";
import { inject, Service } from "@angular/core";
import { environment } from "../../../../environments/environment";
import { TicketPage } from "../models/ticket-page";
import { TicketRequest } from "../models/ticket-request";
import { Observable } from "rxjs";
import { Ticket } from "../models/ticket";
import { TicketComment } from "../models/ticket-comment";
import { TicketHistoryResponse } from "../models/ticket-history";
import { TicketFilters } from "../models/ticket-filters";

@Service()
export class TicketService {
    private readonly http = inject(HttpClient);
    private readonly apiUrl = environment.apiUrl;

    getTickets(filters: TicketFilters = {}):Observable<TicketPage> {
        let httpParams = new HttpParams();

        for(const [chave, valor] of Object.entries(filters)) {
            if(valor !== '' && valor !== undefined) {
                httpParams = httpParams.set(chave, valor);
            }
        }

        return this.http.get<TicketPage>(
            this.apiUrl + '/api/v1/tickets',
            {params: httpParams}
        );
    }

    createTicket(request: TicketRequest): Observable<Ticket> {
        return this.http.post<Ticket>(
            this.apiUrl + '/api/v1/tickets',
            request
        );
    }

    createComment(ticketId: string, comment: string): Observable<TicketComment> {
         return this.http.post<TicketComment>(
            this.apiUrl + `/api/v1/tickets/${ticketId}/comments`,
            {comment}
         );
    }

    getComments(ticketId: string): Observable<TicketComment[]> {
        return this.http.get<TicketComment[]>(
            this.apiUrl + `/api/v1/tickets/${ticketId}/comments`
        );
    }

    getTicketById(ticketId: string): Observable<Ticket> {
        return this.http.get<Ticket>(
            this.apiUrl + `/api/v1/tickets/${ticketId}`
        )
    }

    getTicketHistoryById(ticketId: string): Observable<TicketHistoryResponse[]> {
        return this.http.get<TicketHistoryResponse[]> (
            this.apiUrl + `/api/v1/tickets/${ticketId}/history`
        )
    }
}