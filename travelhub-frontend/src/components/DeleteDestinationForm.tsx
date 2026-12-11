"use client";

import { useActionState } from "react";
import { deleteDestinationAction } from "@/app/trips/destinationActions";

interface Props {
    tripId: number;
    destinationId: number;
    city: string;
}

export default function DeleteDestinationForm({
    tripId,
    destinationId,
    city,
}: Props) {
    const action = deleteDestinationAction.bind(null, tripId, destinationId);
    const [message, formAction, pending] = useActionState(action, "");

    return (
        <details className="mt-3">
            <summary className="cursor-pointer text-red-300 underline">
                Supprimer la destination
            </summary>

            <form action={formAction} className="mt-3 grid gap-3">
                <label className="flex items-center gap-2">
                    <input type="checkbox" name="confirmDelete" value="yes" required />
                    Je confirme la suppression de {city} et de ses activités.
                </label>

                <button
                    type="submit"
                    disabled={pending}
                    className="w-fit rounded bg-red-700 px-3 py-2 text-white disabled:opacity-60"
                >
                    {pending ? "Suppression en cours…" : "Confirmer la suppression"}
                </button>

                {message && <p role="alert">{message}</p>}
            </form>
        </details>
    );
}