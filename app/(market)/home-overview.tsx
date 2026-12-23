"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

type TruckRecord = {
    driver_name: string | null;
    driver_gate_pass: string | null;
};

const initialDate = "2026-11-30";
const capacity = 90;

export default function HomeOverview() {
    const [importCount, setImportCount] = useState(20);
    const [exportCount, setExportCount] = useState(30);
    const [date, setDate] = useState(initialDate);
    const [truckCount, setTruckCount] = useState<number | null>(null);
    const [truckError, setTruckError] = useState<string | null>(null);

    const totalContainers = importCount + exportCount;
    const isOverCapacity = totalContainers > capacity;

    useEffect(() => {
        const controller = new AbortController();

        async function loadTruckCount() {
            setTruckError(null);
            setTruckCount(null);

            try {
                const response = await fetch(
                    `/api/trucks?date=${encodeURIComponent(date)}`,
                    { signal: controller.signal },
                );
                const result: { trucks?: TruckRecord[]; error?: string } =
                    await response.json();

                if (!response.ok) {
                    throw new Error(result.error ?? "Unable to load gate-pass records.");
                }

                setTruckCount(result.trucks?.length ?? 0);
            } catch (error) {
                if (controller.signal.aborted) {
                    return;
                }

                console.error("Failed to load home page gate-pass count:", error);
                setTruckError(
                    error instanceof Error
                        ? error.message
                        : "Unable to load gate-pass records.",
                );
            }
        }

        void loadTruckCount();
        return () => controller.abort();
    }, [date]);

    return (
        <div className="home-page space-y-16 pb-8 sm:space-y-20">
            <section className="relative isolate overflow-hidden rounded-[2rem] bg-slate-950 text-white shadow-2xl shadow-slate-300/60">
                <Image
                    src="/products/port-activity.svg"
                    alt="Illustration of cranes and containers at a port"
                    width={640}
                    height={360}
                    priority
                    className="absolute inset-0 -z-20 h-full w-full object-cover opacity-35"
                />
                <div className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-900/35" />
                <div className="grid gap-10 px-6 py-12 sm:px-10 sm:py-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:px-14 lg:py-20">
                    <div className="home-rise max-w-2xl">
                        <span className="inline-flex items-center gap-2 rounded-full border border-cyan-200/20 bg-cyan-200/10 px-4 py-2 text-sm font-medium text-cyan-100">
                            <span className="h-2 w-2 rounded-full bg-emerald-400" />
                            Your port operations, in view
                        </span>
                        <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                            Keep every move{" "}
                            <span className="text-cyan-300">moving forward.</span>
                        </h1>
                        <p className="mt-5 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
                            A clearer way to follow container activity, check capacity,
                            and find daily truck gate-pass records—all from one
                            straightforward workspace.
                        </p>
                        <div className="mt-8 flex flex-wrap gap-3">
                            <Link
                                href="/dashboard"
                                className="rounded-xl bg-cyan-300 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                            >
                                Open operations dashboard
                            </Link>
                            <Link
                                href="/about"
                                className="rounded-xl border border-white/20 px-5 py-3 font-semibold text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                            >
                                About PortManagement
                            </Link>
                        </div>
                    </div>

                    <div className="home-float relative mx-auto w-full max-w-lg">
                        <div className="absolute -inset-4 rounded-[2rem] bg-cyan-300/10 blur-2xl" />
                        <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-slate-900/70 p-3 shadow-2xl backdrop-blur-sm">
                            <Image
                                src="/products/container-operations.svg"
                                alt="Illustration of organized shipping containers"
                                width={640}
                                height={360}
                                className="h-56 w-full rounded-2xl object-cover sm:h-72"
                            />
                            <div className="flex items-center justify-between gap-4 px-3 py-4">
                                <div>
                                    <p className="text-sm text-slate-300">Port capacity</p>
                                    <p className="mt-1 text-xl font-bold">
                                        {totalContainers}{" "}
                                        <span className="text-sm font-medium text-slate-400">
                                            / {capacity} containers
                                        </span>
                                    </p>
                                </div>
                                <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                                    isOverCapacity
                                        ? "bg-rose-400/15 text-rose-200"
                                        : "bg-emerald-400/15 text-emerald-200"
                                }`}>
                                    {isOverCapacity ? "Capacity exceeded" : "Within capacity"}
                                </span>
                            </div>
                            <div
                                role="progressbar"
                                aria-label="Container capacity"
                                aria-valuemin={0}
                                aria-valuemax={capacity}
                                aria-valuenow={Math.min(totalContainers, capacity)}
                                className="mx-3 mb-3 h-2 overflow-hidden rounded-full bg-white/10"
                            >
                                <div
                                    className={`h-full rounded-full transition-all ${
                                        isOverCapacity ? "bg-rose-400" : "bg-cyan-300"
                                    }`}
                                    style={{
                                        width: `${Math.min((totalContainers / capacity) * 100, 100)}%`,
                                    }}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section aria-labelledby="overview-heading">
                <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-800">
                            At a glance
                        </p>
                        <h2 id="overview-heading" className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                            A live view of the essentials
                        </h2>
                    </div>
                    <Link href="/dashboard" className="font-semibold text-cyan-800 hover:text-cyan-950">
                        View full dashboard <span aria-hidden="true">→</span>
                    </Link>
                </div>

                <div className="home-stagger grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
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
                        <p className={`mt-2 text-sm font-medium ${
                            isOverCapacity ? "text-rose-700" : "text-slate-500"
                        }`}>
                            {isOverCapacity
                                ? `${totalContainers - capacity} over the configured limit`
                                : `${capacity - totalContainers} spaces remaining`}
                        </p>
                    </article>

                    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                        <div className="flex items-start justify-between gap-3">
                            <div>
                                <p className="text-sm font-medium text-slate-500">Truck gate passes</p>
                                <p className="mt-2 text-3xl font-bold text-cyan-800">
                                    {truckCount ?? (truckError ? "—" : "…")}
                                </p>
                            </div>
                            <label className="grid gap-1 text-xs font-medium text-slate-500">
                                Record date
                                <input
                                    type="date"
                                    value={date}
                                    onChange={(event) => setDate(event.target.value)}
                                    className="max-w-36 rounded-lg border border-slate-300 px-2 py-1.5 text-sm text-slate-800 outline-none focus:border-cyan-600 focus:ring-2 focus:ring-cyan-100"
                                />
                            </label>
                        </div>
                        <p className={`mt-2 text-sm ${truckError ? "text-rose-700" : "text-slate-500"}`}>
                            {truckError ?? `Records for ${date}`}
                        </p>
                    </article>
                </div>
            </section>

            <section aria-labelledby="tools-heading">
                <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div className="mb-6 max-w-2xl">
                        <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-800">
                            Made for daily operations
                        </p>
                        <h2 id="tools-heading" className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                            Everything important, easier to find
                        </h2>
                        <p className="mt-3 leading-7 text-slate-600">
                            Move from a quick overview to the details your team needs with
                            focused tools for container activity and truck entry records.
                        </p>
                    </div>
                    <Link href="/products" className="font-semibold text-cyan-800 hover:text-cyan-950">
                        View Products <span aria-hidden="true">→</span>
                    </Link>
                </div>

                <div className="home-stagger grid gap-5 md:grid-cols-3">
                    <FeatureCard
                        image="/products/container-operations.svg"
                        imageAlt="Shipping containers arranged at a port"
                        title="Container operations"
                        description="Track import and export totals, adjust counts, and see when activity approaches the configured capacity."
                        href="/dashboard"
                        linkLabel="Manage containers"
                    />
                    <FeatureCard
                        image="/products/truck-gate-pass.svg"
                        imageAlt="Truck entering through a port gate"
                        title="Truck gate-pass records"
                        description="Choose a date, search driver names or pass numbers, and browse records ten at a time."
                        href="/dashboard"
                        linkLabel="Browse gate records"
                    />
                    <FeatureCard
                        image="/products/port-activity.svg"
                        imageAlt="Port crane moving a container"
                        title="A clearer port overview"
                        description="Bring day-to-day logistics information together in a simple workspace built around operational tasks."
                        href="/about"
                        linkLabel="Learn about us"
                    />
                </div>
            </section>

            <section className="home-rise flex flex-col gap-5 rounded-3xl bg-cyan-50 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-9">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900">Ready to get an overview?</h2>
                    <p className="mt-2 max-w-2xl leading-7 text-slate-600">
                        Open the dashboard to review container counts and today’s selected
                        truck gate-pass records.
                    </p>
                </div>
                <Link
                    href="/dashboard"
                    className="shrink-0 rounded-xl bg-slate-950 px-5 py-3 text-center font-semibold text-white transition hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-800"
                >
                    Go to dashboard
                </Link>
            </section>
        </div>
    );
}

type FeatureCardProps = {
    image: string;
    imageAlt: string;
    title: string;
    description: string;
    href: string;
    linkLabel: string;
};

function FeatureCard({
    image,
    imageAlt,
    title,
    description,
    href,
    linkLabel,
}: FeatureCardProps) {
    return (
        <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <Image
                src={image}
                alt={imageAlt}
                width={640}
                height={360}
                className="h-48 w-full object-cover"
            />
            <div className="p-5">
                <h3 className="text-lg font-bold text-slate-900">{title}</h3>
                <p className="mt-2 min-h-20 text-sm leading-6 text-slate-600">{description}</p>
                <Link
                    href={href}
                    className="mt-4 inline-flex font-semibold text-cyan-800 hover:text-cyan-950"
                >
                    {linkLabel} <span aria-hidden="true" className="ml-1">→</span>
                </Link>
            </div>
        </article>
    );
}
