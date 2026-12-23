import { NextResponse } from "next/server";
import { getTruckDetails } from "@/lib/truckDetails";

const datePattern = /^\d{4}-\d{2}-\d{2}$/;

export async function GET(request: Request) {
    const date = new URL(request.url).searchParams.get("date");
    const parsedDate = date ? Date.parse(`${date}T00:00:00.000Z`) : Number.NaN;

    if (
        !date ||
        !datePattern.test(date) ||
        Number.isNaN(parsedDate) ||
        new Date(parsedDate).toISOString().slice(0, 10) !== date
    ) {
        return NextResponse.json(
            { error: "Provide a date in YYYY-MM-DD format." },
            { status: 400 },
        );
    }

    try {
        const trucks = await getTruckDetails(date);
        return NextResponse.json({ trucks });
    } catch (error) {
        console.error("Failed to fetch truck records:", error);
        return NextResponse.json(
            { error: "Truck records could not be loaded. Please try again." },
            { status: 500 },
        );
    }
}
