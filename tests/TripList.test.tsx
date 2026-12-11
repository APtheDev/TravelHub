import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import TripList from "@/components/TripList";

vi.mock("@/app/trips/actions", () => ({
    deleteTripAction: vi.fn(),
}));

vi.mock("@/components/TripImageForm", () => ({
    default: () => null,
}));

describe("TripList", () => {
    it("affiche un message lorsque la liste est vide", () => {
        render(<TripList trips={[]} />);

        expect(
            screen.getByText("Aucun voyage trouvé.")
        ).toBeInTheDocument();
    });
});