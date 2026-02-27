"use client";

import { useEffect, useRef } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Mail, MapPin, Phone } from "lucide-react";
import gsap from "gsap";

export default function ContactPage() {
    const headerRef = useRef<HTMLDivElement>(null);
    const formRef = useRef<HTMLDivElement>(null);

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
            if (formRef.current) {
                gsap.from(formRef.current, {
                    y: 40,
                    opacity: 0,
                    duration: 0.9,
                    ease: "power3.out",
                    delay: 0.3,
                });
            }
        });
        return () => ctx.revert();
    }, []);

    return (
        <main className="bg-brand-bg min-h-screen font-(--font-inter) selection:bg-brand-accent selection:text-black pt-32">
            <Navbar />

            <section className="px-6 py-16 md:py-24 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">

                {/* Left column */}
                <div ref={headerRef}>
                    <p className="text-brand-accent tracking-[0.2em] text-xs font-bold uppercase mb-4">Start A Build</p>
                    <h1 className="heading-font text-6xl md:text-8xl text-white mb-8">GET IN TOUCH.</h1>
                    <p className="text-brand-slate text-lg max-w-xl leading-relaxed mb-12">
                        Whether you need a heavy timber structural build or an engineered architectural walkway, we are geared up and ready to endure the demands of your project.
                    </p>

                    <div className="space-y-8">
                        <div className="flex items-start">
                            <div className="p-4 bg-brand-secondary text-brand-accent rounded-sm mr-6">
                                <MapPin size={28} />
                            </div>
                            <div>
                                <h3 className="heading-font text-2xl text-white mb-2">Location</h3>
                                <p className="text-brand-slate font-light">Auckland, New Zealand</p>
                            </div>
                        </div>

                        <div className="flex items-start">
                            <div className="p-4 bg-brand-secondary text-brand-accent rounded-sm mr-6">
                                <Phone size={28} />
                            </div>
                            <div>
                                <h3 className="heading-font text-2xl text-white mb-2">Phone</h3>
                                <p className="text-brand-slate font-light">+64 123 456 789</p>
                            </div>
                        </div>

                        <div className="flex items-start">
                            <div className="p-4 bg-brand-secondary text-brand-accent rounded-sm mr-6">
                                <Mail size={28} />
                            </div>
                            <div>
                                <h3 className="heading-font text-2xl text-white mb-2">Email</h3>
                                <p className="text-brand-slate font-light">info@ramcontracting.co.nz</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right column - Form */}
                <div ref={formRef} className="bg-brand-secondary p-8 md:p-12 rounded-sm border border-brand-secondary relative overflow-hidden">
                    {/* Accent Line */}
                    <div className="absolute top-0 left-0 w-full h-[3px] bg-linear-to-r from-brand-accent to-transparent" />

                    <h2 className="heading-font text-3xl text-white mb-8">REQUEST A QUOTE</h2>

                    <form className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label htmlFor="firstName" className="text-xs uppercase tracking-widest text-brand-slate font-bold">First Name</label>
                                <input id="firstName" type="text" className="w-full bg-brand-bg border border-brand-secondary text-white px-4 py-3 focus:outline-none focus:border-brand-accent transition-colors rounded-sm" />
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="lastName" className="text-xs uppercase tracking-widest text-brand-slate font-bold">Last Name</label>
                                <input id="lastName" type="text" className="w-full bg-brand-bg border border-brand-secondary text-white px-4 py-3 focus:outline-none focus:border-brand-accent transition-colors rounded-sm" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="email" className="text-xs uppercase tracking-widest text-brand-slate font-bold">Email Address</label>
                            <input id="email" type="email" className="w-full bg-brand-bg border border-brand-secondary text-white px-4 py-3 focus:outline-none focus:border-brand-accent transition-colors rounded-sm" />
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="service" className="text-xs uppercase tracking-widest text-brand-slate font-bold">Service Required</label>
                            <select id="service" className="w-full bg-brand-bg border border-brand-secondary text-white px-4 py-3 focus:outline-none focus:border-brand-accent transition-colors rounded-sm appearance-none">
                                <option>Timber Structures</option>
                                <option>Building & Construction</option>
                                <option>Walkways & Decking</option>
                                <option>Other / General Inquiry</option>
                            </select>
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="details" className="text-xs uppercase tracking-widest text-brand-slate font-bold">Project Details</label>
                            <textarea id="details" rows={5} className="w-full bg-brand-bg border border-brand-secondary text-white px-4 py-3 focus:outline-none focus:border-brand-accent transition-colors rounded-sm resize-none" />
                        </div>

                        <button type="submit" className="w-full heading-font bg-brand-accent text-black px-6 py-4 text-lg font-bold tracking-widest hover:scale-[1.02] hover:brightness-110 transition-[transform,filter] duration-300 ease-[cubic-bezier(0.25,1,0.5,1)] rounded-sm">
                            SUBMIT INQUIRY
                        </button>
                    </form>
                </div>

            </section>

            <Footer />
        </main>
    );
}
