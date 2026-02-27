"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";

import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import gsap from "gsap";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const pathname = usePathname();
    const mobileMenuRef = useRef<HTMLDivElement>(null);
    const menuItemsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Animate mobile menu open/close
    useEffect(() => {
        if (!mobileMenuRef.current) return;

        if (mobileMenuOpen) {
            gsap.set(mobileMenuRef.current, { display: "flex" });
            gsap.fromTo(
                mobileMenuRef.current,
                { opacity: 0, y: -20 },
                { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }
            );
            if (menuItemsRef.current) {
                const items = menuItemsRef.current.children;
                gsap.fromTo(
                    items,
                    { opacity: 0, y: 15 },
                    { opacity: 1, y: 0, duration: 0.35, stagger: 0.06, ease: "power2.out", delay: 0.1 }
                );
            }
        } else {
            gsap.to(mobileMenuRef.current, {
                opacity: 0,
                y: -10,
                duration: 0.25,
                ease: "power2.in",
                onComplete: () => {
                    if (mobileMenuRef.current) {
                        gsap.set(mobileMenuRef.current, { display: "none" });
                    }
                },
            });
        }
    }, [mobileMenuOpen]);

    useEffect(() => {
        setMobileMenuOpen(false);
    }, [pathname]);

    const links = [
        { name: "Home", href: "/" },
        { name: "Services", href: "/services" },
        { name: "Projects", href: "/projects" },
        { name: "Contact", href: "/contact" },
    ];

    return (
        <nav
            className={`fixed top-0 left-0 w-full z-50 transition-[background-color,backdrop-filter] duration-500 ease-out ${
                scrolled
                    ? "bg-brand-bg/90 backdrop-blur-md shadow-[0_1px_0_rgba(255,255,255,0.04)]"
                    : "bg-transparent"
            }`}
        >
            <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-3 group">
                    <img
                        src="/images/logo.png"
                        alt="RAM Contracting"
                        width={400}
                        height={349}
                        className="h-14 w-auto transition-opacity duration-300 group-hover:opacity-80"
                    />
                    <span className="block heading-font text-brand-accent text-2xl tracking-wider font-bold transition-opacity duration-300 group-hover:opacity-80">
                        RAM CONTRACTING
                    </span>
                </Link>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center space-x-8">
                    {links.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={`group relative text-sm font-medium tracking-wide uppercase overflow-hidden pb-1 transition-colors duration-300 ${
                                pathname === item.href
                                    ? "text-brand-accent"
                                    : "text-white hover:text-brand-text"
                            }`}
                        >
                            {item.name}
                            <span
                                className={`absolute bottom-0 left-0 w-full h-[2px] bg-brand-accent transform transition-transform duration-300 ease-[cubic-bezier(0.25,1,0.5,1)] ${
                                    pathname === item.href
                                        ? "translate-x-0"
                                        : "-translate-x-full group-hover:translate-x-0"
                                }`}
                            />
                        </Link>
                    ))}
                    <Link
                        href="/contact"
                        className="heading-font relative overflow-hidden bg-brand-accent text-black px-6 py-3 font-bold tracking-widest text-sm hover:scale-[1.02] hover:brightness-110 transition-[transform,filter] duration-300 ease-[cubic-bezier(0.25,1,0.5,1)] shadow-[0_4px_14px_rgba(192,128,90,0.15)] rounded-sm"
                    >
                        GET A QUOTE
                    </Link>
                </div>

                {/* Mobile menu toggle */}
                <button
                    className="md:hidden text-white p-2 -mr-2 transition-transform duration-200 active:scale-90"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                >
                    {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <div
                ref={mobileMenuRef}
                className="md:hidden absolute top-24 left-0 w-full bg-brand-bg/95 backdrop-blur-lg border-b border-brand-secondary py-8 flex-col items-center space-y-6"
                style={{ display: "none" }}
            >
                <div ref={menuItemsRef} className="flex flex-col items-center space-y-6">
                    {links.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={`text-lg uppercase heading-font transition-colors duration-300 ${
                                pathname === item.href
                                    ? "text-brand-accent"
                                    : "text-white hover:text-brand-accent"
                            }`}
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            {item.name}
                        </Link>
                    ))}
                    <Link
                        href="/contact"
                        className="heading-font bg-brand-accent text-black px-8 py-3 font-bold tracking-widest mt-4 rounded-sm hover:brightness-110 transition-[filter] duration-300"
                        onClick={() => setMobileMenuOpen(false)}
                    >
                        GET A QUOTE
                    </Link>
                </div>
            </div>
        </nav>
    );
}
