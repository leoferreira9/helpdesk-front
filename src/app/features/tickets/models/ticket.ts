export interface Ticket {
    id: string;
    title: string;
    status: string;
    priority: string;
    description: string;
    requesterRole: string;
    requesterName: string;
    requesterEmail: string;
    createdAt: string;
    updatedAt: string;
    resolvedAt: string | null;
    technicianName: string | null;
    technicianEmail: string | null;
}