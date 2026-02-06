import { api } from "@/convex/_generated/api"
import { preloadQuery } from "convex/nextjs"
import { getToken } from "@/lib/auth-server"

export const profileQuery = async () => {
    const token = await getToken();
    // Skip Convex auth query when no session — getCurrentUser throws Unauthenticated otherwise
    if (!token) {
        return { _valueJSON: null };
    }
    return await preloadQuery(
        api.auth.getCurrentUser,
        {},
        { token }
    );
}