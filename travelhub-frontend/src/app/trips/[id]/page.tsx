import { Suspense } from "react";
import Link from "next/link";
import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";
import DestinationForm from "@/components/DestinationForm";
import { getTripDestinations } from "@/services/destinationServices";
import DeleteDestinationForm from "@/components/DeleteDestinationForm";
import DeleteActivityForm from "@/components/DeleteActivityForm";
import DestinationInfo from "@/components/DestinationInfo";
import ActivityForm from "@/components/ActivityForm";

interface Props {
    params: Promise<{ id: string }>;
}

export default function TripPage({ params }: Props) {
    return (
        <Suspense fallback={<p>Chargement des destinations…</p>}>
            <TripContent params={params} />
        </Suspense>
    );
}

async function TripContent({ params }: Props) {
    const { id } = await params;
    const tripId = Number(id);

    if (!Number.isSafeInteger(tripId) || tripId <= 0) {
        notFound();
    }

    const token = (await cookies()).get("access_token")?.value;

    if (!token) {
        redirect("/login");
    }

    const trip = await getTripDestinations(token, tripId);

    if (!trip) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-gray-900 p-4 md:p-8 text-white">

            <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-6">

                <Link href="/dashboard" className="underline">
                    Retour aux voyages
                </Link>

                <h1 className="text-3xl font-bold text-center">
                    {trip.title}
                </h1>

                <p className="text-center">
                    Du {trip.startDate} au {trip.endDate}
                </p>

                <h2 className="text-xl font-bold text-center">
                    Mes destinations
                </h2>

                {trip.destinations.length === 0 ? (
                    <p>Aucune destination pour ce voyage.</p>
                ) : (
                    <ul className="mx-auto w-full max-w-4xl space-y-4">

                        {trip.destinations.map((destination) => (
                            <li
                                key={destination.id}
                                className="w-full rounded-lg bg-gray-800 p-6 shadow-lg"
                            >

                                <strong>
                                    {destination.city}, {destination.country}
                                </strong>

                                <p>
                                    Du {destination.arrivalDate} au{" "}
                                    {destination.departureDate}
                                </p>

                                <Suspense
                                    fallback={
                                        <p className="mt-3">
                                            Chargement de la météo et du pays…
                                        </p>
                                    }
                                >
                                    <DestinationInfo
                                        token={token}
                                        destinationId={Number(destination.id)}
                                    />
                                </Suspense>

                                <h3 className="mt-4 font-semibold">
                                    Activités
                                </h3>

                                {destination.activities.length === 0 ? (
                                    <p className="text-gray-300">
                                        Aucune activité pour cette destination.
                                    </p>
                                ) : (
                                    <ul className="list-disc space-y-1 pl-5">

                                        {destination.activities.map((activity) => (
                                            <li key={activity.id}>

                                                {activity.name} — {activity.date}

                                                <details className="mt-1">

                                                    <summary className="cursor-pointer text-green-300 underline">
                                                        Modifier l&apos;activité
                                                    </summary>

                                                    <ActivityForm
                                                        tripId={tripId}
                                                        destinationId={Number(destination.id)}
                                                        arrivalDate={destination.arrivalDate}
                                                        departureDate={destination.departureDate}
                                                        activity={activity}
                                                    />

                                                </details>

                                                <DeleteActivityForm
                                                    tripId={tripId}
                                                    activityId={Number(activity.id)}
                                                    name={activity.name}
                                                />

                                            </li>
                                        ))}

                                    </ul>
                                )}

                                <details className="mt-3">

                                    <summary className="cursor-pointer text-green-300 underline">
                                        Ajouter une activité
                                    </summary>

                                    <ActivityForm
                                        tripId={tripId}
                                        destinationId={Number(destination.id)}
                                        arrivalDate={destination.arrivalDate}
                                        departureDate={destination.departureDate}
                                    />

                                </details>

                                <details className="mt-3">

                                    <summary className="cursor-pointer text-green-300 underline">
                                        Modifier la destination
                                    </summary>

                                    <DestinationForm
                                        tripId={tripId}
                                        startDate={trip.startDate}
                                        endDate={trip.endDate}
                                        destination={destination}
                                    />

                                </details>

                                <DeleteDestinationForm
                                    tripId={tripId}
                                    destinationId={Number(destination.id)}
                                    city={destination.city}
                                />

                            </li>
                        ))}

                    </ul>
                )}

                <div className="mx-auto w-full max-w-lg">

                    <DestinationForm
                        tripId={tripId}
                        startDate={trip.startDate}
                        endDate={trip.endDate}
                    />

                </div>

            </div>

        </main>
    );
}