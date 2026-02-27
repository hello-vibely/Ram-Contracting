"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const words = ["WE", "BUILD", "TO", "ENDURE."];

export default function Philosophy() {
    const containerRef = useRef<HTMLDivElement>(null);
    const wordRefs = useRef<HTMLSpanElement[]>([]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                wordRefs.current,
                { opacity: 0, y: 20 },
                {
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top 60%",
                        end: "bottom 80%",
                        scrub: 1,
                    },
                    duration: 1.5,
                    opacity: 1,
                    y: 0,
                    stagger: 0.1,
                    ease: "power2.out",
                }
            );
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section id="philosophy" className="py-40 px-6 bg-brand-bg flex items-center justify-center border-t border-b border-brand-secondary">
            <div className="max-w-6xl mx-auto text-center" ref={containerRef}>
                <p className="text-brand-slate tracking-[0.2em] text-sm md:text-md uppercase mb-8">
                    Others build to finish.
                </p>
                <h2 className="heading-font text-5xl md:text-8xl lg:text-[7rem] text-white leading-[0.9] overflow-hidden">
                    {words.map((word, i) => (
                        <span
                            key={word}
                            ref={(el) => { if (el) wordRefs.current[i] = el; }}
                            className={`inline-block opacity-0 translate-y-5 ${word === "ENDURE." ? "text-brand-accent" : ""}`}
                            style={{ marginRight: i < words.length - 1 ? "0.3em" : 0 }}
                        >
                            {word}
                        </span>
                    ))}
                </h2>
            </div>
        </section>
    );
}
