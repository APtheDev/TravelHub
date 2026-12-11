import { redirect } from "next/navigation";

export interface ActivityDetails {
    id: string;
    name: string;
    date: string;
    cost: string;
}
interface DestinationDetails {
    id: string;
    city: string;
    country: string;
    arrivalDate: string;
    departureDate: string;
    activities: ActivityDetails[];
}

interface TripDetails {
    id: string;
    title: string;
    startDate: string;
    endDate: string;
    destinations: DestinationDetails[];
}

interface NewDestination {
    tripId: number;
    city: string;
    country: string;
    arrivalDate: string;
    departureDate: string;
}

interface GraphQLResponse<T> {
    data?: T;
    errors?: { message: string }[];
}

async function requestGraphQL<T>(
    token: string,
    query: string,
    variables: object,
): Promise<T> {
    const apiUrl = process.env.DJANGO_API_URL;
    if (!apiUrl) throw new Error("L’adresse de Django est manquante.");

    const response = await fetch(`${apiUrl}/graphql/`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ query, variables }),
        cache: "no-store",
    });
    if (response.status === 401) {
        redirect("/login");
    }
    if (!response.ok) {
        throw new Error(`Django a retourné le statut ${response.status}.`);
    }

    const result: GraphQLResponse<T> = await response.json();

    // GraphQL peut signaler une erreur même lorsque le statut HTTP est 200.
    if (result.errors?.length) throw new Error(result.errors[0].message);
    if (!result.data) throw new Error("Réponse GraphQL incomplète.");

    return result.data;
}

export async function getTripDestinations(token: string, tripId: number) {
    const query = `
    query VoyageAvecDestinations($id: Int!) {
        trip(id: $id) {
            id
            title
            startDate
            endDate
            destinations {
                id
                city
                country
                arrivalDate
                departureDate
                activities {
                            id
                            name
                            date
                            cost
                }
            }
        }
    }
`;

    const data = await requestGraphQL<{ trip: TripDetails | null }>(
        token,
        query,
        { id: tripId },
    );
    return data.trip;
}

export async function createDestination(token: string, input: NewDestination) {
    const mutation = `
        mutation AjouterDestination(
            $tripId: Int!, $city: String!, $country: String!,
            $arrivalDate: Date!, $departureDate: Date!
        ) {
            createDestination(
                tripId: $tripId, city: $city, country: $country,
                arrivalDate: $arrivalDate, departureDate: $departureDate
            ) {
                ok
            }
        }
    `;

    const data = await requestGraphQL<{ createDestination: { ok: boolean } }>(
        token,
        mutation,
        input,
    );

    if (!data.createDestination.ok) {
        throw new Error("La destination n’a pas été créée.");
    }
}
export async function updateDestination(
    token: string,
    destinationId: number,
    changes: Omit<NewDestination, "tripId">,
) {
    const mutation = `
        mutation ModifierDestination(
            $id: Int!, $city: String!, $country: String!,
            $arrivalDate: Date!, $departureDate: Date!
        ) {
            updateDestination(
                id: $id, city: $city, country: $country,
                arrivalDate: $arrivalDate, departureDate: $departureDate
            ) {
                ok
            }
        }
    `;

    const data = await requestGraphQL<{ updateDestination: { ok: boolean } }>(
        token,
        mutation,
        { id: destinationId, ...changes },
    );

    if (!data.updateDestination.ok) {
        throw new Error("La destination n’a pas été modifiée.");
    }
}
export async function deleteDestination(token: string, destinationId: number) {
    const mutation = `
        mutation SupprimerDestination($id: Int!) {
            deleteDestination(id: $id) {
                ok
            }
        }
    `;

    const data = await requestGraphQL<{ deleteDestination: { ok: boolean } }>(
        token,
        mutation,
        { id: destinationId },
    );

    if (!data.deleteDestination.ok) {
        throw new Error("La destination n’a pas été supprimée.");
    }
}
interface NewActivity {
    destinationId: number;
    name: string;
    date: string;
    cost: string;
}

export async function createActivity(token: string, input: NewActivity) {
    const mutation = `
        mutation AjouterActivite(
            $destinationId: Int!, $name: String!, $date: Date!, $cost: Decimal!
        ) {
            createActivity(
                destinationId: $destinationId, name: $name, date: $date, cost: $cost
            ) {
                ok
            }
        }
    `;

    const data = await requestGraphQL<{ createActivity: { ok: boolean } }>(
        token,
        mutation,
        input,
    );

    if (!data.createActivity.ok) {
        throw new Error("L’activité n’a pas été créée.");
    }
}
export async function updateActivity(
    token: string,
    activityId: number,
    fields: Omit<NewActivity, "destinationId">,
) {
    const mutation = `
        mutation ModifierActivite(
            $id: Int!, $name: String!, $date: Date!, $cost: Decimal!
        ) {
            updateActivity(id: $id, name: $name, date: $date, cost: $cost) {
                ok
            }
        }
    `;

    const data = await requestGraphQL<{ updateActivity: { ok: boolean } }>(
        token,
        mutation,
        { id: activityId, ...fields },
    );

    if (!data.updateActivity.ok) {
        throw new Error("L’activité n'a pas été modifiée.");
    }
}

export async function deleteActivity(token: string, activityId: number) {
    const mutation = `
        mutation SupprimerActivite($id: Int!) {
            deleteActivity(id: $id) {
                ok
            }
        }
    `;

    const data = await requestGraphQL<{ deleteActivity: { ok: boolean } }>(
        token,
        mutation,
        { id: activityId },
    );

    if (!data.deleteActivity.ok) {
        throw new Error("L'activité n'a pas été supprimée.");
    }
}
interface DestinationEnrichment {
    meteo: {
        ville: string;
        meteo_actuelle: {
            temperature_2m?: number | null;
            precipitation?: number | null;
        };
        unites: {
            temperature_2m?: string;
            precipitation?: string;
        };
    };
    pays: {
        code: string;
        nom: string;
        capitale: string | null;
        monnaie: string | null;
        continent: string;
        langues: string[];
    };
}

export async function getDestinationEnrichment(
    token: string,
    destinationId: number,
): Promise<DestinationEnrichment> {
    const apiUrl = process.env.DJANGO_API_URL;
    if (!apiUrl) throw new Error("L’adresse de Django est manquante.");

    const response = await fetch(
        `${apiUrl}/api/destinations/${destinationId}/details/`,
        {
            headers: { Authorization: `Bearer ${token}` },
            cache: "no-store",
        },
    );

    if (response.status === 404) {
        throw new Error("Destination ou lieu introuvable.");
    }
    if (response.status === 503) {
        throw new Error(
            "Les informations météo ou pays sont temporairement indisponibles.",
        );
    }
    if (!response.ok) {
        throw new Error(`Django a retourné le statut ${response.status}.`);
    }

    return response.json();
}
