import Link from "next/link";

export default function NotFound() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-gray-900 p-8 text-white">
            <h1 className="text-6xl font-bold">404</h1>

            <h2 className="text-2xl font-semibold">
                Page introuvable
            </h2>

            <p>Cette page ou ce voyage est introuvable.</p>

            <Link
                href="/dashboard"
                className="rounded bg-green-700 px-6 py-3 hover:bg-green-600"
            >
                Retour aux voyages
            </Link>
        </main>
    );
}