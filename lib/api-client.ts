import { auth } from "@/lib/firebase-client";

export async function authFetch(url: string, options: RequestInit = {}) {
    const token = await auth.currentUser?.getIdToken();
    return fetch(url, {
        ...options,
        headers: {
            ...options.headers,
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
        },
    });
}