"use client";

import { useActionState } from "react";
import { uploadTripImageAction } from "@/app/trips/imageActions";

interface Props {
    tripId: number;
}

export default function TripImageForm({ tripId }: Props) {
    const action = uploadTripImageAction.bind(null, tripId);
    const [message, formAction, pending] = useActionState(action, "");

    return (
        <form action={formAction} className="mt-4 grid gap-3">
            <label>
                Photo du voyage
                <input
                    type="file"
                    name="image"
                    accept="image/jpeg,image/png,image/webp"
                    required
                    className="block w-full rounded bg-gray-700 p-2 text-white"
                />
            </label>

            <button
                type="submit"
                disabled={pending}
                className="rounded bg-green-700 p-2 font-bold text-white disabled:opacity-60"
            >
                {pending ? "Téléversement…" : "Enregistrer la photo"}
            </button>

            {message && <p role="status">{message}</p>}
        </form>
    );
}
