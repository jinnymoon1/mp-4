import { NextRequest, NextResponse } from "next/server";
import { fetchApod } from "@/lib/nasa";

export async function GET(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams;
    const date = searchParams.get("date") ?? "";

    try {
        const apod = await fetchApod(date ? date : undefined);
        return NextResponse.json({ apod }, { status: 200 });
    } catch (error) {
        console.error("APOD route error:", error);

        let message = "Could not retrieve NASA data right now.";

        if (error instanceof Error) {
            message = error.message;
        }

        return NextResponse.json({ error: message }, { status: 500 });
    }
}