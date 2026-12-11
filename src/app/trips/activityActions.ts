"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import {
    createActivity,
    updateActivity,
    deleteActivity,
} from "@/services/destinationServices";

export async function saveActivityAction(
    tripId: number,
    destinationId: number,
    activityId: number | null,
    _previousMessage: string,
    formData: FormData,
): Promise<string> {
    const token = (await cookies()).get("access_token")?.value;
    if (!token) redirect("/login");

    const name = String(formData.get("name") ?? "").trim();
    const date = String(formData.get("date") ?? "");
    const cost = String(formData.get("cost") ?? "").trim();

    if (!name || !date || !cost) {
        return "Remplis le nom, la date et le coût.";
    }

    const fields = { name, date, cost };

    try {
        if (activityId === null) {
            await createActivity(token, { destinationId, ...fields });
        } else {
            await updateActivity(token, activityId, fields);
        }
    } catch (error) {
        console.error("Échec de l’enregistrement de l’activité", error);
        return "Impossible d’enregistrer l’activité. Vérifie la date et le coût.";
    }

    revalidatePath(`/trips/${tripId}`);
    return activityId === null ? "Activité ajoutée." : "Activité modifiée.";
}

export async function deleteActivityAction(
    tripId: number,
    activityId: number,
    _previousMessage: string,
    formData: FormData,
): Promise<string> {
    const token = (await cookies()).get("access_token")?.value;
    if (!token) redirect("/login");

    if (formData.get("confirmDelete") !== "yes") {
        return "Coche la case pour confirmer la suppression.";
    }

    try {
        await deleteActivity(token, activityId);
    } catch (error) {
        console.error("Échec de la suppression de l’activité", error);
        return "Impossible de supprimer l’activité. Réessaie.";
    }

    revalidatePath(`/trips/${tripId}`);
    return "Activité supprimée.";
}
