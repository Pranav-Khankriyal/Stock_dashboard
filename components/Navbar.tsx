"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { onAuthStateChanged, signOut, type User } from "firebase/auth";
import { auth } from "@/lib/firebase-client";
import SearchBar from "@/components/SearchBar";

export default function Navbar() {
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        return onAuthStateChanged(auth, (u) => setUser(u));
    }, []);

    return (
        <header className="border-b border-gray-800 bg-gray-950">
            <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
                <Link href="/" className="text-lg font-semibold text-white">
                    StockDash
                </Link>
                <SearchBar />

                <div className="flex items-center gap-6 text-sm text-gray-300">
                    <Link href="/" className="hover:text-white">
                        Dashboard
                    </Link>
                    <Link href="/watchlist" className="hover:text-white">
                        Watchlist
                    </Link>

                    {user ? (
                        <>
                            <span className="text-gray-500">{user.email}</span>
                            <button onClick={() => signOut(auth)} className="hover:text-white">
                                Log out
                            </button>
                        </>
                    ) : (
                        <Link href="/login" className="hover:text-white">
                            Log in
                        </Link>
                    )}
                </div>
            </nav>
        </header>
    );
}