"use client";

import { useActionState } from "react";
import { saveActivityAction } from "@/app/trips/activityActions";
import type { ActivityDetails } from "@/services/destinationServices";

interface Props {
    tripId: number;
    destinationId: number;
    arrivalDate: string;
    departureDate: string;
    activity?: ActivityDetails;
}

export default function ActivityForm({
    tripId,
    destinationId,
    arrivalDate,
    departureDate,
    activity,
}: Props) {
    const activityId = activity ? Number(activity.id) : null;
    const action = saveActivityAction.bind(
        null,
        tripId,
        destinationId,
        activityId,
    );
    const [message, formAction, pending] = useActionState(action, "");
    const fieldClass = "block w-full rounded bg-white p-2 text-gray-900";
    return (
        <form action={formAction} className="mt-3 grid max-w-md gap-3">
            <label>
                Nom de l'activité
                <input
                    name="name"
                    required
                    maxLength={200}
                    defaultValue={activity?.name ?? ""}
                    className={fieldClass}
                />
            </label>

            <label>
                Date
                <input
                    name="date"
                    type="date"
                    min={arrivalDate}
                    max={departureDate}
                    defaultValue={activity?.date ?? ""}
                    required
                    className={fieldClass}
                />
            </label>

            <label>
                Coût
                <input
                    name="cost"
                    type="number"
                    min="0"
                    step="0.01"
                    defaultValue={activity?.cost ?? "0"}
                    required
                    className={fieldClass}
                />
            </label>

            <button
                type="submit"
                disabled={pending}
                className="rounded bg-green-700 p-2 font-bold disabled:opacity-60"
            >
                {pending ? "Ajout en cours…" : "Enregistrer l'activité"}
            </button>

            {message && <p role="status">{message}</p>}
        </form>
    );
}
