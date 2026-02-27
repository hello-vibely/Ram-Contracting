"use client";

import { useEffect, useRef, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const allProjects = [
    {
        title: "Elevated Boardwalk",
        tag: "Walkways",
        image: "/images/490055606_1213397443884780_5151145197965276187_n.jpg",
    },
    {
        title: "Commercial Timber Frame",
        tag: "Timber Structures",
        image: "/images/469311822_4010336692535579_7681644432505952700_n.jpg",
    },
    {
        title: "Heavy Structural Deck",
        tag: "Walkways",
        image: "/images/482219972_1186165279941330_8577707797552085398_n.jpg",
    },
    {
        title: "Industrial Exterior Build",
        tag: "Building",
        image: "/images/486169443_1198660598691798_8833207221416996854_n.jpg",
    },
    {
        title: "Architectural Extension",
        tag: "Building",
        image: "/images/471269302_4021380081431240_2061718849649304432_n.jpg",
    },
    {
        title: "Premium Structural Design",
        tag: "Timber Structures",
        image: "/images/494485878_4146896592212921_5798848418367461816_n.jpg",
    },
    {
        title: "Modern Path Framing",
        tag: "Walkways",
        image: "/images/482008204_4086581521577762_2330584309621399766_n.jpg",
    },
    {
        title: "Custom Support Pillars",
        tag: "Building",
        image: "/images/491929518_1225847355973122_1479733652191260003_n.jpg",
    }
];

const filters = ["All", "Timber Structures", "Building", "Walkways"];

export default function ProjectsPage() {
    const [activeFilter, setActiveFilter] = useState("All");
    const headerRef = useRef<HTMLDivElement>(null);
    const gridRef = useRef<HTMLDivElement>(null);

    const filtered = activeFilter === "All"
        ? allProjects
        : allProjects.filter((p) => p.tag === activeFilter);

    useEffect(() => {
        const ctx = gsap.context(() => {
            if (headerRef.current) {
                gsap.from(headerRef.current.children, {
                    y: 30,
                    opacity: 0,
                    duration: 0.8,
                    stagger: 0.12,
                    ease: "power3.out",
                    delay: 0.15,
                });
            }
        });
        return () => ctx.revert();
    }, []);

    // Animate grid items on filter change or initial load
    useEffect(() => {
        if (!gridRef.current) return;
        const items = gridRef.current.children;
        gsap.fromTo(
            items,
            { opacity: 0, y: 40, scale: 0.97 },
            { opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.08, ease: "power3.out" }
        );
    }, [activeFilter]);

    return (
        <main className="bg-brand-bg min-h-screen font-(--font-inter) selection:bg-brand-accent selection:text-black pt-32">
            <Navbar />

            {/* Header */}
            <section className="px-6 py-16 md:py-24 max-w-7xl mx-auto" ref={headerRef}>
                <p className="text-brand-accent tracking-[0.2em] text-xs font-bold uppercase mb-4">Our Portfolio</p>
                <h1 className="heading-font text-6xl md:text-8xl text-white mb-8">THE SHOWCASE.</h1>
                <p className="text-brand-slate text-lg max-w-2xl leading-relaxed">
                    Explore the reality of our craftsmanship. From heavy-duty timber scaffolding to refined architectural aesthetics, we forge visions into existence.
                </p>
            </section>

            {/* Filter Tabs */}
            <section className="px-6 max-w-7xl mx-auto mb-12">
                <div className="flex flex-wrap gap-3">
                    {filters.map((filter) => (
                        <button
                            key={filter}
                            onClick={() => setActiveFilter(filter)}
                            className={`heading-font text-sm tracking-widest px-5 py-2.5 rounded-sm transition-all duration-300 ${
                                activeFilter === filter
                                    ? "bg-brand-accent text-black"
                                    : "bg-brand-secondary text-brand-slate hover:text-white hover:bg-brand-secondary/80"
                            }`}
                        >
                            {filter.toUpperCase()}
                        </button>
                    ))}
                </div>
            </section>

            {/* Grid Layout */}
            <section className="px-6 pb-32 max-w-7xl mx-auto">
                <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                    {filtered.map((proj) => (
                        <div key={proj.title} className="group relative w-full h-[500px] overflow-hidden rounded-sm cursor-pointer bg-brand-secondary">
                            <Image
                                src={proj.image}
                                alt={proj.title}
                                fill
                                className="object-cover filter grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-90 transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-[1.05]"
                                sizes="(max-width: 768px) 100vw, 50vw"
                            />
                            {/* Border overlay */}
                            <div className="absolute inset-0 border border-transparent group-hover:border-[var(--color-brand-accent)] transition-colors duration-500 pointer-events-none" />

                            <div className="absolute bottom-0 left-0 p-8 w-full bg-linear-to-t from-black/95 to-transparent flex flex-col pt-32">
                                <span className="text-brand-accent heading-font text-sm uppercase transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                                    {proj.tag}
                                </span>
                                <h3 className="heading-font text-3xl md:text-4xl text-white mt-2 transform translate-y-4 opacity-70 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                                    {proj.title}
                                </h3>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <Footer />
        </main>
    );
}
