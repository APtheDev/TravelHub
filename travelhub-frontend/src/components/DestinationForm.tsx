"use client";

import { useActionState } from "react";
import { saveDestinationAction } from "@/app/trips/destinationActions";

interface Props {
    tripId: number;
    startDate: string;
    endDate: string;
    destination?: {
        id: string;
        city: string;
        country: string;
        arrivalDate: string;
        departureDate: string;
    };
}

export default function DestinationForm({
    tripId,
    startDate,
    endDate,
    destination,
}: Props) {
    const destinationId = destination ? Number(destination.id) : null;
    const action = saveDestinationAction.bind(null, tripId, destinationId);
    const [message, formAction, pending] = useActionState(action, "");

    const fieldClass = "block w-full rounded bg-white p-2 text-gray-900";
    const buttonLabel = destination
        ? "Enregistrer les modifications"
        : "Ajouter la destination";

    return (
        <form
            action={formAction}
            className="grid max-w-lg gap-4 rounded-lg bg-gray-800 p-6 text-white"
        >
            <h2 className="text-xl font-bold">
                {destination
                    ? "Modifier la destination"
                    : "Ajouter une destination"}
            </h2>

            <label>
                Ville
                <input
                    name="city"
                    defaultValue={destination?.city}
                    required
                    maxLength={100}
                    className={fieldClass}
                />
            </label>

            <label>
                Pays
                <input
                    name="country"
                    defaultValue={destination?.country}
                    required
                    maxLength={100}
                    className={fieldClass}
                />
            </label>

            <label>
                Date d'arrivée
                <input
                    name="arrivalDate"
                    type="date"
                    defaultValue={destination?.arrivalDate}
                    min={startDate}
                    max={endDate}
                    required
                    className={fieldClass}
                />
            </label>

            <label>
                Date de départ
                <input
                    name="departureDate"
                    type="date"
                    defaultValue={destination?.departureDate}
                    min={startDate}
                    max={endDate}
                    required
                    className={fieldClass}
                />
            </label>

            <button
                type="submit"
                disabled={pending}
                className="rounded bg-green-700 p-2 font-bold disabled:opacity-60"
            >
                {pending ? "Enregistrement…" : buttonLabel}
            </button>

            {message && <p role="status">{message}</p>}
        </form>
    );
}
