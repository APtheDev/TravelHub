import { NextResponse } from "next/server";
import { login } from "@/services/authServices";
import type { LoginCredentials } from "@/types/auth";

export async function POST(request: Request) {
    try {
        const credentials: LoginCredentials = await request.json();
        const token = await login(credentials);
        const response = NextResponse.json(
            { message: "Connexion réussie" },
            { status: 200 },
        );
        response.cookies.set("access_token", token.access, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
        });
        response.cookies.set("refresh_token", token.refresh, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
        });
        return response;
    } catch (error) {
        const response = NextResponse.json(
            { error:"Impossible de se connecter."},
            { status: 500 },
        );
        return response;
    }
}
