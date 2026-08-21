export default function Loading() {
    return (
        <div className="animate-pulse">
            <div className="h-8 w-24 rounded bg-gray-800" />
            <div className="mt-2 h-4 w-40 rounded bg-gray-800" />

            <div className="mt-6 flex gap-4">
                <div className="h-10 w-32 rounded bg-gray-800" />
                <div className="h-10 w-24 rounded bg-gray-800" />
            </div>

            <div className="mt-8 h-64 w-full rounded bg-gray-800" />
        </div>
    );
}