import { redirect } from "next/navigation";
import { connectToDB } from "@/lib/db";

export default async function AliasPage({ params }: { params: Promise<{ alias: string }> }) {
    const { alias } = await params;

    const client = await connectToDB();
    const db = client.db("urlShortener");
    const collection = db.collection("links");

    const result = await collection.findOne({ alias });

    if (!result) {
        return <div>Alias not found.</div>;
    }

    // Redirect to the long URL
    redirect(result.url);
}
