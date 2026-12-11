export default function Loading() {
    return (
        <main
            role="status"
            className="flex min-h-screen flex-col items-center justify-center gap-4 bg-gray-900 text-white"
        >
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-600 border-t-green-500" />

            <p>Chargement en cours...</p>
        </main>
    );
}