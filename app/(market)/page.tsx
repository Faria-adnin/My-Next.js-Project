import type { Metadata } from "next";
import HomeOverview from "./home-overview";

export const metadata: Metadata = {
    title: "PortManagement | Port Operations",
    description:
        "A clear workspace for container operations, capacity tracking, and daily truck gate-pass records.",
};

export default function Home() {
    return <HomeOverview />;
}
