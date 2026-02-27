"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* ─── SVG Animations ─────────────────────────────────────────────── */

function RotatingGeometric() {
    const groupRef = useRef<SVGGElement>(null);

    useEffect(() => {
        if (!groupRef.current) return;
        const ctx = gsap.context(() => {
            gsap.to(groupRef.current, {
                rotation: 360,
                duration: 40,
                ease: "none",
                repeat: -1,
                transformOrigin: "center center",
            });
        });
        return () => ctx.revert();
    }, []);

    const radii = [60, 90, 120, 150, 180];
    const spokes = 24;

    return (
        <svg viewBox="0 0 400 400" className="absolute inset-0 w-full h-full opacity-[0.07] pointer-events-none" aria-hidden="true">
            <g ref={groupRef}>
                {radii.map((r) => (
                    <circle key={r} cx="200" cy="200" r={r} stroke="#C0805A" strokeWidth="0.5" fill="none" />
                ))}
                {Array.from({ length: spokes }).map((_, i) => {
                    const angle = (i * (360 / spokes) * Math.PI) / 180;
                    return (
                        <line
                            key={i}
                            x1={200 + 50 * Math.cos(angle)}
                            y1={200 + 50 * Math.sin(angle)}
                            x2={200 + 190 * Math.cos(angle)}
                            y2={200 + 190 * Math.sin(angle)}
                            stroke="#C0805A"
                            strokeWidth="0.3"
                        />
                    );
                })}
            </g>
        </svg>
    );
}

function ScanningLaser() {
    const lineRef = useRef<SVGLineElement>(null);
    const dotsRef = useRef<SVGCircleElement[]>([]);

    useEffect(() => {
        if (!lineRef.current) return;
        const ctx = gsap.context(() => {
            gsap.fromTo(
                lineRef.current,
                { attr: { y1: 20, y2: 20 } },
                { attr: { y1: 380, y2: 380 }, duration: 3, ease: "power1.inOut", repeat: -1, yoyo: true }
            );

            dotsRef.current.forEach((dot, i) => {
                gsap.to(dot, {
                    opacity: 0.6,
                    duration: 0.4,
                    repeat: -1,
                    yoyo: true,
                    delay: (i % 10) * 0.12,
                    ease: "sine.inOut",
                });
            });
        });
        return () => ctx.revert();
    }, []);

    const cols = 10;
    const rows = 8;

    return (
        <svg viewBox="0 0 400 400" className="absolute inset-0 w-full h-full opacity-[0.10] pointer-events-none" aria-hidden="true">
            <defs>
                <filter id="laser-glow">
                    <feGaussianBlur stdDeviation="4" result="blur" />
                    <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
            </defs>
            {Array.from({ length: rows }).map((_, row) =>
                Array.from({ length: cols }).map((_, col) => (
                    <circle
                        key={`${row}-${col}`}
                        ref={(el) => { if (el) dotsRef.current[row * cols + col] = el; }}
                        cx={40 + col * 36}
                        cy={30 + row * 46}
                        r="2"
                        fill="#C0805A"
                        opacity="0.15"
                    />
                ))
            )}
            <line
                ref={lineRef}
                x1="0"
                y1="20"
                x2="400"
                y2="20"
                stroke="#C0805A"
                strokeWidth="1.5"
                filter="url(#laser-glow)"
            />
        </svg>
    );
}

function PulsingWaveform() {
    const pathRef = useRef<SVGPathElement>(null);

    useEffect(() => {
        if (!pathRef.current) return;
        const path = pathRef.current;
        const length = path.getTotalLength();

        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });

        const ctx = gsap.context(() => {
            gsap.to(path, {
                strokeDashoffset: 0,
                duration: 2.5,
                ease: "power1.inOut",
                repeat: -1,
            });
        });
        return () => ctx.revert();
    }, []);

    return (
        <svg viewBox="0 0 800 200" preserveAspectRatio="xMidYMid meet" className="absolute inset-0 w-full h-full opacity-[0.12] pointer-events-none" aria-hidden="true">
            <path
                ref={pathRef}
                d="M0,100 L80,100 L95,70 L110,130 L125,40 L140,160 L155,100 L240,100 L255,70 L270,130 L285,40 L300,160 L315,100 L400,100 L415,70 L430,130 L445,40 L460,160 L475,100 L560,100 L575,70 L590,130 L605,40 L620,160 L635,100 L720,100 L735,70 L750,130 L765,40 L780,160 L800,100"
                stroke="#C0805A"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

/* ─── Card Data ──────────────────────────────────────────────────── */

const cards = [
    {
        step: "01",
        title: "TIMBER STRUCTURES",
        description: "Heavy-duty outdoor and indoor timber architecture, engineered for decades of performance.",
        Animation: RotatingGeometric,
    },
    {
        step: "02",
        title: "PRECISION BUILDING",
        description: "End-to-end construction with uncompromising quality at every joint and junction.",
        Animation: ScanningLaser,
    },
    {
        step: "03",
        title: "WALKWAYS & DECKING",
        description: "Engineered pathways designed to complement natural landscapes and endure the elements.",
        Animation: PulsingWaveform,
    },
];

/* ─── Main Component ─────────────────────────────────────────────── */

export default function Projects() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const cardRefs = useRef<HTMLDivElement[]>([]);

    useEffect(() => {
        if (!sectionRef.current) return;

        const ctx = gsap.context(() => {
            cards.forEach((_, i) => {
                const card = cardRefs.current[i];
                if (!card) return;

                if (i === 0) {
                    // First card starts visible — no entry animation
                    gsap.set(card, { yPercent: 0 });
                } else {
                    // Cards 2 & 3 scroll up from below
                    gsap.fromTo(
                        card,
                        { yPercent: 100 },
                        {
                            yPercent: 0,
                            ease: "none",
                            scrollTrigger: {
                                trigger: sectionRef.current,
                                start: () => `top+=${(i - 1) * window.innerHeight}px top`,
                                end: () => `top+=${i * window.innerHeight}px top`,
                                scrub: 1,
                                invalidateOnRefresh: true,
                            },
                        }
                    );

                    // Previous card recedes: scale, blur, fade
                    const prev = cardRefs.current[i - 1];
                    if (prev) {
                        gsap.to(prev, {
                            scale: 0.9,
                            opacity: 0.5,
                            filter: "blur(20px)",
                            ease: "none",
                            scrollTrigger: {
                                trigger: sectionRef.current,
                                start: () => `top+=${(i - 1) * window.innerHeight}px top`,
                                end: () => `top+=${i * window.innerHeight}px top`,
                                scrub: 1,
                                invalidateOnRefresh: true,
                            },
                        });
                    }
                }
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section id="projects" ref={sectionRef} className="relative bg-brand-bg" style={{ height: `${cards.length * 100}vh` }}>
            {/* Sticky viewport */}
            <div className="sticky top-0 h-screen w-full overflow-hidden">
                {/* Section header */}
                <div className="absolute top-0 left-0 w-full pt-8 px-6 md:px-12 z-40">
                    <p className="text-brand-accent tracking-[0.2em] text-xs font-bold uppercase mb-2">Our Expertise</p>
                    <h2 className="heading-font text-4xl md:text-5xl text-white">THE SHOWCASE</h2>
                </div>

                {/* Card stack */}
                {cards.map((card, i) => (
                    <div
                        key={card.step}
                        ref={(el) => { if (el) cardRefs.current[i] = el; }}
                        className="absolute inset-0 w-full h-full bg-brand-bg will-change-transform"
                        style={{ zIndex: 10 + i * 10, ...(i > 0 ? { transform: "translateY(100%)" } : {}) }}
                    >
                        {/* Ambient SVG animation */}
                        <card.Animation />

                        {/* Card content */}
                        <div className="relative z-10 flex flex-col items-center justify-center h-full px-6 md:px-12">
                            <span className="font-mono text-brand-accent text-sm md:text-base tracking-[0.3em] mb-4">
                                {card.step}
                            </span>
                            <h3 className="heading-font text-4xl md:text-6xl lg:text-7xl text-white text-center mb-6">
                                {card.title}
                            </h3>
                            <p className="text-brand-slate text-base md:text-lg max-w-xl text-center leading-relaxed font-light">
                                {card.description}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
