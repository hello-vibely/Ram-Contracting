"use client";

import { useEffect, useRef } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { HandMetal, Pickaxe, Spline, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ServicesPage() {
    const headerRef = useRef<HTMLDivElement>(null);
    const cardsRef = useRef<HTMLDivElement[]>([]);

    const serviceDetails = [
        {
            id: "timber",
            title: "Timber Structures",
            icon: <HandMetal size={40} className="text-brand-accent" />,
            image: "/images/482010685_4086581488244432_553816288427808302_n.jpg",
            description: "Heavy-duty outdoor and indoor timber architecture built for longevity. We specialize in sourcing the highest quality timber to create formidable structures that withstand the elements and time.",
            features: [
                "Custom Timber Framing",
                "Pergolas & Outdoor Living",
                "Heavy Timber Trusses",
                "Structural Reinforcements"
            ]
        },
        {
            id: "building",
            title: "Building & Construction",
            icon: <Pickaxe size={40} className="text-brand-accent" />,
            image: "/images/491686322_1224216819469509_8148683899093473926_n.jpg",
            description: "End-to-end premium construction and architectural builds. From the foundational concrete to the final roofing, we manage the entire build process with unyielding precision and structural integrity.",
            features: [
                "Architectural New Builds",
                "Extensions & Additions",
                "Commercial Fit-Outs",
                "Concrete & Foundation Work"
            ]
        },
        {
            id: "walkways",
            title: "Walkways & Decking",
            icon: <Spline size={40} className="text-brand-accent" />,
            image: "/images/487784508_1204861981404993_1707325391545728929_n.jpg",
            description: "Engineered pathways and decking designed to complement natural landscapes. Our walkways are built to traverse difficult terrains, offering both supreme utility and visual weight.",
            features: [
                "Elevated Timber Walkways",
                "Premium Architectural Decking",
                "Retaining Walls & Steps",
                "Heavy Duty Boardwalks"
            ]
        }
    ];

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Animate header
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

            // Animate each service card on scroll
            cardsRef.current.forEach((card) => {
                if (!card) return;
                gsap.from(card, {
                    scrollTrigger: {
                        trigger: card,
                        start: "top 80%",
                    },
                    y: 60,
                    opacity: 0,
                    duration: 0.9,
                    ease: "power3.out",
                });
            });
        });

        return () => ctx.revert();
    }, []);

    return (
        <main className="bg-brand-bg min-h-screen font-(--font-inter) selection:bg-brand-accent selection:text-black pt-32">
            <Navbar />

            {/* Header */}
            <section className="px-6 py-16 md:py-24 max-w-7xl mx-auto" ref={headerRef}>
                <p className="text-brand-accent tracking-[0.2em] text-xs font-bold uppercase mb-4">What we do</p>
                <h1 className="heading-font text-6xl md:text-8xl text-white mb-8">OUR SERVICES.</h1>
                <p className="text-brand-slate text-lg max-w-2xl leading-relaxed">
                    We don&apos;t just build; we forge structures meant to endure. Explore our core capabilities across timber, building, and comprehensive walkways.
                </p>
            </section>

            {/* Services List */}
            <section className="px-6 pb-32 max-w-7xl mx-auto space-y-32">
                {serviceDetails.map((svc, index) => (
                    <div
                        key={svc.id}
                        ref={(el) => { if (el) cardsRef.current[index] = el; }}
                        className={`flex flex-col md:flex-row gap-12 lg:gap-24 items-center ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
                    >
                        {/* Image */}
                        <div className="w-full md:w-1/2 relative group">
                            <div className="absolute inset-0 bg-brand-accent transform translate-x-4 translate-y-4 opacity-20 pointer-events-none rounded-sm" />
                            <div className="relative z-10 w-full h-[400px] md:h-[600px] overflow-hidden rounded-sm">
                                <Image
                                    src={svc.image}
                                    alt={svc.title}
                                    fill
                                    className="object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-[1.03] transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]"
                                    sizes="(max-width: 768px) 100vw, 50vw"
                                />
                            </div>
                        </div>

                        {/* Content */}
                        <div className="w-full md:w-1/2">
                            <div className="mb-6">
                                {svc.icon}
                            </div>
                            <h2 className="heading-font text-4xl md:text-5xl text-white mb-6 uppercase">
                                {svc.title}
                            </h2>
                            <p className="text-brand-slate text-lg leading-relaxed mb-8">
                                {svc.description}
                            </p>

                            <ul className="space-y-4">
                                {svc.features.map((feature, idx) => (
                                    <li key={feature} className="flex items-center text-brand-text">
                                        <CheckCircle2 size={18} className="text-brand-accent mr-4 shrink-0" />
                                        <span className="font-light tracking-wide">{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                ))}
            </section>

            {/* CTA Section */}
            <section className="px-6 py-32 bg-brand-secondary border-t border-brand-secondary">
                <div className="max-w-4xl mx-auto text-center">
                    <p className="text-brand-accent tracking-[0.2em] text-xs font-bold uppercase mb-4">Ready to start?</p>
                    <h2 className="heading-font text-5xl md:text-7xl text-white mb-6">LET&apos;S BUILD TOGETHER.</h2>
                    <p className="text-brand-slate text-lg max-w-xl mx-auto mb-10 leading-relaxed">
                        Every great structure begins with a conversation. Tell us about your vision and we&apos;ll bring it to life.
                    </p>
                    <Link
                        href="/contact"
                        className="inline-block heading-font bg-brand-accent text-black px-10 py-4 text-lg font-bold tracking-widest hover:scale-[1.02] hover:brightness-110 transition-[transform,filter] duration-300 ease-[cubic-bezier(0.25,1,0.5,1)] shadow-[0_4px_20px_rgba(192,128,90,0.2)] rounded-sm"
                    >
                        GET A QUOTE
                    </Link>
                </div>
            </section>

            <Footer />
        </main>
    );
}
