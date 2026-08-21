import StockCard from "@/components/StockCard";
import type { StockQuote } from "@/types/stock";

const SYMBOLS = ["AAPL", "MSFT", "GOOGL", "TSLA"];

async function getQuote(symbol: string): Promise<StockQuote | null> {
  const res = await fetch(
    `https://api.twelvedata.com/quote?symbol=${symbol}&apikey=${process.env.TWELVE_DATA_API_KEY}`,
    { next: { revalidate: 120 } }
  );
  const data = await res.json();
  if (data.status === "error") return null;

  return {
    symbol: data.symbol,
    name: data.name,
    price: parseFloat(data.close),
    change: parseFloat(data.change),
    changePercent: parseFloat(data.percent_change),
  };
}

export default async function HomePage() {
  const quotes = await Promise.all(SYMBOLS.map(getQuote));
  const stocks = quotes.filter((q): q is StockQuote => q !== null);

  return (
    <div>
      <h1 className="text-2xl font-bold text-white">Dashboard</h1>
      <p className="mt-1 text-gray-400">Featured symbols</p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stocks.map((stock) => (
          <StockCard key={stock.symbol} stock={stock} />
        ))}
      </div>
    </div>
  );
}