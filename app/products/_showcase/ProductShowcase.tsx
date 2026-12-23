"use client";

import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";

const CSS = `
.ps { position: relative; isolation: isolate; padding-bottom: 7rem; }

/* entrance: hidden only when scripts run and motion is welcome */
@media (scripting: enabled) and (prefers-reduced-motion: no-preference) {
    .ps header > *:not([data-in]), .ps nav > a:not([data-in]) { opacity: 0; }
    .ps [data-in] { animation: ps-rise .7s cubic-bezier(.2,.7,.2,1) var(--delay) backwards; }
}
@keyframes ps-rise { from { opacity: 0; transform: translateY(28px); } }

/* cards */
.ps nav > a { position: relative; transition: translate .35s, transform .15s ease-out, box-shadow .35s, border-color .35s; }
.ps nav > a img { transform-origin: center bottom; transition: scale .7s ease; }
.ps nav > a span { background: linear-gradient(currentColor, currentColor) left bottom / 0 1px no-repeat; transition: background-size .35s, translate .35s; }
.ps nav > a:focus-visible { border-color: #22d3ee; box-shadow: 0 16px 36px -14px rgb(8 145 178 / .45); }
.ps nav > a:focus-visible span { background-size: 100% 1px; }
@media (hover: hover) {
    .ps nav > a:hover { translate: 0 -6px; border-color: #67e8f9; box-shadow: 0 0 0 1px #a5f3fc, 0 20px 40px -16px rgb(8 145 178 / .45); }
    .ps nav > a:hover span { background-size: 100% 1px; translate: 4px 0; }
}
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
    .ps nav > a:hover { transform: perspective(900px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)); }
    .ps nav > a:hover img { scale: 1.06; }
}
.ps nav > a:active { scale: .99; }

/* background scenery */
.ps-bg { position: absolute; inset: 0; z-index: -1; overflow: hidden; pointer-events: none; color: #0e7490; }
.ps-crane { position: absolute; top: 0; right: 0; width: 17rem; opacity: .2; }
.ps-link { stroke-dasharray: 5 7; animation: ps-flow 2.4s linear infinite; }
.ps-node { animation: ps-pulse 3s ease-in-out infinite; }
.ps-ship { position: absolute; bottom: 1.4rem; left: 0; width: 100%; animation: ps-sail 45s linear infinite; animation-delay: -12s; }
.ps-ship svg { width: 9rem; opacity: .4; }
.ps-wave { position: absolute; bottom: 0; left: 0; width: calc(100% + 240px); height: 2.5rem; animation: ps-wave 9s linear infinite; }
.ps-wave + .ps-wave { animation-duration: 15s; animation-direction: reverse; }
@keyframes ps-flow { to { stroke-dashoffset: -24; } }
@keyframes ps-pulse { 50% { opacity: .3; } }
@keyframes ps-sail { from { transform: translateX(-9rem); } to { transform: translateX(100%); } }
@keyframes ps-wave { to { transform: translateX(-240px); } }
@media (max-width: 639px) { .ps-crane { display: none; } }
@media (prefers-reduced-motion: reduce) {
    .ps nav > a, .ps nav > a * { transition: none; }
    .ps-bg * { animation: none !important; }
    .ps-ship { translate: 40% 0; }
}
`;

const WAVE = `M0 20 ${"q60 -14 120 0 t120 0 ".repeat(14)}V40H0Z`;

export default function ProductShowcase({ children }: { children: ReactNode }) {
    const root = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const items = root.current?.querySelectorAll<HTMLElement>("header > *, nav > a");
        if (!items) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries
                    .filter((entry) => entry.isIntersecting)
                    .forEach((entry, order) => {
                        const element = entry.target as HTMLElement;
                        element.style.setProperty("--delay", `${order * 130}ms`);
                        element.dataset.in = "";
                        observer.unobserve(element); // play once only
                    });
            },
            { threshold: 0.1 },
        );

        items.forEach((item) => observer.observe(item));
        return () => observer.disconnect();
    }, []);

    function tilt(event: PointerEvent<HTMLDivElement>) {
        if (event.pointerType !== "mouse") return;
        const card = (event.target as Element).closest<HTMLElement>("nav > a");
        if (!card) return;
        const box = card.getBoundingClientRect();
        const x = (event.clientX - box.left) / box.width - 0.5;
        const y = (event.clientY - box.top) / box.height - 0.5;
        card.style.setProperty("--rx", `${(-y * 4).toFixed(2)}deg`);
        card.style.setProperty("--ry", `${(x * 4).toFixed(2)}deg`);
    }

    return (
        <div ref={root} className="ps" onPointerMove={tilt}>
            <style dangerouslySetInnerHTML={{ __html: CSS }} />

            <div className="ps-bg" aria-hidden="true">
                {/* crane with connected port operations */}
                <svg className="ps-crane" viewBox="0 0 270 100" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M190 95V15M230 95V15M190 55L230 15M190 15L230 55M130 25H260M145 25L210 4L255 25M150 25V50" />
                    <rect x="138" y="50" width="24" height="11" fill="currentColor" />
                    <path className="ps-link" d="M10 75L55 40L100 68L150 56" />
                    {[[10, 75], [55, 40], [100, 68]].map(([x, y]) => (
                        <circle key={x} className="ps-node" cx={x} cy={y} r="4" fill="currentColor" />
                    ))}
                </svg>

                <div className="ps-ship">
                    <svg viewBox="0 0 150 50" fill="currentColor">
                        <path d="M5 32H145L130 48H18Z" />
                        <path d="M12 8H30V30H12ZM36 20H58V30H36ZM61 20H83V30H61ZM86 20H108V30H86ZM48 8H70V18H48ZM73 8H95V18H73Z" />
                    </svg>
                </div>

                {[0.12, 0.18].map((opacity) => (
                    <svg key={opacity} className="ps-wave" viewBox="0 0 3360 40" preserveAspectRatio="xMinYMid slice">
                        <path d={WAVE} fill="currentColor" opacity={opacity} />
                    </svg>
                ))}
            </div>

            {children}
        </div>
    );
}
