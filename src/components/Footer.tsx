import Link from "next/link";

import { Facebook, Instagram, Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
    return (
        <footer id="contact" className="bg-black border-t border-brand-secondary pt-24 pb-12 px-6">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">

                {/* Brand */}
                <div className="md:col-span-2">
                    <div className="flex items-center gap-4 mb-6">
                        <img
                            src="/images/logo.png"
                            alt="RAM Contracting"
                            width={400}
                            height={349}
                            className="h-20 w-auto"
                        />
                        <h2 className="heading-font text-4xl text-brand-accent tracking-wider font-bold">
                            RAM CONTRACTING
                        </h2>
                    </div>
                    <p className="text-brand-slate max-w-sm font-light leading-relaxed">
                        High-end construction specializing in Timber Structures, Building, and Walkways. Built to endure in Auckland, New Zealand.
                    </p>
                </div>

                {/* Links */}
                <div>
                    <h4 className="heading-font text-xl text-white mb-6 uppercase tracking-wider">Navigation</h4>
                    <ul className="space-y-4">
                        {["Home", "Services", "Projects"].map((link) => (
                            <li key={link}>
                                <Link
                                    href={`/${link === "Home" ? "" : link.toLowerCase()}`}
                                    className="text-brand-slate hover:text-brand-accent transition-colors text-sm uppercase tracking-widest"
                                >
                                    {link}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Contact Info & Socials */}
                <div>
                    <h4 className="heading-font text-xl text-white mb-6 uppercase tracking-wider">Contact</h4>
                    <ul className="space-y-4 mb-8">
                        <li className="flex items-center text-brand-slate text-sm">
                            <MapPin size={16} className="mr-3 text-brand-accent shrink-0" />
                            Auckland, New Zealand
                        </li>
                        <li className="flex items-center text-brand-slate text-sm">
                            <Phone size={16} className="mr-3 text-brand-accent shrink-0" />
                            +64 123 456 789
                        </li>
                        <li className="flex items-center text-brand-slate text-sm">
                            <Mail size={16} className="mr-3 text-brand-accent shrink-0" />
                            info@ramcontracting.co.nz
                        </li>
                    </ul>

                    <div className="flex space-x-4">
                        <a href="https://www.facebook.com/RAMContractingNZ/" target="_blank" rel="noopener noreferrer" className="p-3 bg-brand-secondary text-white hover:bg-brand-accent hover:text-black transition-colors duration-300 rounded-sm">
                            <Facebook size={20} />
                        </a>
                        <a href="https://www.instagram.com/ramconakl/?hl=en" target="_blank" rel="noopener noreferrer" className="p-3 bg-brand-secondary text-white hover:bg-brand-accent hover:text-black transition-colors duration-300 rounded-sm">
                            <Instagram size={20} />
                        </a>
                    </div>
                </div>

            </div>

            <div className="max-w-7xl mx-auto border-t border-brand-secondary pt-8 flex flex-col md:flex-row justify-between items-center">
                <p className="text-brand-slate text-xs font-light tracking-wide mb-4 md:mb-0">
                    &copy; {new Date().getFullYear()} RAM Contracting. All rights reserved.
                </p>
                <p className="text-brand-slate text-xs font-light tracking-wide">
                    Designed with intent. Built to endure.
                </p>
            </div>
        </footer>
    );
}
