import { NextResponse } from "next/server";
import { connectToDB } from "@/lib/db";

function isValidUrl(url: string) {
    try {
        new URL(url);
        return true;
    } catch {
        return false;
    }
}

export async function POST(req: Request) {
    const { url, alias } = await req.json();

    if (!isValidUrl(url)) {
        return NextResponse.json({ error: "Invalid URL" }, { status: 400 });
    }

    const client = await connectToDB();
    const db = client.db("urlShortener");
    const collection = db.collection("links");

    const exists = await collection.findOne({ alias });
    if (exists) {
        return NextResponse.json({ error: "Alias already taken" }, { status: 400 });
    }

    await collection.insertOne({ alias, url });

    return NextResponse.json({ success: true });
}
