"use client";

import { useEffect, useState } from "react";
import { onAuthStateChanged, type User } from "firebase/auth";
import { auth } from "@/lib/firebase-client";
import { authFetch } from "@/lib/api-client";

export default function WatchlistButton({ symbol }: { symbol: string }) {
    const [user, setUser] = useState<User | null>(null);
    const [inWatchlist, setInWatchlist] = useState(false);
    const [loading, setLoading] = useState(false);

    useEffect(() => onAuthStateChanged(auth, setUser), []);

    useEffect(() => {
        if (!user) return;
        authFetch("/api/watchlist")
            .then((res) => res.json())
            .then((data) => setInWatchlist(data.symbols?.includes(symbol)));
    }, [user, symbol]);

    if (!user) return null;

    async function toggle() {
        setLoading(true);
        const method = inWatchlist ? "DELETE" : "POST";
        await authFetch("/api/watchlist", {
            method,
            body: JSON.stringify({ symbol }),
        });
        setInWatchlist(!inWatchlist);
        setLoading(false);
    }

    return (
        <button
            onClick={toggle}
            disabled={loading}
            className="rounded border border-gray-700 px-3 py-1 text-sm text-gray-300 hover:border-gray-500"
        >
            {inWatchlist ? "− Remove from watchlist" : "+ Add to watchlist"}
        </button>
    );
}