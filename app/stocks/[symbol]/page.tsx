import type { StockQuote } from "@/types/stock";
import PriceChart from "@/components/PriceChart";
import WatchlistButton from "@/components/WatchlistButton";
import EmptyState from "@/components/EmptyState";

async function getQuote(symbol: string): Promise<StockQuote | null> {
    const res = await fetch(
        `https://api.twelvedata.com/quote?symbol=${symbol}&apikey=${process.env.TWELVE_DATA_API_KEY}`,
        { next: { revalidate: 120 } }
    );
    const data = await res.json();
    if (data.status === "error") {
        console.error(`Quote failed for ${symbol}:`, data.message);
        return null;
    }

    return {
        symbol: data.symbol,
        name: data.name,
        price: parseFloat(data.close),
        change: parseFloat(data.change),
        changePercent: parseFloat(data.percent_change),
    };
}

export default async function StockDetailPage({
    params,
}: {
    params: Promise<{ symbol: string }>;
}) {
    const { symbol } = await params;
    const stock = await getQuote(symbol.toUpperCase());

    if (!stock) {
        return (
            <EmptyState
                title={`Stock not found: ${symbol}`}
                description="Check the ticker symbol, or it may not be covered by our free data plan."
            />
        );
    }

    const isPositive = stock.change >= 0;

    return (
        <div>
            <h1 className="text-3xl font-bold text-white">{stock.symbol}</h1>
            <p className="text-gray-400">{stock.name}</p>

            <div className="mt-6 flex items-end gap-4">
                <span className="text-4xl font-bold text-white">
                    ${stock.price.toFixed(2)}
                </span>
                <span className={isPositive ? "text-green-400" : "text-red-400"}>
                    {isPositive ? "+" : ""}
                    {stock.change.toFixed(2)} ({stock.changePercent.toFixed(2)}%)
                </span>
            </div>

            <div className="mt-4">
                <WatchlistButton symbol={stock.symbol} />
            </div>

            <PriceChart symbol={stock.symbol} />
        </div>
    );
}