import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
    const q = request.nextUrl.searchParams.get("q");
    if (!q || q.length < 1) {
        return NextResponse.json({ results: [] });
    }

    const res = await fetch(
        `https://api.twelvedata.com/symbol_search?symbol=${encodeURIComponent(q)}&apikey=${process.env.TWELVE_DATA_API_KEY}`
    );
    const data = await res.json();

    const seen = new Set<string>();
    const results = (data.data ?? [])
        .filter((item: { instrument_type: string }) => item.instrument_type === "Common Stock")
        .filter((item: { symbol: string }) => {
            if (seen.has(item.symbol)) return false;
            seen.add(item.symbol);
            return true;
        })
        .slice(0, 8)
        .map((item: { symbol: string; instrument_name: string }) => ({
            symbol: item.symbol,
            name: item.instrument_name,
        }));

    return NextResponse.json({ results });
}