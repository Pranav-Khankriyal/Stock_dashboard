import Link from "next/link";
import type { StockQuote } from "@/types/stock";

export default function StockCard({ stock }: { stock: StockQuote }) {
    const isPositive = stock.change >= 0;

    return (
        <Link
            href={`/stocks/${stock.symbol}`}
            className="block rounded-lg border border-gray-800 bg-gray-950 p-4 transition hover:border-gray-600"
        >
            <div className="flex items-baseline justify-between">
                <span className="font-semibold text-white">{stock.symbol}</span>
                <span className="text-sm text-gray-400">{stock.name}</span>
            </div>

            <div className="mt-3 flex items-end justify-between">
                <span className="text-2xl font-bold text-white">
                    ${stock.price.toFixed(2)}
                </span>
                <span
                    className={isPositive ? "text-green-400" : "text-red-400"}
                >
                    {isPositive ? "+" : ""}
                    {stock.change.toFixed(2)} ({stock.changePercent.toFixed(2)}%)
                </span>
            </div>
        </Link>
    );
}