"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { categories, documents, type PortDocument } from "./documents";

const CSS = `
@media (scripting: enabled) and (prefers-reduced-motion: no-preference) {
    .dl-reveal:not([data-in]) { opacity: 0; }
    .dl-reveal[data-in] { animation: dl-rise .7s var(--d, 0ms) cubic-bezier(.2,.7,.2,1) backwards; }
}
@keyframes dl-rise { from { opacity: 0; transform: translateY(28px); } }
@keyframes dl-float { 50% { translate: 0 -12px; } }
@keyframes dl-fly { from { opacity: 0; transform: translate(60px, 40px) rotateY(-60deg); } }
@keyframes dl-glow { 50% { opacity: .25; } }
.dl-sheet { animation: dl-fly 1.1s var(--d) backwards, dl-float 6s var(--d) ease-in-out infinite; }
.dl-dot { animation: dl-glow 4s ease-in-out infinite; }
.dl-card { transition: translate .3s, transform .3s, box-shadow .3s; }
.dl-cover { transition: transform .4s; }
.dl-extra { transition: opacity .3s; }
@media (hover: hover) {
    .dl-card:hover { translate: 0 -6px; transform: perspective(900px) rotateX(2deg); box-shadow: 0 22px 40px -18px rgb(8 145 178 / .5); }
    .dl-card:hover .dl-cover { transform: rotateY(-12deg) rotateX(4deg) scale(1.04); }
    .dl-card .dl-extra { opacity: 0; }
    .dl-card:hover .dl-extra, .dl-card:focus-within .dl-extra { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .dl-sheet, .dl-dot { animation: none; } .dl-card, .dl-cover { transition: none; transform: none !important; translate: none !important; } }
`;

const button = "rounded-lg px-4 py-2 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-600";

export default function DocumentLibrary() {
    const [category, setCategory] = useState(categories[0].name);
    const [query, setQuery] = useState("");
    const [sort, setSort] = useState("name");
    const [open, setOpen] = useState<PortDocument | null>(null);
    const [available, setAvailable] = useState<boolean | null>(null);
    const dialog = useRef<HTMLDialogElement>(null);

    const words = query.trim().toLowerCase();
    const shown = documents
        .filter((d) => category === categories[0].name || d.category === category)
        .filter((d) => [d.title, d.description, ...d.keywords].join(" ").toLowerCase().includes(words))
        .sort((a, b) =>
            sort === "updated" ? (b.updated ?? "").localeCompare(a.updated ?? "") : a.title.localeCompare(b.title),
        );
    const hasDates = documents.some((d) => d.updated);

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.filter((e) => e.isIntersecting).forEach((e, i) => {
                const el = e.target as HTMLElement;
                el.style.setProperty("--d", `${i * 100}ms`);
                el.dataset.in = "";
                observer.unobserve(el);
            });
        });
        document.querySelectorAll(".dl-reveal:not([data-in])").forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, [category, query, sort]);

    async function view(doc: PortDocument) {
        setOpen(doc);
        setAvailable(doc.file ? null : false);
        dialog.current?.showModal();
        if (!doc.file) return;
        try {
            const response = await fetch(doc.file, { method: "HEAD" });
            setAvailable(response.ok);
        } catch {
            setAvailable(false);
        }
    }

    return (
        <div className="space-y-12 overflow-x-clip pb-8">
            <style dangerouslySetInnerHTML={{ __html: CSS }} />

            <section className="relative isolate grid gap-8 overflow-hidden rounded-3xl bg-slate-950 px-6 py-12 text-white sm:px-10 lg:grid-cols-2 lg:items-center">
                <svg aria-hidden="true" viewBox="0 0 800 200" preserveAspectRatio="xMidYMax slice" className="absolute inset-x-0 bottom-0 -z-10 h-40 w-full text-cyan-300 opacity-15" fill="currentColor" stroke="currentColor">
                    <path d="M0 180H800V200H0ZM40 150H100V180H40ZM104 150H164V180H104ZM72 118H132V148H72Z" />
                    <path fill="none" strokeWidth="5" d="M620 180V60M680 180V60M560 70H740M620 60L650 30L720 70M0 100Q200 40 400 100T800 80" />
                </svg>
                {[12, 34, 57, 78, 92].map((left, i) => (
                    <span key={left} aria-hidden="true" className="dl-dot absolute h-1.5 w-1.5 rounded-full bg-cyan-200" style={{ left: `${left}%`, top: `${15 + i * 13}%`, animationDelay: `${i * 0.7}s` }} />
                ))}
                <div className="dl-reveal">
                    <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Your Gateway to Port Documentation</h1>
                    <p className="mt-4 leading-7 text-slate-300">Explore official manuals, policies, product catalogues, and essential resources for seamless port operations.</p>
                    <button type="button" className={`${button} mt-6 bg-cyan-300 text-slate-950 hover:bg-cyan-200`} onClick={() => document.getElementById("documents")?.scrollIntoView({ behavior: "smooth" })}>
                        Explore Documents
                    </button>
                </div>
                <div aria-hidden="true" className="flex h-56 items-center justify-center [perspective:900px]">
                    {["MANUAL", "CATALOGUE", "GUIDELINES"].map((label, i) => (
                        <div key={label} className="dl-sheet -mx-2 h-44 w-32 rounded-lg bg-gradient-to-br from-white to-cyan-100 p-3 text-slate-800 shadow-2xl" style={{ "--d": `${i * 0.25}s`, rotate: `${(i - 1) * 8}deg` } as React.CSSProperties}>
                            <span className="rounded bg-rose-600 px-1.5 py-0.5 text-[10px] font-bold text-white">PDF</span>
                            <p className="mt-8 text-xs font-bold">{label}</p>
                            <div className="mt-3 space-y-2">{[1, 2, 3].map((n) => <div key={n} className="h-1.5 rounded bg-slate-300" />)}</div>
                        </div>
                    ))}
                </div>
            </section>

            <section id="documents" className="scroll-mt-6 space-y-6">
                <h2 className="dl-reveal text-3xl font-bold text-slate-900">Document Library</h2>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                    {categories.map((c) => (
                        <button key={c.name} type="button" aria-pressed={category === c.name} onClick={() => setCategory(c.name)}
                            className={`dl-reveal group rounded-xl border p-3 text-sm font-semibold transition ${category === c.name ? "border-cyan-600 bg-cyan-50 text-cyan-900" : "border-slate-200 bg-white text-slate-700 hover:border-cyan-300"}`}>
                            <span aria-hidden="true" className="mb-1 block text-2xl transition-transform group-hover:-translate-y-1">{c.icon}</span>
                            {c.name}
                        </button>
                    ))}
                </div>
                <div className="flex flex-col gap-3 sm:flex-row">
                    <input type="search" aria-label="Search documents" placeholder="Search by title or keyword" value={query} onChange={(e) => setQuery(e.target.value)} className="flex-1 rounded-lg border border-slate-300 bg-white px-4 py-2 text-slate-900" />
                    <select aria-label="Sort documents" value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900">
                        <option value="name">Sort by name</option>
                        {hasDates && <option value="updated">Recently updated</option>}
                    </select>
                </div>

                {shown.length === 0 && (
                    <p className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-600">⚓ No documents match. Try another word or category.</p>
                )}
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {shown.map((d) => (
                        <article key={d.id} className="dl-reveal">
                            <div className="dl-card flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                                <div className="rounded-xl bg-slate-100 py-5 [perspective:700px]">
                                    <div className="dl-cover relative mx-auto h-40 w-28 overflow-hidden rounded-md bg-gradient-to-br from-slate-900 to-cyan-800 p-3 text-white shadow-xl">
                                        {d.cover ? <Image src={d.cover} alt="" fill sizes="112px" className="object-cover" /> : <p className="mt-8 text-xs font-bold">{d.title}</p>}
                                        <span className="absolute bottom-2 left-2 rounded bg-rose-600 px-1.5 text-[10px] font-bold">PDF</span>
                                    </div>
                                </div>
                                <p className="mt-4 text-xs font-bold uppercase tracking-wide text-cyan-800">{d.category}</p>
                                <h3 className="mt-1 text-lg font-bold text-slate-900">{d.title}</h3>
                                {!d.file && <p className="mt-1 text-xs font-semibold text-amber-800">Sample: not an official document</p>}
                                <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{d.description}</p>
                                <p className="mt-2 text-xs text-slate-500">PDF{d.size && ` · ${d.size}`}{d.updated && ` · Updated ${d.updated}`}</p>
                                <p className="dl-extra mt-1 text-xs text-slate-500">Topics: {d.keywords.join(", ")}</p>
                                <div className="mt-4 flex flex-wrap gap-2">
                                    <button type="button" onClick={() => view(d)} className={`${button} bg-slate-950 text-white hover:bg-slate-700`}>View Document</button>
                                    {d.file ? (
                                        <a href={d.file} download className={`${button} border border-slate-300 text-slate-800 hover:bg-slate-100`}>Download PDF</a>
                                    ) : (
                                        <button type="button" disabled className={`${button} border border-slate-200 text-slate-400`}>Download PDF</button>
                                    )}
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            <section className="dl-reveal rounded-3xl bg-cyan-50 p-8 text-center">
                <h2 className="text-2xl font-bold text-slate-900">Everything You Need, All in One Place</h2>
                <p className="mt-2 text-slate-600">Access the resources and documentation that help you navigate our digital port ecosystem.</p>
            </section>

            <dialog ref={dialog} onClose={() => setOpen(null)} aria-label={open?.title ?? "Document viewer"} className="m-auto h-[90dvh] w-[min(64rem,95vw)] rounded-2xl p-0 backdrop:bg-slate-950/70">
                {open && (
                    <div className="flex h-full flex-col">
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 p-3">
                            <h2 className="font-bold text-slate-900">{open.title}</h2>
                            <div className="flex gap-2">
                                {available && <a href={open.file} target="_blank" rel="noreferrer" className={`${button} border border-slate-300 text-slate-800`}>Open in new tab</a>}
                                {available && <a href={open.file} download className={`${button} border border-slate-300 text-slate-800`}>Download</a>}
                                <button type="button" onClick={() => dialog.current?.close()} className={`${button} bg-slate-950 text-white`}>Close</button>
                            </div>
                        </div>
                        {available ? (
                            <iframe src={open.file} title={open.title} className="w-full flex-1" />
                        ) : (
                            <p className="m-auto p-8 text-center text-slate-600">{available === null ? "Loading document…" : "This document is not available yet. Please check back later."}</p>
                        )}
                    </div>
                )}
            </dialog>
        </div>
    );
}
