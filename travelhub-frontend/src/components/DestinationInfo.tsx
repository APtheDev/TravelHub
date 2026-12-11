import { getDestinationEnrichment } from "@/services/destinationServices";

interface Props {
    token: string;
    destinationId: number;
}

export default async function DestinationInfo({ token, destinationId }: Props) {
    let info;

    try {
        info = await getDestinationEnrichment(token, destinationId);
    } catch (error) {
        return (
            <p className="mt-3 text-sm text-amber-300">
                {error instanceof Error
                    ? error.message
                    : "Les informations de cette destination sont indisponibles."}
            </p>
        );
    }

    const { meteo, pays } = info;
    const { temperature_2m, precipitation } = meteo.meteo_actuelle;

    return (
        <div className="mt-4 grid gap-4 rounded bg-gray-900 p-4 sm:grid-cols-2">
            <section>
                <h3 className="font-semibold">Météo actuelle à {meteo.ville}</h3>
                <p>
                    Température : {temperature_2m == null
                        ? "Indisponible"
                        : `${temperature_2m} ${meteo.unites.temperature_2m ?? ""}`}
                </p>
                <p>
                    Précipitations : {precipitation == null
                        ? "Indisponibles"
                        : `${precipitation} ${meteo.unites.precipitation ?? ""}`}
                </p>
            </section>

            <section>
                <h3 className="font-semibold">{pays.nom} ({pays.code})</h3>
                <p>Capitale : {pays.capitale ?? "Non renseignée"}</p>
                <p>Continent : {pays.continent}</p>
                <p>Monnaie : {pays.monnaie ?? "Non renseignée"}</p>
                <p>Langues : {pays.langues.join(", ") || "Non renseignées"}</p>
            </section>
        </div>
    );
}