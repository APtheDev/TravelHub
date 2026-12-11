"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import {
    createDestination,
    updateDestination,
    deleteDestination,
} from "@/services/destinationServices";

export async function saveDestinationAction(
    tripId: number,
    destinationId: number | null,
    _previousMessage: string,
    formData: FormData,
): Promise<string> {
    const token = (await cookies()).get("access_token")?.value;
    if (!token) redirect("/login");

    const city = String(formData.get("city") ?? "").trim();
    const country = String(formData.get("country") ?? "").trim();
    const arrivalDate = String(formData.get("arrivalDate") ?? "");
    const departureDate = String(formData.get("departureDate") ?? "");

    if (!city || !country || !arrivalDate || !departureDate) {
        return "Remplis les quatre champs.";
    }

    if (arrivalDate > departureDate) {
        return "Le départ doit être le même jour que l'arrivée ou plus tard.";
    }

    const fields = { city, country, arrivalDate, departureDate };

    try {
        if (destinationId === null) {
            await createDestination(token, { tripId, ...fields });
        } else {
            await updateDestination(token, destinationId, fields);
        }
    } catch {
        return "Enregistrement impossible. Vérifie ta connexion et les dates choisies.";
    }

    revalidatePath(`/trips/${tripId}`);
    return destinationId === null
        ? "Destination ajoutée."
        : "Destination modifiée.";
}
export async function deleteDestinationAction(
    tripId: number,
    destinationId: number,
    _previousMessage: string,
    formData: FormData,
): Promise<string> {
    const token = (await cookies()).get("access_token")?.value;
    if (!token) redirect("/login");

    if (formData.get("confirmDelete") !== "yes") {
        return "Confirme la suppression pour continuer.";
    }

    try {
        await deleteDestination(token, destinationId);
    } catch (error) {
    console.error(
        `Suppression de la destination ${destinationId} du voyage ${tripId} :`,
        error instanceof Error ? error.message : "Erreur inconnue"
    );
    return "Suppression impossible. Vérifie ta connexion et réessaie.";
}

    revalidatePath(`/trips/${tripId}`);
    return "";
}