import { logoutAction } from "@/app/auth/actions";

export default function LogoutButton() {
    return (
        <form action={logoutAction}>
            <button
                type="submit"
                className="rounded bg-red-700 hover:bg-red-800 px-4 py-2 font-bold text-white cursor-pointer"
            >
                Se déconnecter
            </button>
        </form>
    );
}