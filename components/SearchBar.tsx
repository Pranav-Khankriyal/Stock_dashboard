"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

interface SearchResult {
    symbol: string;
    name: string;
}

export default function SearchBar() {
    const router = useRouter();
    const [query, setQuery] = useState("");
    const [results, setResults] = useState<SearchResult[]>([]);
    const [open, setOpen] = useState(false);
    const boxRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (query.trim().length < 1) {
            setResults([]);
            return;
        }

        const timeout = setTimeout(() => {
            fetch(`/api/stocks/search?q=${encodeURIComponent(query)}`)
                .then((res) => res.json())
                .then((data) => {
                    setResults(data.results);
                    setOpen(true);
                });
        }, 300);

        return () => clearTimeout(timeout);
    }, [query]);

    useEffect(() => {
        function handleClickOutside(e: MouseEvent) {
            if (boxRef.current && !boxRef.current.contains(e.target as Node)) {
                setOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    function selectStock(symbol: string) {
        setQuery("");
        setResults([]);
        setOpen(false);
        router.push(`/stocks/${symbol}`);
    }

    return (
        <div ref={boxRef} className="relative w-64">
            <input
                type="text"
                placeholder="Search stocks..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => results.length > 0 && setOpen(true)}
                className="w-full rounded border border-gray-700 bg-gray-950 px-3 py-1.5 text-sm text-white"
            />

            {open && query.trim().length > 0 && (
                <div className="absolute mt-1 w-full rounded border border-gray-700 bg-gray-950 shadow-lg">
                    {results.length > 0 ? (
                        results.map((r) => (
                            <button
                                key={r.symbol}
                                onClick={() => selectStock(r.symbol)}
                                className="flex w-full items-center justify-between px-3 py-2 text-left text-sm hover:bg-gray-800"
                            >
                                <span className="font-medium text-white">{r.symbol}</span>
                                <span className="truncate text-gray-500">{r.name}</span>
                            </button>
                        ))
                    ) : (
                        <p className="px-3 py-2 text-sm text-gray-500">No matches found</p>
                    )}
                </div>
            )}
        </div>
    );
}