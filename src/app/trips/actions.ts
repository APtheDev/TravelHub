"use server";
import { deleteTrip } from "@/services/tripServices";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createTrip } from "@/services/tripServices";
import type { CreateTripData } from "@/types/trip";
import { updateTrip } from "@/services/tripServices";

export async function createTripAction(formData: FormData) {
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
        throw new Error("Veuillez remplir les champs obligatoires.");
    }

    if (tripData.start_date > tripData.end_date) {
        throw new Error("La date de départ doit précéder la date de retour.");
    }

    await createTrip(token, tripData);

    revalidatePath("/dashboard");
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

export async function updateTripAction(formData: FormData) {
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
        throw new Error("Identifiant invalide.");
    }

    if (!tripData.title || !tripData.start_date || !tripData.end_date) {
        throw new Error("Champs obligatoires manquants.");
    }

    if (tripData.start_date > tripData.end_date) {
        throw new Error("Dates invalides.");
    }

    await updateTrip(token, tripId, tripData);

    revalidatePath("/dashboard");
    redirect("/dashboard");
}
