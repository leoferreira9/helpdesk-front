import { HttpClient } from "@angular/common/http";
import { inject, Service } from "@angular/core";
import { environment } from "../../../../environments/environment";
import { DashboardSummary } from "../models/DashboardSummary";

@Service()
export class DashboardService {
    private readonly http = inject(HttpClient);
    private readonly apiUrl = environment.apiUrl;

    getSummary() {
        return this.http.get<DashboardSummary>(this.apiUrl + '/api/v1/dashboard/summary');
    }
}