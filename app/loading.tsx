export default function Loading() {
    return (
        <div className="animate-pulse">
            <div className="h-8 w-40 rounded bg-gray-800" />
            <div className="mt-1 h-4 w-32 rounded bg-gray-800" />
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[...Array(4)].map((_, i) => (
                    <div key={i} className="h-28 rounded-lg bg-gray-800" />
                ))}
            </div>
        </div>
    );
}