const BASE_URL = "https://api.nasa.gov";

export interface ApodData {
    title: string;
    explanation: string;
    url: string;
    date: string;
    media_type: string;
}

export async function fetchApod(date?: string): Promise<ApodData> {
    const key = process.env.NASA_API_KEY;

    if (!key) {
        throw new Error("Missing NASA_API_KEY");
    }

    const url =
        `${BASE_URL}/planetary/apod?api_key=${key}` +
        (date ? `&date=${encodeURIComponent(date)}` : "");

    const response = await fetch(url, { cache: "no-store" });

    if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();

    return {
        title: data.title ?? "Untitled",
        explanation: data.explanation ?? "No explanation available.",
        url: data.url ?? "",
        date: data.date ?? "",
        media_type: data.media_type ?? "image",
    };
}