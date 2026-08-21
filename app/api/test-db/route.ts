import clientPromise from "@/lib/mongodb";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        const client = await clientPromise;
        const db = client.db("stockdash");
        await db.collection("_test").insertOne({ ok: true, at: new Date() });
        return NextResponse.json({ connected: true });
    } catch (error) {
        console.error("MongoDB connection error:", error);
        return NextResponse.json(
            { connected: false, error: String(error) },
            { status: 500 }
        );
    }
}