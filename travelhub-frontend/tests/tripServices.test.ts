import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { getTrips } from "@/services/tripServices";

vi.mock("next/navigation", () => ({
    redirect: vi.fn(() => {
        throw new Error("Session expirée");
    }),
}));

describe("tripServices", () => {
    beforeEach(() => {
        vi.stubEnv("DJANGO_API_URL", "http://localhost:8000");
    });

    afterEach(() => {
        vi.unstubAllGlobals();
        vi.unstubAllEnvs();
    });

    it("récupère les voyages depuis l'API REST", async () => {
        const trips = [
            {
                id: 1,
                title: "Voyage à Québec",
                description: "Vacances",
                start_date: "2026-12-15",
                end_date: "2026-12-25",
                status: "planned",
                owner: 1,
                participants: [],
                image_url: "",
            },
        ];

        const mockFetch = vi.fn().mockResolvedValue(
            new Response(JSON.stringify(trips), {
                status: 200,
            }),
        );

        vi.stubGlobal("fetch", mockFetch);

        const result = await getTrips("fake-token");

        expect(result).toEqual(trips);

        expect(mockFetch).toHaveBeenCalledWith(
            "http://localhost:8000/api/trips/",
            expect.objectContaining({
                method: "GET",
                headers: expect.objectContaining({
                    Authorization: "Bearer fake-token",
                }),
            }),
        );
    });
    it("gère une erreur HTTP 401", async () => {
        const mockFetch = vi.fn().mockResolvedValue(
            new Response(
                JSON.stringify({
                    detail: "Token invalide",
                }),
                {
                    status: 401,
                },
            ),
        );

        vi.stubGlobal("fetch", mockFetch);

        await expect(getTrips("invalid-token")).rejects.toThrow(
            "Session expirée",
        );
    });
});
