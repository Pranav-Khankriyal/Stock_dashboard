export default function EmptyState({
    title,
    description,
}: {
    title: string;
    description?: string;
}) {
    return (
        <div className="rounded border border-gray-800 bg-gray-950 p-8 text-center">
            <p className="font-medium text-gray-300">{title}</p>
            {description && <p className="mt-1 text-sm text-gray-500">{description}</p>}
        </div>
    );
}