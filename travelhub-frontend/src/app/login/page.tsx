"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { LoginCredentials } from "@/types/auth";

export default function Login() {
    const [username, setUsername] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const router = useRouter();
    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        const loginCredentials: LoginCredentials = {
            username: username,
            password: password,
        };

        const response = await fetch("/api/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(loginCredentials),
        });
        if (response.ok) {
            router.push("/dashboard");
        } else {
            const errorData = await response.json();
            alert(errorData.error || "Impossible de se connecter.");
        }
    }

    return (
        <main className="  flex flex-col items-center justify-center min-h-screen bg-white dark:bg-gray-600 bg-gradient-to-tl from-gray-900 to-green-600 ">
            <Link
                href="/"
                className="absolute top-4 left-4 bg-red-700 hover:bg-blue-300 text-white font-bold py-2 px-4 rounded transition-colors duration-300 cursor-pointer"
            >
                Retour à l'accueil
            </Link>
            <form
                className="bg-white dark:bg-gray-800 shadow-md rounded px-8 pt-6 pb-8 mb-4"
                onSubmit={handleSubmit}
            >
                <h1 className="text-3xl md:text-5xl text-center font-bold font-[verdana] dark:text-white mb-15 mt-5">
                    Connexion
                </h1>
                <div className="flex items-center mb-12">
                    <label className="block text-gray-700 dark:text-gray-200 text-sm font-bold ">
                        Nom d'utilisateur
                        <input
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            name="username"
                            type="text"
                            required
                            className=" shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 dark:text-gray-200 leading-tight focus:outline-none focus:shadow-outline mt-5"
                        />
                    </label>
                </div>
                <div className="flex items-center mb-12">
                    <label className="block text-gray-700 dark:text-gray-200 text-sm font-bold ">
                        Mot de passe
                        <input
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            type="password"
                            name="password"
                            required
                            className=" shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 dark:text-gray-200 leading-tight focus:outline-none focus:shadow-outline mt-5"
                        />
                    </label>
                </div>
                <div className="flex items-center justify-between">
                    <button
                        type="submit"
                        className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline transition-colors duration-300 cursor-pointer"
                    >
                        Se connecter
                    </button>
                </div>
            </form>
        </main>
    );
}
