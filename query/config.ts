import { api } from "@/convex/_generated/api"
import { preloadQuery } from "convex/nextjs"
import { getToken } from "@/lib/auth-server"

export const profileQuery = async () => {
    return await preloadQuery(
        api.auth.getCurrentUser,
        {},
        { token: await getToken() }
    )
}