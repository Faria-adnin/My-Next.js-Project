"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import CommandCenter from "./_command/CommandCenter";

type TruckRecord = {
    driver_name: string | null;
    driver_gate_pass: string | null;
};

const initialDate = "2026-11-30";
const initialImportCount = 20;
const initialExportCount = 30;
const containerCapacity = 90;
const pageSize = 10;

export default function DashboardClient() {
    const [importCount, setImportCount] = useState(initialImportCount);
    const [exportCount, setExportCount] = useState(initialExportCount);
    const [date, setDate] = useState(initialDate);
    const [search, setSearch] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [refreshKey, setRefreshKey] = useState(0);
    const [trucks, setTrucks] = useState<TruckRecord[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const totalContainers = importCount + exportCount;
    const capacityPercentage = Math.min(
        (totalContainers / containerCapacity) * 100,
        100,
    );
    // To remember the counting
    const filteredTrucks = useMemo(() => {
        const normalizedSearch = search.trim().toLowerCase();
        if (!normalizedSearch) {
            return trucks;
        }

        return trucks.filter((truck) =>
            `${truck.driver_name ?? ""} ${truck.driver_gate_pass ?? ""}`
                .toLowerCase()
                .includes(normalizedSearch),
        );
    }, [search, trucks]);

    // total 10 records
    const totalPages = Math.max(1, Math.ceil(filteredTrucks.length / pageSize)); // Calculate the number of pages
    const firstRecordIndex = (currentPage - 1) * pageSize; // Calculate the starting index
    const visibleTrucks = filteredTrucks.slice(
        firstRecordIndex,
        firstRecordIndex + pageSize,
    );
    
    // Understanding useEffect and API calls
    useEffect(() => {
        const controller = new AbortController();

        async function loadTrucks() {
            setIsLoading(true);
            setError(null);

            try {
                const response = await fetch(
                    `/api/trucks?date=${encodeURIComponent(date)}`,
                    { signal: controller.signal },
                );
                const result: { trucks?: TruckRecord[]; error?: string } =
                    await response.json();

                if (!response.ok) {
                    throw new Error(result.error ?? "Unable to load truck records.");
                }

                setTrucks(result.trucks ?? []);
            } catch (requestError) {
                if (controller.signal.aborted) {
                    return;
                }

                console.error("Failed to load dashboard truck records:", requestError);
                setError(
                    requestError instanceof Error
                        ? requestError.message
                        : "Unable to load truck records.",
                );
                setTrucks([]);
            } finally {
                if (!controller.signal.aborted) {
                    setIsLoading(false);
                }
            }
        }

        void loadTrucks();
        return () => controller.abort();
    }, [date, refreshKey]);

    function resetContainers() {
        setImportCount(initialImportCount);
        setExportCount(initialExportCount);
    }

    return (
        <div className="space-y-8">
            <section className="relative isolate overflow-hidden rounded-3xl bg-slate-950 text-white shadow-xl">
                <Image
                    src="/products/port-activity.svg"
                    alt="Illustration of containers being moved by a port crane"
                    width={640}
                    height={360}
                    priority
                    className="absolute inset-0 -z-20 h-full w-full object-cover opacity-35"
                />
                <div className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950 via-slate-950/85 to-slate-900/35" />
                <div className="flex flex-col gap-8 p-6 sm:p-10 lg:flex-row lg:items-end lg:justify-between">
                    <div className="max-w-2xl">
                        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">
                            Port operations
                        </p>
                        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">
                            Operations dashboard
                        </h1>
                        <p className="mt-4 max-w-xl leading-7 text-slate-200">
                            Keep container activity and daily truck gate-pass records in
                            one clear, easy-to-follow view.
                        </p>
                    </div>
                    <label className="grid gap-2 text-sm font-medium text-slate-200">
                        Truck records date
                        <input
                            type="date"
                            value={date}
                            onChange={(event) => {
                                setCurrentPage(1);
                                setDate(event.target.value);
                            }}
                            className="rounded-lg border border-white/20 bg-slate-900/80 px-4 py-3 text-white outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                        />
                    </label>
                </div>
            </section>

            <section aria-label="Operations summary" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <p className="text-sm font-medium text-slate-500">Import containers</p>
                    <p className="mt-2 text-3xl font-bold text-blue-700">{importCount}</p>
                    <div className="mt-4 flex gap-2">
                        <button
                            type="button"
                            onClick={() => setImportCount((count) => count + 1)}
                            className="rounded-lg bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-800 hover:bg-blue-100 focus-visible:outline-2 focus-visible:outline-blue-700"
                        >
                            Add
                        </button>
                        <button
                            type="button"
                            onClick={() => setImportCount((count) => Math.max(0, count - 1))}
                            disabled={importCount === 0}
                            className="rounded-lg bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-200 focus-visible:outline-2 focus-visible:outline-slate-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            Remove
                        </button>
                    </div>
                </article>

                <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <p className="text-sm font-medium text-slate-500">Export containers</p>
                    <p className="mt-2 text-3xl font-bold text-emerald-700">{exportCount}</p>
                    <div className="mt-4 flex gap-2">
                        <button
                            type="button"
                            onClick={() => setExportCount((count) => count + 1)}
                            className="rounded-lg bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-800 hover:bg-emerald-100 focus-visible:outline-2 focus-visible:outline-emerald-700"
                        >
                            Add
                        </button>
                        <button
                            type="button"
                            onClick={() => setExportCount((count) => Math.max(0, count - 1))}
                            disabled={exportCount === 0}
                            className="rounded-lg bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-200 focus-visible:outline-2 focus-visible:outline-slate-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            Remove
                        </button>
                    </div>
                </article>

                <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <p className="text-sm font-medium text-slate-500">Total containers</p>
                    <p className="mt-2 text-3xl font-bold text-slate-900">{totalContainers}</p>
                    <div
                        role="progressbar"
                        aria-label="Container capacity"
                        aria-valuemin={0}
                        aria-valuemax={containerCapacity}
                        aria-valuenow={Math.min(totalContainers, containerCapacity)}
                        className="mt-5 h-2 overflow-hidden rounded-full bg-slate-100"
                    >
                        <div
                            className={`h-full rounded-full transition-all ${
                                totalContainers > containerCapacity
                                    ? "bg-rose-500"
                                    : "bg-cyan-500"
                            }`}
                            style={{ width: `${capacityPercentage}%` }}
                        />
                    </div>
                    <p className={`mt-2 text-sm font-medium ${
                        totalContainers > containerCapacity
                            ? "text-rose-700"
                            : "text-slate-500"
                    }`}>
                        {totalContainers > containerCapacity
                            ? `Over the ${containerCapacity}-container limit`
                            : `${containerCapacity - totalContainers} spaces remaining`}
                    </p>
                </article>

                <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <p className="text-sm font-medium text-slate-500">Truck gate passes</p>
                    <p className="mt-2 text-3xl font-bold text-cyan-800">
                        {isLoading ? "—" : error ? "—" : trucks.length}
                    </p>
                    <p className="mt-2 text-sm text-slate-500">
                        {isLoading ? "Loading selected day…" : `Records for ${date}`}
                    </p>
                </article>
            </section>

            <CommandCenter
                importCount={importCount}
                exportCount={exportCount}
                isLoading={isLoading}
                onRefresh={() => {
                    setCurrentPage(1);
                    setRefreshKey((key) => key + 1);
                }}
            />

            <section className="grid gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(16rem,0.8fr)]">
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                    <div className="flex flex-col gap-4 border-b border-slate-200 p-5 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <p className="text-sm font-semibold uppercase tracking-wider text-cyan-700">
                                Gate activity
                            </p>
                            <h2 className="mt-1 text-xl font-bold text-slate-900">
                                Truck gate-pass records
                            </h2>
                            <p className="mt-1 text-sm text-slate-500">
                                Search driver names or gate-pass numbers.
                            </p>
                        </div>
                        <label className="grid gap-1 text-sm font-medium text-slate-600">
                            Search records
                            <input
                                type="search"
                                value={search}
                                onChange={(event) => {
                                    setCurrentPage(1);
                                    setSearch(event.target.value);
                                }}
                                placeholder="Driver or pass number"
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-cyan-600 focus:ring-2 focus:ring-cyan-100 sm:w-64"
                            />
                        </label>
                    </div>

                    {error ? (
                        <p role="alert" className="p-6 text-sm text-rose-700">{error}</p>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-slate-50 text-slate-600">
                                    <tr>
                                        <th scope="col" className="px-5 py-3 font-semibold">#</th>
                                        <th scope="col" className="px-5 py-3 font-semibold">Driver name</th>
                                        <th scope="col" className="px-5 py-3 font-semibold">Gate pass</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {isLoading ? (
                                        <tr>
                                            <td colSpan={3} className="px-5 py-8 text-center text-slate-500">
                                                Loading truck records…
                                            </td>
                                        </tr>
                                    ) : visibleTrucks.length > 0 ? (
                                        visibleTrucks.map((truck, index) => (
                                            <tr key={`${truck.driver_gate_pass ?? "pass"}-${index}`} className="hover:bg-slate-50">
                                                <td className="px-5 py-3 text-slate-500">{firstRecordIndex + index + 1}</td>
                                                <td className="px-5 py-3 font-medium text-slate-800">{truck.driver_name ?? "Not provided"}</td>
                                                <td className="px-5 py-3 text-slate-600">{truck.driver_gate_pass ?? "Not provided"}</td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan={3} className="px-5 py-8 text-center text-slate-500">
                                                {trucks.length === 0
                                                    ? "No gate-pass records found for this date."
                                                    : "No records match your search."}
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    )}
                    <div className="flex flex-col gap-3 border-t border-slate-200 px-5 py-3 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
                        <p>
                            Showing {filteredTrucks.length === 0 ? 0 : firstRecordIndex + 1}–
                            {Math.min(firstRecordIndex + pageSize, filteredTrucks.length)} of{" "}
                            {filteredTrucks.length} matches ({trucks.length} total)
                        </p>
                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
                                disabled={currentPage === 1 || isLoading}
                                className="rounded-md border border-slate-300 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                Previous
                            </button>
                            <span aria-live="polite">
                                Page {currentPage} of {totalPages}
                            </span>
                            <button
                                type="button"
                                onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}
                                disabled={currentPage >= totalPages || isLoading}
                                className="rounded-md border border-slate-300 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                Next
                            </button>
                        </div>
                    </div>
                </div>

                <aside className="space-y-5">
                    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                        <Image
                            src="/products/container-operations.svg"
                            alt="Illustration of organized shipping containers"
                            width={640}
                            height={360}
                            className="h-44 w-full object-cover"
                        />
                        <div className="p-5">
                            <h2 className="font-bold text-slate-900">Container operations</h2>
                            <p className="mt-2 text-sm leading-6 text-slate-600">
                                Monitor import and export activity and keep an eye on your
                                configured container capacity.
                            </p>
                            <button
                                type="button"
                                onClick={resetContainers}
                                className="mt-4 text-sm font-semibold text-cyan-800 hover:text-cyan-950 focus-visible:outline-2 focus-visible:outline-cyan-700"
                            >
                                Reset container counts
                            </button>
                        </div>
                    </article>
                    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                        <Image
                            src="/products/truck-gate-pass.svg"
                            alt="Illustration of a truck passing through a port gate"
                            width={640}
                            height={360}
                            className="h-44 w-full object-cover"
                        />
                        <div className="p-5">
                            <h2 className="font-bold text-slate-900">Daily gate activity</h2>
                            <p className="mt-2 text-sm leading-6 text-slate-600">
                                Choose a date to load the matching driver and gate-pass
                                records from the operations database.
                            </p>
                        </div>
                    </article>
                </aside>
            </section>
        </div>
    );
}
