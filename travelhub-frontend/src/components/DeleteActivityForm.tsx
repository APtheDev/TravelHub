"use client";

import { useActionState } from "react";
import { deleteActivityAction } from "@/app/trips/activityActions";

interface Props {
    tripId: number;
    activityId: number;
    name: string;
}

export default function DeleteActivityForm({
    tripId,
    activityId,
    name,
}: Props) {
    const action = deleteActivityAction.bind(null, tripId, activityId);
    const [message, formAction, pending] = useActionState(action, "");

    return (
        <details className="mt-2">
            <summary className="cursor-pointer text-red-300 underline">
                Supprimer l'activité
            </summary>

            <form
                action={formAction}
                className="mt-2 grid justify-items-start gap-2"
            >
                <label className="flex items-center gap-2">
                    <input
                        type="checkbox"
                        name="confirmDelete"
                        value="yes"
                        required
                    />
                    Je confirme la suppression de « {name} ».
                </label>

                <button
                    type="submit"
                    disabled={pending}
                    className="rounded bg-red-700 px-3 py-2 text-white disabled:opacity-60"
                >
                    {pending
                        ? "Suppression en cours…"
                        : "Confirmer la suppression"}
                </button>

                {message && <p role="status">{message}</p>}
            </form>
        </details>
    );
}
