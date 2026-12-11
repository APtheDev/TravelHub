"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { uploadTripImage } from "@/services/imageServices";
import { getTrip, updateTrip } from "@/services/tripServices";

export async function uploadTripImageAction(
    tripId: number,
    _previousMessage: string,
    formData: FormData,
): Promise<string> {
    const token = (await cookies()).get("access_token")?.value;

    if (!token) {
        redirect("/login");
    }

    const file = formData.get("image");

    if (!(file instanceof File) || file.size === 0) {
        return "Sélectionne une image.";
    }

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
        return "Formats acceptés : JPG, PNG et WEBP.";
    }

    if (file.size > 500 * 1024) {
        return "L'image doit être inférieure à 500 Ko.";
    }

    try {
        
        await getTrip(token, tripId);

        
        const imageUrl = await uploadTripImage(tripId, file);

        
        await updateTrip(token, tripId, {
            image_url: imageUrl,
        });
    } catch (error) {
        console.error("Erreur de téléversement :", error);
        return "Impossible d'enregistrer l'image.";
    }

    revalidatePath("/dashboard");
    revalidatePath(`/trips/${tripId}`);

    return "Image ajoutée avec succès.";
}