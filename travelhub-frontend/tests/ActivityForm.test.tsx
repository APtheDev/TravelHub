import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import ActivityForm from "@/components/ActivityForm";

vi.mock("@/app/trips/activityActions", () => ({
    saveActivityAction: vi.fn(),
}));

describe("ActivityForm", () => {
    it("permet de saisir le nom d'une activité", async () => {
        const user = userEvent.setup();

        render(
            <ActivityForm
                tripId={1}
                destinationId={2}
                arrivalDate="2026-12-15"
                departureDate="2026-12-25"
            />,
        );

        const input = screen.getByRole("textbox", {
            name: "Nom de l'activité",
        });

        await user.type(input, "Visite du musée");

        expect(input).toHaveValue("Visite du musée");
    });
    it("refuse une activité dont la date précède l'arrivée", () => {
        const { container } = render(
            <ActivityForm
                tripId={1}
                destinationId={2}
                arrivalDate="2026-12-15"
                departureDate="2026-12-25"
            />,
        );

        const dateInput =
            container.querySelector<HTMLInputElement>('input[name="date"]')!;

        dateInput.value = "2026-12-10";

        expect(dateInput).toBeInvalid();
        expect(dateInput.validity.rangeUnderflow).toBe(true);
    });
});
