import { NextRequest, NextResponse } from "next/server";

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ symbol: string }> }
) {
    const { symbol } = await params;
    const apiKey = process.env.TWELVE_DATA_API_KEY;

    const res = await fetch(
        `https://api.twelvedata.com/quote?symbol=${symbol}&apikey=${apiKey}`
    );
    const data = await res.json();

    if (data.status === "error") {
        return NextResponse.json({ error: data.message }, { status: 404 });
    }

    return NextResponse.json(data);
}