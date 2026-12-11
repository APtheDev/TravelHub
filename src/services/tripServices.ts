import type { Trip, CreateTripData } from "@/types/trip";
import { redirect } from "next/navigation";

export async function getTrips(accessToken: string): Promise<Trip[]> {
    const apiUrl = process.env.DJANGO_API_URL;
    const response = await fetch(`${apiUrl}/api/trips/`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${accessToken}`,
        },
    });
    if (response.status === 401) {
    redirect("/login");
}
    if (!response.ok) {
        throw new Error(`Erreur HTTP : ${response.status}`);
    }

    return response.json();
}
export async function createTrip(
    accessToken: string,
    tripData: CreateTripData,
): Promise<Trip> {
    const apiUrl = process.env.DJANGO_API_URL;

    const response = await fetch(`${apiUrl}/api/trips/`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify(tripData),
    });

    if (!response.ok) {
        throw new Error(`Erreur HTTP : ${response.status}`);
    }

    return response.json();
}

export async function deleteTrip(
    accessToken: string,
    tripId: number,
): Promise<void> {
    const apiUrl = process.env.DJANGO_API_URL;

    const response = await fetch(`${apiUrl}/api/trips/${tripId}/`, {
        method: "DELETE",
        headers: {
            Authorization: `Bearer ${accessToken}`,
        },
    });

    if (!response.ok) {
        throw new Error(`Erreur HTTP : ${response.status}`);
    }
}
export async function updateTrip(
    accessToken: string,
    tripId: number,
    tripData: Partial<CreateTripData>,
): Promise<Trip> {
    const apiUrl = process.env.DJANGO_API_URL;

    const response = await fetch(`${apiUrl}/api/trips/${tripId}/`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify(tripData),
    });

    if (!response.ok) {
        throw new Error(`Erreur HTTP : ${response.status}`);
    }

    return response.json();
}

export async function getTrip(
    accessToken: string,
    tripId: number,
): Promise<Trip> {
    const apiUrl = process.env.DJANGO_API_URL;

    const response = await fetch(`${apiUrl}/api/trips/${tripId}/`, {
        method: "GET",
        headers: {
            Authorization: `Bearer ${accessToken}`,
        },
    });

    if (!response.ok) {
        throw new Error(`Erreur HTTP : ${response.status}`);
    }

    return response.json();
}
