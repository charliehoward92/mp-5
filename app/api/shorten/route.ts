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
    try {
        const { url, alias } = await req.json();

        if (!isValidUrl(url)) {
            return NextResponse.json({ error: "Invalid URL" }, { status: 400 });
        }

        const client = await connectToDB();
        const db = client.db("urlShortener");
        const collection = db.collection("links");

        const exists = await collection.findOne({ alias });
        if (exists) {
            return NextResponse.json({ error: "Alias already exists" }, { status: 400 });
        }

        await collection.insertOne({
            alias,
            url,
            createdAt: new Date(),
        });

        const shortUrl = `${req.headers.get("origin")}/${alias}`;
        return NextResponse.json({ shortUrl });

    } catch (err) {
        console.error("API Error:", err);
        return NextResponse.json({ error: "Server error" }, { status: 500 });
    }
}
