import { Suspense } from "react";
import { cookies } from "next/headers";
import { redirect, notFound } from "next/navigation";
import { getTrip } from "@/services/tripServices";
import TripForm from "@/components/TripForm";
import Link from "next/link";


interface EditTripPageProps {
    params: Promise<{ id: string }>;
}

export default function EditTripPage(props: EditTripPageProps) {
    return (
        <Suspense fallback={<p>Chargement du voyage...</p>}>
            <EditTripContent {...props} />
        </Suspense>
    );
}

async function EditTripContent({ params }: EditTripPageProps) {
    const { id } = await params;

    const tripId = Number(id);

    if (!Number.isSafeInteger(tripId) || tripId <= 0) {
        notFound();
    }

    const cookieStore = await cookies();
    const token = cookieStore.get("access_token")?.value;

    if (!token) {
        redirect("/login");
    }

    const trip = await getTrip(token, tripId);

    return (
        <main className="min-h-screen bg-gradient-to-tl from-gray-900 to-green-600 p-8 flex flex-col gap-6 text-white">
            <Link href="/dashboard">
                Retour au tableau de bord
            </Link>

            <TripForm trip={trip} />
        </main>
    );
}