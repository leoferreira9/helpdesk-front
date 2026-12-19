export interface TicketFilters {
    status?: string;
    priority?: string;
    requesterId?: string;
    technicianId?: string;
    start?: string;
    end?: string;
    page?: number;
    sort?: string;
    size?: number;
}