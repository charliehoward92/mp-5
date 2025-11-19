"use client";

import { useState } from "react";

export default function Home() {
    const [url, setUrl] = useState("");
    const [alias, setAlias] = useState("");
    const [shortUrl, setShortUrl] = useState("");
    const [error, setError] = useState("");

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError("");
        setShortUrl("");

        try {
            const res = await fetch("/api/shorten", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ url, alias }),
            });

            const data = await res.json();

            if (!res.ok) {
                setError(data.error || "Something went wrong");
                return;
            }

            setShortUrl(`${window.location.origin}/${alias}`);
        } catch {
            setError("Network error — is your server running?");
        }
    }

    return (
        <main className="p-6 max-w-lg mx-auto">
            <h1 className="text-3xl font-bold mb-4">URL Shortener</h1>

            <form onSubmit={handleSubmit} className="space-y-4">
                <input
                    className="border p-2 w-full"
                    placeholder="Enter long URL"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    required
                />

                <input
                    className="border p-2 w-full"
                    placeholder="Custom alias"
                    value={alias}
                    onChange={(e) => setAlias(e.target.value)}
                    required
                />

                <button
                    type="submit"
                    className="bg-blue-600 text-white p-2 rounded w-full hover:bg-blue-700"
                >
                    Shorten
                </button>
            </form>

            {error && <p className="mt-4 text-red-600">{error}</p>}

            {shortUrl && (
                <p className="mt-4 text-green-700">
                    Short URL: <a href={shortUrl}>{shortUrl}</a>
                </p>
            )}
        </main>
    );
}
