import type { LoginCredentials, TokenResponse } from "@/types/auth";

export async function login(
    credentials: LoginCredentials,
): Promise<TokenResponse> {
    const apiUrl = process.env.DJANGO_API_URL;
    if (!apiUrl) {
        throw new Error("l'adresse du backend DJANGO est innexistante. ");
    }

    const response = await fetch(`${apiUrl}/api/token/`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(credentials),
    });

    if (!response.ok) {
        throw new Error("erreur de connexion");
    }
    return response.json();
}
