"use client";

import Link from "next/link";

export default function ErrorPage() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-gray-900 p-8 text-white">
            <h1 className="text-3xl font-bold">Une erreur est survenue</h1>

            <p className="text-gray-300 text-center">
                Impossible de terminer cette opération.
            </p>

            <Link
                href="/dashboard"
                className="rounded bg-green-700 px-6 py-3 hover:bg-green-600 font-bold"
            >
                Retour au tableau de bord
            </Link>
        </main>
    );
}
