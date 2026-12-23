"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";

const TOTAL = 12.4; // seconds

const STYLES = `
.pi-overlay {
    position: fixed;
    inset: 0;
    z-index: 9999;
    overflow: hidden;
    background: #06263f;
    /* runs even if JavaScript is slow, so the page is never left covered */
    animation: pi-fadeOut var(--total) linear forwards;
}
.pi-scene { display: block; width: 100%; height: 100%; }
.pi-water { animation: pi-drift 7s linear infinite; }
.pi-truck { animation: pi-drive var(--total) linear both; }
.pi-title {
    position: absolute;
    top: 8vh;
    left: 50%;
    width: max-content;
    max-width: calc(100% - 2rem);
    color: #f1f4f9;
    padding: 0.2em 0.45em;
    border: 2px solid rgb(255 255 255 / 0.8);
    border-radius: 0.5rem;
    background: rgb(6 38 63 / 0.72);
    box-shadow: 0 3px 3px rgb(0 0 0 / 0.65);
    font-size: 60px;
    font-weight: 800;
    line-height: 1.1;
    text-align: center;
    text-shadow: 0 3px 18px rgb(0 0 0 / 0.65);
    animation: pi-title-in 2000ms cubic-bezier(0.2, 0.7, 0.2, 1) 4000ms both;
}
.pi-subtitle {
    position: absolute;
    bottom: 10vh;
    left: 50%;
    width: max-content;
    max-width: calc(100% - 2rem);
    color: #c6c8cc;
    padding: 0.2em 0.45em;
    font-size: 18px;
    font-weight: 600;
    line-height: 1.1;
    text-align: center;
    text-shadow: 0 3px 18px rgb(0 0 0 / 0.65);
    animation: pi-title-in 2000ms cubic-bezier(0.2, 0.7, 0.2, 1) 4500ms both;
}
.pi-skip {
    position: absolute;
    right: max(1rem, env(safe-area-inset-right));
    bottom: max(1rem, env(safe-area-inset-bottom));
    padding: 0.6rem 1rem;
    border: 1px solid rgb(255 255 255 / 0.4);
    border-radius: 0.6rem;
    background: rgb(4 20 34 / 0.75);
    color: #fff;
    font-size: 0.875rem;
    cursor: pointer;
}
.pi-skip:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }
@keyframes pi-fadeOut {
    0%, 93% { opacity: 1; visibility: visible; }
    100% { opacity: 0; visibility: hidden; }
}
@keyframes pi-drift { to { transform: translate(-90px, 0); } }
@keyframes pi-drive { from { transform: translateX(-250px); } to { transform: translateX(900px); } }
@keyframes pi-title-in {
    from { opacity: 0; transform: translate(-50%, 22px) scale(.92); }
    to { opacity: 1; transform: translate(-50%, 0) scale(1); }
}
@media (prefers-reduced-motion: reduce) { .pi-overlay { display: none; } }
`;
const COLORS = ["#cf4429", "#de9221", "#43a096", "#275594", "#a146b3", "#d9dde3", "#369034"];
const ROWS = [400, 425, 450];
const CRANES = [
    { x: 260, start: 5.2 },
    { x: 500, start: 5.7 },
];
const MOVES = CRANES.flatMap((crane, c) =>
    ROWS.map((from, i) => ({
        c,
        x: crane.x,
        from,
        to: 170 + i * 25,
        t: crane.start + i * 2,
        color: COLORS[(c * 3 + i) % COLORS.length],
    })),
);

const pc = (t: number) => `${((t / TOTAL) * 100).toFixed(2)}%`;
const frames = (name: string, list: [number, string][]) =>
    `@keyframes ${name}{${list.map(([t, css]) => `${pc(t)}{${css}}`).join("")}}`;
const at = (x: number, y: number, s = 1) => `transform:translate(${x}px,${y}px) scale(${s})`;
const play = (name: string): CSSProperties => ({
    animation: `${name} ${TOTAL}s ease-in-out both`,
});

const KEYFRAMES = [
    ...MOVES.flatMap((m, i) => [
        frames(`pi-box${i}`, [
            [0, `${at(m.x, m.from)};opacity:0`],
            [m.t + 0.49, `${at(m.x, m.from)};opacity:0`],
            [m.t + 0.5, `${at(m.x, m.from)};opacity:1`],
            [m.t + 0.8, `${at(m.x, m.from, 1.18)};opacity:1`],
            [m.t + 1.5, `${at(m.x, m.to, 1.18)};opacity:1`],
            [m.t + 1.8, `${at(m.x, m.to)};opacity:1`],
            [TOTAL, `${at(m.x, m.to)};opacity:1`],
        ]),
        frames(`pi-shade${i}`, [
            [m.t + 0.5, "transform:translate(3px,3px)"],
            [m.t + 0.8, "transform:translate(18px,18px)"],
            [m.t + 1.5, "transform:translate(18px,18px)"],
            [m.t + 1.8, "transform:translate(3px,3px)"],
        ]),
        frames(`pi-deck${i}`, [
            [0, "opacity:1"],
            [m.t + 0.49, "opacity:1"],
            [m.t + 0.5, "opacity:0"],
            [TOTAL, "opacity:0"],
        ]),
    ]),
    ...CRANES.map((crane, c) => {
        const list: [number, string][] = [[0, at(crane.x, 310)]];
        let last = 310;
        MOVES.filter((m) => m.c === c).forEach((m) => {
            list.push(
                [m.t, at(crane.x, last)],
                [m.t + 0.5, at(crane.x, m.from)],
                [m.t + 0.8, at(crane.x, m.from)],
                [m.t + 1.5, at(crane.x, m.to)],
                [m.t + 1.8, at(crane.x, m.to)],
            );
            last = m.to;
        });
        list.push([TOTAL, at(crane.x, last)]);
        return frames(`pi-trolley${c}`, list);
    }),
    frames("pi-ship", [
        [0, "transform:translate(-1300px,330px) rotate(-14deg);animation-timing-function:linear"],
        [2.4, "transform:translate(-280px,120px) rotate(-8deg);animation-timing-function:ease-out"],
        [4.6, "transform:none"],
        [TOTAL, "transform:none"],
    ]),
    frames("pi-wake", [[0, "opacity:.7"], [3, "opacity:.6"], [4.6, "opacity:0"], [TOTAL, "opacity:0"]]),
    // Booms start raised (short when seen from above) and lower over the vessel.
    frames("pi-boom", [[0, "transform:scaleY(.15)"], [4.2, "transform:scaleY(.15)"], [5.2, "transform:scaleY(1)"], [TOTAL, "transform:scaleY(1)"]]),
].join("");

// Static yard stacks, leaving the two drop zones free.
const YARD = [-190, -115, -40, 35, 110, 185].flatMap((y, row) =>
    Array.from({ length: 34 }, (_, col) => ({ x: -620 + col * 60, y, row, col })).filter(
        ({ x }) => !(y > 100 && (x === 260 || x === 500)),
    ),
);

function Box({ color }: { color: string }) {
    return (
        <>
            <rect x="-27" y="-11" width="54" height="22" rx="1.5" fill={color} />
            <path d="M-18-9V9M-9-9V9M0-9V9M9-9V9M18-9V9" stroke="#000" strokeOpacity=".2" strokeWidth="2" />
            <path d="M-26-10H26" stroke="#fff" strokeOpacity=".4" />
        </>
    );
}

let hasLoaded = false; // resets only on a full page load or refresh

export default function PortIntro() {
    const pathname = usePathname();
    const [visible, setVisible] = useState(() => !hasLoaded && pathname === "/");

    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        hasLoaded = true;
    }, []);

    useEffect(() => {
        if (!visible) return;
        const close = () => setVisible(false);
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
        const timer = window.setTimeout(close, TOTAL * 1000);
        window.addEventListener("keydown", onKey);
        return () => {
            window.clearTimeout(timer);
            window.removeEventListener("keydown", onKey);
        };
    }, [visible]);

    if (!mounted || !visible || pathname !== "/") return null;

    // Rendered into <body>, so no layout wrapper can move or clip the overlay.
    return createPortal(
        <div
            className="pi-overlay"
            style={{ position: "fixed", inset: 0, zIndex: 9999, "--total": `${TOTAL}s` } as CSSProperties}
        >
            <style dangerouslySetInnerHTML={{ __html: STYLES + KEYFRAMES }} />
            <h1 className="pi-title">Port Management</h1>
            <svg className="pi-scene" viewBox="80 60 640 560" aria-hidden="true">
                <defs>
                    <linearGradient id="pi-sea" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="#12587a" />
                        <stop offset="1" stopColor="#06263f" />
                    </linearGradient>
                    <pattern id="pi-ripple" width="90" height="44" patternUnits="userSpaceOnUse">
                        <path d="M8 12q12-6 24 0M52 34q12-6 24 0" fill="none" stroke="#bfe6f2" strokeOpacity=".16" strokeWidth="2" />
                    </pattern>
                </defs>

                {/* sea */}
                <rect x="-2000" y="355" width="4800" height="2000" fill="url(#pi-sea)" />
                <rect className="pi-water" x="-2000" y="355" width="4800" height="2000" fill="url(#pi-ripple)" />

                {/* terminal: paving, yard stacks, road, crane rails, quay edge */}
                <rect x="-2000" y="-2000" width="4800" height="2355" fill="#77808a" />
                {YARD.map(({ x, y, row, col }) => (
                    <g key={`${x}:${y}`}>
                        {[0, 25, 50].map((dy, k) => (
                            <g key={dy} transform={`translate(${x} ${y + dy})`}>
                                <rect x="-24" y="-8" width="54" height="22" fill="#000" opacity=".22" />
                                <Box color={COLORS[(row * 3 + col * 5 + k) % COLORS.length]} />
                            </g>
                        ))}
                    </g>
                ))}
                <rect x="-2000" y="255" width="4800" height="36" fill="#3f4650" />
                <path d="M-2000 273H2800" stroke="#e8e4d0" strokeWidth="2" strokeDasharray="16 14" />
                <path d="M-2000 305H2800M-2000 340H2800" stroke="#2b3038" strokeWidth="4" />
                <rect x="-2000" y="350" width="4800" height="8" fill="#e3b23c" />
                {Array.from({ length: 20 }, (_, i) => (
                    <circle key={i} cx={-160 + i * 60} cy="360" r="5" fill="#1c2027" />
                ))}
                <g className="pi-truck">
                    <rect y="260" width="62" height="14" fill="#2a9d8f" />
                    <rect x="66" y="259" width="15" height="16" rx="3" fill="#f4f6f8" />
                </g>

                {/* vessel */}
                <g style={{ ...play("pi-ship"), transformOrigin: "400px 425px" }}>
                    <g style={play("pi-wake")} stroke="#d9f3fa" strokeLinecap="round" fill="none">
                        <path d="M108 395q-90-15-230-55M108 455q-90 15-230 55" strokeWidth="5" />
                        <path d="M105 425H-80" strokeWidth="18" strokeOpacity=".5" />
                    </g>
                    <path d="M118 378H610Q670 390 705 425Q670 460 610 472H118Q105 470 105 455V395Q105 380 118 378Z" transform="translate(14 18)" fill="#000" opacity=".3" />
                    <path d="M118 368H610Q670 385 705 425Q670 465 610 482H118Q105 480 105 465V385Q105 370 118 368Z" fill="#1d2a3d" stroke="#a63d32" strokeWidth="4" />
                    {[200, 260, 320, 380, 440, 500, 560].flatMap((x, col) =>
                        ROWS.map((y, row) => {
                            const move = MOVES.findIndex((m) => m.x === x && m.from === y);
                            return (
                                <g key={`${x}:${y}`} transform={`translate(${x} ${y})`}>
                                    <g style={move < 0 ? undefined : play(`pi-deck${move}`)}>
                                        <Box color={move < 0 ? COLORS[(col * 2 + row * 3) % COLORS.length] : MOVES[move].color} />
                                    </g>
                                </g>
                            );
                        }),
                    )}
                    <rect x="122" y="380" width="34" height="90" rx="4" fill="#eef1f4" />
                    <rect x="146" y="372" width="8" height="106" fill="#cfd6dd" />
                    <circle cx="134" cy="425" r="9" fill="#c8553d" />
                    <path d="M625 405L680 425L625 445" fill="none" stroke="#8b98a8" strokeWidth="3" />
                </g>

                {/* ship-to-shore cranes */}
                {CRANES.map((crane) => (
                    <g key={crane.x} transform={`translate(${crane.x} 0)`}>
                        <path d="M-36 150V360M36 150V360" transform="translate(30 26)" stroke="#000" strokeOpacity=".2" strokeWidth="9" />
                        <path d="M-36 150V350M36 150V350" stroke="#d96c2c" strokeWidth="8" />
                        <path d="M-44 305H44M-44 340H44M-36 152H36" stroke="#f08a3e" strokeWidth="10" />
                        <g style={{ ...play("pi-boom"), transformOrigin: "0px 345px" }}>
                            <path d="M-36 345V500H36V345" transform="translate(30 26)" fill="none" stroke="#000" strokeOpacity=".2" strokeWidth="8" />
                            <path d="M-36 345V500H36V345M-36 385L36 420L-36 455L36 490" fill="none" stroke="#f08a3e" strokeWidth="5" />
                        </g>
                        <rect x="-26" y="292" width="52" height="30" rx="3" fill="#f4f6f8" />
                    </g>
                ))}

                {MOVES.map((m, i) => (
                    <g key={i} style={play(`pi-box${i}`)}>
                        <rect x="-27" y="-11" width="54" height="22" fill="#000" opacity=".3" style={play(`pi-shade${i}`)} />
                        <Box color={m.color} />
                    </g>
                ))}

                {CRANES.map((crane, c) => (
                    <g key={crane.x} style={play(`pi-trolley${c}`)}>
                        <path d="M-38 0H38" stroke="#e9edf1" strokeWidth="5" />
                        <rect x="-30" y="-14" width="60" height="28" fill="none" stroke="#ffd166" strokeWidth="3" />
                    </g>
                ))}
            </svg>
            <p className="pi-subtitle">Efficiently manage your port operations and logistics. <br />
                with our comprehensive suite of tools.
            </p>

            <button type="button" className="pi-skip" onClick={() => setVisible(false)}>
                Skip intro
            </button>
            
        </div>,
        document.body,
    );
}
