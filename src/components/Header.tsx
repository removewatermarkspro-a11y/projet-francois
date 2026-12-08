"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const navLinks = [
    { href: "/", label: "Accueil" },
    { href: "/services", label: "Services" },
    { href: "/about", label: "À Propos" },
    { href: "/contact", label: "Contact" },
];

export function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname();
    const router = useRouter();
    const reserve = () => {
        setIsOpen(false);
        const booking = document.getElementById("booking");
        if (booking) booking.scrollIntoView({ behavior: "smooth" });
        else router.push("/#booking");
    };
    const isHome = pathname === "/";

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        handleScroll();
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Lock body scroll when mobile menu is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        return () => {
            document.body.style.overflow = "unset";
        };
    }, [isOpen]);

    const isScrolledState = scrolled || !isHome;

    return (
        <>
            <header
                className={cn(
                    "fixed top-0 left-0 right-0 z-[110] transition-all duration-500 ease-in-out",
                    isScrolledState ? "py-2 bg-[#8F4626] shadow-lg" : "py-6 bg-gradient-to-b from-black/20 to-transparent"
                )}
            >
                <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
                    {/* Logo - Made Bigger */}
                    <Link href="/" className="relative w-40 h-16 sm:w-56 lg:w-60 lg:h-20 shrink-0 transition-transform hover:scale-105">
                        <Image
                            src="/LOGO ENTIER.png"
                            alt="Nuage Nuage Nuage"
                            fill
                            className="object-contain object-left md:object-center" // Ensure alignment
                            priority
                        />
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden lg:flex items-center gap-5 xl:gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="text-xs font-sans font-bold tracking-[0.2em] text-white hover:text-white/80 transition-colors uppercase"
                            >
                                {link.label}
                            </Link>
                        ))}
                        <a
                            href="tel:0699420464"
                            className="text-xs font-sans font-bold tracking-[0.2em] text-white hover:text-white/80 transition-colors uppercase"
                        >
                            06 99 42 04 64
                        </a>
                        <Button
                            size="sm"
                            className="rounded-full px-8 bg-white/10 backdrop-blur border border-white/30 text-white hover:bg-white hover:text-[#8F4626]"
                            onClick={reserve}
                        >
                            Réserver
                        </Button>
                    </nav>

                    {/* Mobile Menu Button */}
                    <button
                        className="lg:hidden shrink-0 p-2 text-white"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
                        aria-expanded={isOpen}
                    >
                        {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
                    </button>
                </div>
            </header>

            {/* Mobile Nav */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="lg:hidden fixed inset-0 z-[100] flex flex-col pt-32 bg-[#8F4626] overflow-y-auto" // Added overflow-y-auto for mobile menu content scrolling
                    >
                        <div className="container mx-auto px-4 flex flex-col gap-8 items-center text-center pb-20">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className="font-serif text-3xl text-white hover:text-white/80"
                                >
                                    {link.label}
                                </Link>
                            ))}
                            <a
                                href="tel:0699420464"
                                className="font-serif text-2xl text-white hover:text-white/80 mt-2"
                            >
                                06 99 42 04 64
                            </a>
                            <Button
                                size="lg"
                                className="mt-4 rounded-full px-10 text-base bg-white text-[#8F4626] hover:bg-gray-100"
                                onClick={reserve}
                            >
                                Réserver
                            </Button>

                            <button
                                onClick={() => setIsOpen(false)}
                                className="mt-8 p-4 text-white/50 hover:text-white"
                            >
                                <span className="text-sm uppercase tracking-widest">Fermer</span>
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
