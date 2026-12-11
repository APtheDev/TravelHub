import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getTrips } from "@/services/tripServices";
import TripList from "@/components/TripList";
import TripForm from "@/components/TripForm";
import LogoutButton from "@/components/LogoutButton";

export default async function DashboardPage() {
    const cookieStore = await cookies();
    const token = cookieStore.get("access_token")?.value;

    if (!token) {
        redirect("/login");
    }

    const trips = await getTrips(token);

    return (
        <main className="flex flex-col items-start gap-6 text-white min-h-screen bg-gradient-to-tl from-gray-900 to-green-600 p-8">

            <h1 className="text-3xl md:text-5xl font-bold">
                Bienvenue sur TravelHub !
            </h1>
             <LogoutButton />
            <h2 className="text-2xl font-bold">
                Mes voyages
            </h2>

            <TripList trips={trips} />

            <TripForm />

        </main>
    );
}