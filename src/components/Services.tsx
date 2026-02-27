"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HandMetal, Pickaxe, Spline } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const services = [
    {
        title: "Timber Structures",
        desc: "Heavy-duty outdoor and indoor timber architecture built for longevity.",
        icon: <HandMetal size={32} strokeWidth={1.5} />,
    },
    {
        title: "Building",
        desc: "End-to-end premium construction and architectural builds.",
        icon: <Pickaxe size={32} strokeWidth={1.5} />,
    },
    {
        title: "Walkways",
        desc: "Engineered pathways and decking designed to complement natural landscapes.",
        icon: <Spline size={32} strokeWidth={1.5} />,
    }
];

export default function Services() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const cardsRef = useRef<HTMLDivElement[]>([]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(cardsRef.current, {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 75%",
                },
                y: 50,
                opacity: 0,
                stagger: 0.15,
                duration: 1,
                ease: "power3.out",
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section id="services" className="relative py-32 px-6 bg-brand-bg" ref={sectionRef}>
            <div className="max-w-7xl mx-auto">
                <div className="mb-16">
                    <p className="text-brand-accent tracking-[0.2em] text-xs font-bold uppercase mb-4">Our Expertise</p>
                    <h2 className="heading-font text-5xl md:text-6xl text-white">THE BLUEPRINT GRID</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {services.map((svc, idx) => (
                        <div
                            key={svc.title}
                            ref={(el) => { if (el) cardsRef.current[idx] = el; }}
                            className="group relative bg-brand-secondary p-10 border border-transparent hover:border-brand-accent transition-colors duration-500 rounded-sm overflow-hidden"
                        >
                            {/* Hover highlight line */}
                            <div className="absolute top-0 left-0 w-[2px] h-full bg-brand-accent transform -translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)]" />

                            <div className="mb-8 text-brand-slate group-hover:text-brand-accent transition-colors duration-500">
                                {svc.icon}
                            </div>

                            <h3 className="heading-font text-3xl text-white mb-4">{svc.title}</h3>
                            <p className="text-brand-slate text-sm leading-relaxed">{svc.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
