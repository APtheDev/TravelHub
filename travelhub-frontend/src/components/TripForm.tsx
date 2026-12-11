import {
    createTripAction,
    updateTripAction,
} from "@/app/trips/actions";

import type { Trip } from "@/types/trip";

interface TripFormProps {
    trip?: Trip;
}

export default function TripForm({ trip }: TripFormProps) {
    return (
        <form
            action={trip ? updateTripAction : createTripAction}
            className="flex flex-col gap-4 bg-gray-800 text-white p-6 rounded-lg w-full max-w-lg"
        >
            <h2 className="text-2xl font-bold">
                {trip ? "Modifier le voyage" : "Créer un voyage"}
            </h2>

            {trip && (
                <input
                    type="hidden"
                    name="tripId"
                    value={trip.id}
                />
            )}

            <label>Titre du voyage</label>
            <input
                type="text"
                name="title"
                defaultValue={trip?.title}
                required
                maxLength={200}
                className="bg-white text-black p-2 rounded"
            />

            <label>Description</label>
            <textarea
                name="description"
                defaultValue={trip?.description}
                className="bg-white text-black p-2 rounded"
            />

            <label>Date de départ</label>
            <input
                type="date"
                name="start_date"
                defaultValue={trip?.start_date}
                required
                className="bg-white text-black p-2 rounded"
            />

            <label>Date de retour</label>
            <input
                type="date"
                name="end_date"
                defaultValue={trip?.end_date}
                required
                className="bg-white text-black p-2 rounded"
            />

            <button
                type="submit"
                className="bg-green-600 hover:bg-green-700 p-3 rounded font-bold cursor-pointer"
            >
                {trip ? "Enregistrer les modifications" : "Créer le voyage"}
            </button>
        </form>
    );
}