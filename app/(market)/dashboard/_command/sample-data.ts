// DEMONSTRATION DATA. Replace with your API response when one exists.
export type Vessel = {
    name: string; type: string; voyage: string; arrival: string;
    berth: string; status: "Active" | "In Progress" | "Pending" | "Attention"; departure: string;
};

export const vessels: Vessel[] = [
    { name: "Sample Vessel A", type: "Container", voyage: "DEMO-001", arrival: "2026-11-30 06:00", berth: "B1", status: "Active", departure: "2026-12-01 14:00" },
    { name: "Sample Vessel B", type: "Feeder", voyage: "DEMO-002", arrival: "2026-11-30 09:30", berth: "B2", status: "In Progress", departure: "2026-11-30 22:00" },
    { name: "Sample Vessel C", type: "Container", voyage: "DEMO-003", arrival: "2026-12-01 04:00", berth: "-", status: "Pending", departure: "2026-12-02 10:00" },
    { name: "Sample Vessel D", type: "Bulk", voyage: "DEMO-004", arrival: "2026-11-29 18:00", berth: "B4", status: "Attention", departure: "2026-12-01 08:00" },
];
