import { NextRequest, NextResponse } from "next/server";

const RANGE_CONFIG: Record<string, { interval: string; outputsize: number }> = {
    "1D": { interval: "5min", outputsize: 78 },
    "1W": { interval: "1h", outputsize: 40 },
    "1M": { interval: "1day", outputsize: 30 },
    "1Y": { interval: "1week", outputsize: 52 },
};

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ symbol: string }> }
) {
    const { symbol } = await params;
    const range = request.nextUrl.searchParams.get("range") ?? "1M";
    const config = RANGE_CONFIG[range] ?? RANGE_CONFIG["1M"];

    const res = await fetch(
        `https://api.twelvedata.com/time_series?symbol=${symbol}&interval=${config.interval}&outputsize=${config.outputsize}&apikey=${process.env.TWELVE_DATA_API_KEY}`,
        { next: { revalidate: 300 } }
    );
    const data = await res.json();

    if (data.status === "error") {
        return NextResponse.json({ error: data.message }, { status: 404 });
    }

    const points = data.values
        .map((v: { datetime: string; close: string }) => ({
            date: v.datetime,
            price: parseFloat(v.close),
        }))
        .reverse();

    return NextResponse.json(points);
}