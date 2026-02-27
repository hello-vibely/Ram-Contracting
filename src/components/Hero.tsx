"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";

export default function Hero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const kickRef = useRef<HTMLParagraphElement>(null);
    const headRef = useRef<HTMLHeadingElement>(null);
    const subRef = useRef<HTMLParagraphElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from([kickRef.current, headRef.current, subRef.current], {
                y: 40,
                opacity: 0,
                duration: 1.4,
                stagger: 0.15,
                ease: "power4.out",
                delay: 0.2,
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <section id="home" className="relative w-full h-[100dvh] flex items-end pb-24 lg:pb-32 px-6" ref={containerRef}>
            {/* Background Logo */}
            <div className="absolute inset-0 z-0 flex items-center justify-end overflow-hidden">
                <Image
                    src="/images/herologo.png"
                    alt=""
                    width={1200}
                    height={1200}
                    className="w-full md:w-3/4 max-h-[120vh] object-contain object-right opacity-30"
                    priority
                />
            </div>

            {/* Overlay gradients */}
            <div className="absolute inset-0 z-10 bg-linear-to-r from-brand-bg via-brand-bg/80 to-transparent pointer-events-none" />
            <div className="absolute inset-0 z-10 bg-linear-to-t from-brand-bg via-transparent to-transparent pointer-events-none" />

            {/* Content */}
            <div className="max-w-7xl mx-auto w-full relative z-20">
                <p ref={kickRef} className="text-brand-accent tracking-[0.3em] text-xs font-bold uppercase mb-4">
                    Auckland, New Zealand
                </p>
                <h1 ref={headRef} className="heading-font text-6xl md:text-8xl lg:text-9xl text-white font-black leading-[0.85] mb-6">
                    STRENGTH <br /> IN STRUCTURE.
                </h1>
                <p ref={subRef} className="text-brand-slate text-lg md:text-xl max-w-2xl font-light">
                    Premium Timber Structures, Building & Walkways. <br className="hidden md:block" /> Engineered to endure, designed to impress.
                </p>
            </div>
        </section>
    );
}
