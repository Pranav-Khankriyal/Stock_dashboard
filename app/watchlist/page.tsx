"use client";

import { useEffect, useState } from "react";
import { onAuthStateChanged, type User } from "firebase/auth";
import { auth } from "@/lib/firebase-client";
import { authFetch } from "@/lib/api-client";
import StockCard from "@/components/StockCard";
import EmptyState from "@/components/EmptyState";
import type { StockQuote } from "@/types/stock";

export default function WatchlistPage() {
    const [user, setUser] = useState<User | null>(null);
    const [stocks, setStocks] = useState<StockQuote[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => onAuthStateChanged(auth, setUser), []);

    useEffect(() => {
        if (!user) {
            setLoading(false);
            return;
        }
        authFetch("/api/watchlist")
            .then(async (res) => {
                if (!res.ok) {
                    console.error("Watchlist fetch failed:", res.status);
                    setLoading(false);
                    return;
                }
                const data = await res.json();
                const symbols: string[] = data.symbols ?? [];
                const quotes = await Promise.all(
                    symbols.map((s) => fetch(`/api/stocks/${s}`).then((r) => r.json()))
                );
                setStocks(
                    quotes.map((q) => ({
                        symbol: q.symbol,
                        name: q.name,
                        price: parseFloat(q.close),
                        change: parseFloat(q.change),
                        changePercent: parseFloat(q.percent_change),
                    }))
                );
                setLoading(false);
            });
    }, [user]);

    if (!user) return <EmptyState title="Log in to see your watchlist" />;
    if (loading) return <EmptyState title="Loading watchlist..." />;
    if (stocks.length === 0)
        return (
            <EmptyState
                title="Your watchlist is empty"
                description="Search for a stock and add it to your watchlist."
            />
        );

    return (
        <div>
            <h1 className="text-2xl font-bold text-white">Your Watchlist</h1>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {stocks.map((s) => (
                    <StockCard key={s.symbol} stock={s} />
                ))}
            </div>
        </div>
    );
}