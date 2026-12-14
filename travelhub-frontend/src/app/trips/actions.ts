"use server";

import {
    createTrip,
    deleteTrip,
    updateTrip,
} from "@/services/tripServices";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import type { CreateTripData } from "@/types/trip";

export async function createTripAction(
    previousState: string,
    formData: FormData
): Promise<string> {
    const cookieStore = await cookies();
    const token = cookieStore.get("access_token")?.value;

    if (!token) {
        redirect("/login");
    }

    const tripData: CreateTripData = {
        title: String(formData.get("title") ?? "").trim(),
        description: String(formData.get("description") ?? ""),
        start_date: String(formData.get("start_date") ?? ""),
        end_date: String(formData.get("end_date") ?? ""),
        status: "planned",
    };

    if (!tripData.title || !tripData.start_date || !tripData.end_date) {
        return "Veuillez remplir les champs obligatoires.";
    }

    if (tripData.start_date > tripData.end_date) {
        return "La date de retour ne peut pas précéder la date de départ.";
    }

    try {
        await createTrip(token, tripData);
    } catch (error) {
        console.error("Erreur de création :", error);
        return "Impossible de créer le voyage.";
    }

    revalidatePath("/dashboard");

    return "";
}

export async function deleteTripAction(formData: FormData) {
    const cookieStore = await cookies();
    const token = cookieStore.get("access_token")?.value;

    if (!token) {
        redirect("/login");
    }

    const tripId = Number(formData.get("tripId"));

    if (!Number.isSafeInteger(tripId) || tripId <= 0) {
        throw new Error("Identifiant invalide.");
    }

    await deleteTrip(token, tripId);

    revalidatePath("/dashboard");
}

export async function updateTripAction(
    previousState: string,
    formData: FormData
): Promise<string> {
    const cookieStore = await cookies();
    const token = cookieStore.get("access_token")?.value;

    if (!token) {
        redirect("/login");
    }

    const tripId = Number(formData.get("tripId"));

    const tripData: Partial<CreateTripData> = {
        title: String(formData.get("title") ?? "").trim(),
        description: String(formData.get("description") ?? ""),
        start_date: String(formData.get("start_date") ?? ""),
        end_date: String(formData.get("end_date") ?? ""),
    };

    if (!Number.isSafeInteger(tripId) || tripId <= 0) {
        return "Identifiant invalide.";
    }

    if (!tripData.title || !tripData.start_date || !tripData.end_date) {
        return "Veuillez remplir les champs obligatoires.";
    }

    if (tripData.start_date > tripData.end_date) {
        return "La date de retour ne peut pas précéder la date de départ.";
    }

    try {
        await updateTrip(token, tripId, tripData);
    } catch (error) {
        console.error("Erreur de modification :", error);
        return "Impossible de modifier le voyage.";
    }

    revalidatePath("/dashboard");
    redirect("/dashboard");
}