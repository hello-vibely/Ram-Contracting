"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";

export default function PageTransition({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!containerRef.current) return;

        // Fade in on route change
        gsap.fromTo(
            containerRef.current,
            { opacity: 0, y: 12 },
            { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }
        );

        // Scroll to top on navigation
        window.scrollTo(0, 0);
    }, [pathname]);

    return (
        <div ref={containerRef}>
            {children}
        </div>
    );
}
