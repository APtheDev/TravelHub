export interface Destination {
    id: number;
    city: string;
    country: string;
    arrival_date: string;
    activities: { id: string; name: string; date: string }[];
    departure_date: string;
    trip: number;
}

export interface CreateDestinationData {
    city: string;
    country: string;
    arrival_date: string;
    departure_date: string;
    trip: number;
}