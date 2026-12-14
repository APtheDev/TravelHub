"use client";

import { useActionState, useState } from "react";

import {
    createTripAction,
    updateTripAction,
} from "@/app/trips/actions";

import type { Trip } from "@/types/trip";

interface TripFormProps {
    trip?: Trip;
}

export default function TripForm({ trip }: TripFormProps) {
    const [title, setTitle] = useState(trip?.title ?? "");
    const [description, setDescription] = useState(trip?.description ?? "");
    const [startDate, setStartDate] = useState(trip?.start_date ?? "");
    const [endDate, setEndDate] = useState(trip?.end_date ?? "");

    const [error, formAction, pending] = useActionState(
        async (previousState: string, formData: FormData) => {
            const action = trip ? updateTripAction : createTripAction;
            const result = await action(previousState, formData);

            if (!result && !trip) {
                setTitle("");
                setDescription("");
                setStartDate("");
                setEndDate("");
            }

            return result;
        },
        ""
    );

    return (
        <form
            action={formAction}
            className="flex flex-col gap-4 bg-gray-800 text-white p-6 rounded-lg w-full max-w-lg mx-auto"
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

            <label htmlFor="title">Titre du voyage</label>
            <input
                id="title"
                type="text"
                name="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                maxLength={200}
                className="bg-white text-black p-2 rounded"
            />

            <label htmlFor="description">Description</label>
            <textarea
                id="description"
                name="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="bg-white text-black p-2 rounded"
            />

            <label htmlFor="start_date">Date de départ</label>
            <input
                id="start_date"
                type="date"
                name="start_date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                required
                className="bg-white text-black p-2 rounded"
            />

            <label htmlFor="end_date">Date de retour</label>
            <input
                id="end_date"
                type="date"
                name="end_date"
                value={endDate}
                min={startDate || undefined}
                onChange={(e) => setEndDate(e.target.value)}
                required
                className="bg-white text-black p-2 rounded"
            />

            {startDate && endDate && endDate < startDate && (
                <p className="text-red-300" role="alert">
                    La date de retour ne peut pas précéder la date de départ.
                </p>
            )}

            {error && (
                <p role="alert" className="rounded bg-red-900 p-3 text-white">
                    {error}
                </p>
            )}

            <button
                type="submit"
                disabled={pending || Boolean(startDate && endDate && endDate < startDate)}
                className="bg-green-600 hover:bg-green-700 p-3 rounded font-bold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {pending
                    ? "Enregistrement..."
                    : trip
                        ? "Enregistrer les modifications"
                        : "Créer le voyage"}
            </button>
        </form>
    );
}