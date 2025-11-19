import { redirect } from "next/navigation";
import { connectToDB } from "@/lib/db";

interface AliasPageProps {
    params: { alias: string };
}

export default async function AliasPage({ params }: AliasPageProps) {
    try {
        const client = await connectToDB();
        const db = client.db("urlShortener");
        const collection = db.collection("links");

        const entry = await collection.findOne({ alias: params.alias });

        if (!entry) {
            redirect("/");
        }

        redirect(entry.url);
    } catch (err) {
        console.error("Error fetching alias:", err);
        redirect("/");
    }
}
