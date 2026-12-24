"use client";

import { useEffect, useRef, useState } from "react";
import { vessels, type Vessel } from "./sample-data";

const CSS = `
.cc-in, section[aria-label="Operations summary"] > article { animation: cc-rise .6s backwards; transition: translate .3s, box-shadow .3s; }
section[aria-label="Operations summary"] > article:nth-child(2) { animation-delay: .1s; }
section[aria-label="Operations summary"] > article:nth-child(3) { animation-delay: .2s; }
section[aria-label="Operations summary"] > article:nth-child(4) { animation-delay: .3s; }
section[aria-label="Operations summary"] > article:hover, .cc-card:hover { translate: 0 -4px; box-shadow: 0 16px 30px -18px rgb(8 145 178 / .5); }
.cc-live { animation: cc-pulse 2s infinite; }
.cc-ship { animation: cc-bob 6s ease-in-out infinite; }
.cc-box { animation: cc-lift 5s ease-in-out infinite; }
@keyframes cc-rise { from { opacity: 0; transform: translateY(18px); } }
@keyframes cc-pulse { 50% { opacity: .3; } }
@keyframes cc-bob { 50% { transform: translateY(3px); } }
@keyframes cc-lift { 50% { transform: translateY(-48px); } }
@media (prefers-reduced-motion: reduce) { .cc-in, .cc-live, .cc-ship, .cc-box, section[aria-label="Operations summary"] > article { animation: none; transition: none; } }
`;

const colors: Record<Vessel["status"], string> = {
    Active: "bg-emerald-100 text-emerald-800",
    "In Progress": "bg-blue-100 text-blue-800",
    Pending: "bg-orange-100 text-orange-800",
    Attention: "bg-rose-100 text-rose-800",
};
const columns: [keyof Vessel, string][] = [
    ["name", "Vessel"], ["type", "Type"], ["voyage", "Voyage"], ["arrival", "Arrival"],
    ["berth", "Berth"], ["status", "Status"], ["departure", "Departure"],
];
const card = "cc-in cc-card rounded-2xl border border-slate-200 bg-white p-5 shadow-sm";

function CountUp({ value }: { value: number }) {
    const [shown, setShown] = useState(0);
    const from = useRef(0);
    useEffect(() => {
        const start = performance.now();
        const initial = from.current;
        let frame = requestAnimationFrame(function step(now) {
            const p = Math.min((now - start) / 800, 1);
            from.current = Math.round(initial + (value - initial) * p);
            setShown(from.current);
            if (p < 1) frame = requestAnimationFrame(step);
        });
        return () => cancelAnimationFrame(frame);
    }, [value]);
    return <>{shown}</>;
}

type Props = { importCount: number; exportCount: number; isLoading: boolean; onRefresh: () => void };

export default function CommandCenter({ importCount, exportCount, isLoading, onRefresh }: Props) {
    const [query, setQuery] = useState("");
    const [status, setStatus] = useState("All");
    const [sort, setSort] = useState<keyof Vessel>("arrival");
    const [ascending, setAscending] = useState(true);

    const total = importCount + exportCount;
    const importShare = total ? (importCount / total) * 100 : 0;
    const largest = Math.max(importCount, exportCount, 1);

    const rows = vessels
        .filter((v) => status === "All" || v.status === status)
        .filter((v) => `${v.name} ${v.voyage} ${v.berth}`.toLowerCase().includes(query.trim().toLowerCase()))
        .sort((a, b) => a[sort].localeCompare(b[sort]) * (ascending ? 1 : -1));

    const stats: [string, number, string][] = [
        ["Vessels at berth", vessels.filter((v) => v.berth !== "-").length, "Active"],
        ["Vessels expected", vessels.filter((v) => v.status === "Pending").length, "Pending"],
        ["Need attention", vessels.filter((v) => v.status === "Attention").length, "Attention"],
    ];

    return (
        <div className="space-y-6">
            <style dangerouslySetInnerHTML={{ __html: CSS }} />

            <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="rounded-full bg-amber-100 px-3 py-1.5 text-sm font-semibold text-amber-900">
                    Vessel information below is demonstration data
                </p>
                <button type="button" onClick={onRefresh} disabled={isLoading} className="rounded-lg bg-slate-950 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700 disabled:opacity-50">
                    {isLoading ? "Refreshing…" : "Refresh gate records"}
                </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
                {stats.map(([label, value, filter]) => (
                    <button key={label} type="button" onClick={() => setStatus(filter)} title="Filter the vessel table" className={`${card} text-left`}>
                        <span className="text-sm text-slate-500">{label} (sample)</span>
                        <span className="mt-2 block text-3xl font-bold text-slate-900"><CountUp value={value} /></span>
                    </button>
                ))}
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
                <section className={card}>
                    <h2 className="font-bold text-slate-900">Port activity overview (illustration)</h2>
                    <svg viewBox="0 0 400 190" role="img" aria-label="Aerial view of a vessel at berth with cranes and container yard" className="mt-3 w-full rounded-xl bg-slate-400">
                        {Array.from({ length: 36 }, (_, i) => (
                            <rect key={i} x={14 + (i % 12) * 32} y={10 + Math.floor(i / 12) * 18} width="28" height="13" fill={["#0e7490", "#b45309", "#1d4ed8", "#047857"][(i * 7) % 4]} />
                        ))}
                        <rect y="100" width="400" height="90" fill="#0c4a6e" />
                        <g className="cc-ship">
                            <path d="M50 118H310Q350 130 360 142Q350 154 310 166H50Z" fill="#0f172a" />
                            {[80, 112, 144, 176, 208, 240, 272].map((x) => <rect key={x} x={x} y="128" width="28" height="28" fill="#22d3ee" />)}
                        </g>
                        <path d="M122 70V165M150 70V165M252 70V165M280 70V165" stroke="#f97316" strokeWidth="4" />
                        <rect className="cc-box" x="122" y="132" width="28" height="13" fill="#fbbf24" />
                    </svg>
                </section>

                <section className={card}>
                    <h2 className="font-bold text-slate-900">Import vs export</h2>
                    <p className="text-sm text-slate-500">From the container counters on this page</p>
                    <div className="mt-4 flex items-center justify-around gap-4">
                        <div className="flex h-36 items-end gap-4">
                            {([["Import", importCount, "bg-blue-600"], ["Export", exportCount, "bg-emerald-600"]] as const).map(([label, value, color]) => (
                                <div key={label} title={`${label}: ${value}`} className="flex h-full w-14 flex-col items-center justify-end text-xs font-semibold text-slate-700">
                                    {value}
                                    <div className={`w-full rounded-t-lg transition-all duration-700 ${color}`} style={{ height: `${(value / largest) * 75}%` }} />
                                    {label}
                                </div>
                            ))}
                        </div>
                        <div role="img" aria-label={`Imports ${Math.round(importShare)} percent of containers`} className="grid h-32 w-32 place-items-center rounded-full"
                            style={{ background: total ? `conic-gradient(#2563eb ${importShare}%, #059669 0)` : "#e2e8f0" }}>
                            <div className="grid h-20 w-20 place-items-center rounded-full bg-white text-center text-xs text-slate-600">
                                <span><b className="block text-xl text-slate-900"><CountUp value={total} /></b>total</span>
                            </div>
                        </div>
                    </div>
                </section>
            </div>

            <section className={card}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="font-bold text-slate-900">Vessel operations (sample)</h2>
                    <div className="flex flex-wrap gap-2">
                        <input type="search" aria-label="Search vessels" placeholder="Search vessels" value={query} onChange={(e) => setQuery(e.target.value)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm" />
                        <select aria-label="Filter by status" value={status} onChange={(e) => setStatus(e.target.value)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm">
                            {["All", ...Object.keys(colors)].map((s) => <option key={s}>{s}</option>)}
                        </select>
                    </div>
                </div>
                <div className="mt-4 overflow-x-auto">
                    <table className="w-full whitespace-nowrap text-left text-sm">
                        <thead>
                            <tr>
                                {columns.map(([key, label]) => (
                                    <th key={key} scope="col" aria-sort={sort === key ? (ascending ? "ascending" : "descending") : undefined} className="bg-slate-50 px-3 py-2">
                                        <button type="button" className="font-semibold" onClick={() => { setAscending(sort === key ? !ascending : true); setSort(key); }}>
                                            {label} {sort === key ? (ascending ? "↑" : "↓") : ""}
                                        </button>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {rows.map((v) => (
                                <tr key={v.voyage} className="hover:bg-cyan-50">
                                    {columns.map(([key]) => (
                                        <td key={key} className="px-3 py-3">
                                            {key === "status" ? (
                                                <span className={`rounded-full px-2 py-1 text-xs font-semibold ${colors[v.status]}`}>
                                                    {v.status === "Active" && <span className="cc-live">● </span>}{v.status}
                                                </span>
                                            ) : v[key]}
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {rows.length === 0 && <p className="p-4 text-center text-slate-500">No vessels match.</p>}
                </div>
            </section>

            <details className={card}>
                <summary className="cursor-pointer font-bold text-slate-900">Recent activity (sample)</summary>
                <ul className="mt-3 space-y-3 border-l-2 border-cyan-200 pl-4 text-sm">
                    {[...vessels].sort((a, b) => b.arrival.localeCompare(a.arrival)).map((v) => (
                        <li key={v.voyage}>
                            ⚓ {v.name} {v.status === "Pending" ? "is expected" : `arrived at berth ${v.berth}`}
                            <span className="block text-xs text-slate-500">{v.arrival} · {v.status}</span>
                        </li>
                    ))}
                </ul>
            </details>
        </div>
    );
}
