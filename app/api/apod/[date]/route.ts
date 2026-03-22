import { NextResponse } from "next/server";
import { fetchApod } from "@/lib/nasa";

interface RouteContext {
    params: Promise<{ date: string }>;
}

export async function GET(_request: Request, context: RouteContext) {
    const { date } = await context.params;

    try {
        const apod = await fetchApod(date);
        return NextResponse.json({ apod }, { status: 200 });
    } catch (error) {
        console.error("APOD date route error:", error);

        let message = "Could not retrieve NASA data for this date.";

        if (error instanceof Error) {
            message = error.message;
        }

        return NextResponse.json({ error: message }, { status: 500 });
    }
}