type TripStatus = "planned" | "in_progress" | "completed" | "cancelled";

export interface Trip {
    id: number;
    title: string;
    description: string;
    start_date: string;
    end_date: string;
    status: TripStatus;
    owner: number;
    participants: number[];
}

export interface CreateTripData {
    title: string;
    description: string;
    start_date: string;
    end_date: string;
    status: TripStatus;
}
