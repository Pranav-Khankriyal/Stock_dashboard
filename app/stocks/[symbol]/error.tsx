"use client";

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    return (
        <div className="rounded border border-red-900 bg-red-950/50 p-6">
            <h2 className="text-lg font-semibold text-red-300">
                Something went wrong loading this stock.
            </h2>
            <p className="mt-1 text-sm text-red-400">{error.message}</p>
            <button
                onClick={reset}
                className="mt-4 rounded bg-red-800 px-4 py-2 text-sm text-white hover:bg-red-700"
            >
                Try again
            </button>
        </div>
    );
}