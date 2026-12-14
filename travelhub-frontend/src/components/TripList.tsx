import type { Trip } from "@/types/trip";
import { deleteTripAction } from "@/app/trips/actions";
import Link from "next/link";
import TripImageForm from "@/components/TripImageForm";

interface TripListProps {
    trips: Trip[];
}

export default function TripList({ trips }: TripListProps) {
    return (
        <ul className="mx-auto flex w-full max-w-6xl flex-wrap justify-center gap-6">
            {trips.length === 0 ? (
                <li>Aucun voyage trouvé.</li>
            ) : (
                trips.map((trip) => (
                    <li
                        key={trip.id}
                        className="w-full max-w-md bg-gray-800 text-white p-6 rounded-lg shadow-lg"
                    >
                        <h3 className="text-xl font-bold mb-3">{trip.title}</h3>
                        {trip.image_url && (
                            <img
                                src={trip.image_url}
                                alt={`Photo du voyage ${trip.title}`}
                                className="mb-4 h-48 w-full rounded-lg object-cover"
                            />
                        )}

                        <TripImageForm tripId={trip.id} />
                        <p>{trip.description}</p>

                        <p>Départ : {trip.start_date}</p>
                        <p>Retour : {trip.end_date}</p>
                        <p>Statut : {trip.status}</p>
                        <Link
                            href={`/trips/${trip.id}`}
                            className="mr-4 underline"
                        >
                            Voir les destinations
                        </Link>
                        <Link
                            href={`/trips/${trip.id}/edit`}
                            className="inline-block bg-blue-600 hover:bg-blue-700 text-white p-2 rounded mt-4"
                        >
                            Modifier
                        </Link>
                        <form action={deleteTripAction}>
                            <input
                                type="hidden"
                                name="tripId"
                                value={trip.id}
                            />

                            <button
                                type="submit"
                                className="bg-red-600 hover:bg-red-700 text-white p-2 rounded mt-4 cursor-pointer"
                            >
                                Supprimer
                            </button>
                        </form>
                    </li>
                ))
            )}
        </ul>
    );
}
