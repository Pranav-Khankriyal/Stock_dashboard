import { NextRequest, NextResponse } from "next/server";
import { adminAuth } from "@/lib/firebase-admin";
import clientPromise from "@/lib/mongodb";

async function getUidFromRequest(request: NextRequest) {
    const authHeader = request.headers.get("authorization");
    const token = authHeader?.split("Bearer ")[1];
    if (!token) return null;
    try {
        const decoded = await adminAuth.verifyIdToken(token);
        return decoded.uid;
    } catch {
        return null;
    }
}

export async function GET(request: NextRequest) {
    const uid = await getUidFromRequest(request);
    if (!uid) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const client = await clientPromise;
    const db = client.db("stockdash");
    const doc = await db.collection("watchlists").findOne({ uid });

    return NextResponse.json({ symbols: doc?.symbols ?? [] });
}

export async function POST(request: NextRequest) {
    const uid = await getUidFromRequest(request);
    if (!uid) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { symbol } = await request.json();
    if (!symbol || typeof symbol !== "string") {
        return NextResponse.json({ error: "Invalid symbol" }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db("stockdash");
    await db.collection("watchlists").updateOne(
        { uid },
        { $addToSet: { symbols: symbol.toUpperCase() } },
        { upsert: true }
    );

    return NextResponse.json({ success: true });
}

export async function DELETE(request: NextRequest) {
    const uid = await getUidFromRequest(request);
    if (!uid) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { symbol } = await request.json();

    const client = await clientPromise;
    const db = client.db("stockdash");
    await db.collection("watchlists").updateOne(
        { uid },
        { $pull: { symbols: symbol } }
    );

    return NextResponse.json({ success: true });
} 