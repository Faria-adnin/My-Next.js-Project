import Link from "next/link";

export const metadata = {
    title: "About Port Management",
    description:
        "Learn how PortManagement helps organize container operations and truck gate-pass records.",
};

export default function About() {
    return (
        <div className="space-y-16 pb-10">
            <section className="relative isolate overflow-hidden rounded-3xl bg-slate-950 px-6 py-16 text-white shadow-xl sm:px-12 sm:py-20">
                <div aria-hidden="true" className="absolute -right-20 -top-24 -z-10 h-80 w-80 rounded-full bg-cyan-400/20 blur-3xl" />
                <div aria-hidden="true" className="absolute -bottom-36 left-1/3 -z-10 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl" />
                <div className="mx-auto max-w-3xl">
                    <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-300/10 px-4 py-2 text-sm font-medium text-cyan-200">
                        Built for clearer port operations
                    </span>
                    <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-6xl">
                        Moving port work forward, <span className="text-cyan-300">one clear view at a time.</span>
                    </h1>
                    <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                        PortManagement brings essential operational information together—from
                        import and export container totals to truck gate-pass records—so teams
                        can spend less time searching and more time coordinating.
                    </p>
                    <div className="mt-9 flex flex-wrap gap-4">
                        <Link
                            href="/dashboard"
                            className="rounded-lg bg-cyan-400 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                        >
                            Explore the dashboard
                        </Link>
                        <Link
                            href="/products"
                            className="rounded-lg border border-white/20 px-5 py-3 font-semibold text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                        >
                            Discover our tools
                        </Link>
                    </div>
                </div>
            </section>

            <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
                <div>
                    <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-700">Who we are</p>
                    <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                        A practical workspace for everyday logistics.
                    </h2>
                    <p className="mt-5 leading-7 text-slate-600">
                        PortManagement is an operations-focused platform designed to make
                        common port workflows easier to follow. It gives teams a shared place
                        to review container activity and look up truck entry details, helping
                        keep important information organized and accessible.
                    </p>
                    <p className="mt-4 leading-7 text-slate-600">
                        Our focus is clarity: useful information, straightforward tools, and
                        views that help people understand what is happening without adding
                        unnecessary complexity to the work.
                    </p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                    <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-100 text-2xl" aria-hidden="true">▤</span>
                        <h3 className="mt-5 text-lg font-semibold text-slate-900">Container visibility</h3>
                        <p className="mt-2 text-sm leading-6 text-slate-600">
                            Keep import, export, and combined container totals easy to see.
                        </p>
                    </article>
                    <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:translate-y-8">
                        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-2xl" aria-hidden="true">↗</span>
                        <h3 className="mt-5 text-lg font-semibold text-slate-900">Gate-pass records</h3>
                        <p className="mt-2 text-sm leading-6 text-slate-600">
                            Find driver and gate-pass details in a clear, dated list.
                        </p>
                    </article>
                    <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-2xl" aria-hidden="true">◎</span>
                        <h3 className="mt-5 text-lg font-semibold text-slate-900">Operational focus</h3>
                        <p className="mt-2 text-sm leading-6 text-slate-600">
                            Bring useful day-to-day information into one simple workspace.
                        </p>
                    </article>
                    <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:translate-y-8">
                        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-2xl" aria-hidden="true">✓</span>
                        <h3 className="mt-5 text-lg font-semibold text-slate-900">Clear thresholds</h3>
                        <p className="mt-2 text-sm leading-6 text-slate-600">
                            Spot when container totals exceed the configured limit.
                        </p>
                    </article>
                </div>
            </section>

            <section className="rounded-3xl border border-slate-200 bg-white px-6 py-10 shadow-sm sm:px-10">
                <div className="grid gap-10 md:grid-cols-2">
                    <div>
                        <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-700">Our mission</p>
                        <h2 className="mt-3 text-2xl font-bold text-slate-900">Make operational information easier to use.</h2>
                        <p className="mt-4 leading-7 text-slate-600">
                            We aim to help port teams coordinate with confidence by presenting
                            the details they rely on in a more approachable, organized way.
                        </p>
                    </div>
                    <div className="md:border-l md:border-slate-200 md:pl-10">
                        <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-700">Our approach</p>
                        <h2 className="mt-3 text-2xl font-bold text-slate-900">Useful tools, thoughtfully presented.</h2>
                        <p className="mt-4 leading-7 text-slate-600">
                            From quick container adjustments to date-based gate-pass records,
                            each view is centered on a practical task and designed to keep
                            the next step clear.
                        </p>
                    </div>
                </div>
            </section>

            <section className="rounded-3xl bg-cyan-50 px-6 py-10 text-center sm:px-10">
                <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">See PortManagement in action</h2>
                <p className="mx-auto mt-3 max-w-2xl leading-7 text-slate-600">
                    Explore the dashboard to see container totals, or browse the tools
                    available for port operations.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <Link href="/dashboard" className="rounded-lg bg-slate-900 px-5 py-3 font-semibold text-white transition hover:bg-slate-700">
                        Open dashboard
                    </Link>
                    <Link href="/products" className="rounded-lg border border-slate-300 bg-white px-5 py-3 font-semibold text-slate-800 transition hover:bg-slate-50">
                        View products
                    </Link>
                </div>
            </section>
        </div>
    );
}