
"use client";

import {
    ArrowUp,
    ChevronRight,
    MapPin,
    Phone,
    Mail,
    Clock,
} from "lucide-react";

import {
    FaFacebookF,
    FaYoutube,
    FaInstagram,
} from "react-icons/fa";

import Image from "next/image";

const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "About Us", href: "#about" },
    { name: "Campus Life", href: "/life-at-mvn/campus-life" },
    { name: "Contact Us", href: "#contact" },
];

const usefulLinks = [
    { name: "NAAC / IQAC", href: "#naac-iqac" },
    { name: "Library", href: "/facilities/library" },
    { name: "Digital Learning", href: "/facilities/digital-learning" },
    { name: "News & Events", href: "/news-events" },
];

const socialLinks = [
    { Icon: FaFacebookF, href: "#", label: "Facebook" },
    { Icon: FaYoutube, href: "#", label: "YouTube" },
    { Icon: FaInstagram, href: "#", label: "Instagram" },
];

const contactDetails = [
    {
        Icon: MapPin,
        title: "Address",
        value: "Malkipuram Rd, Malikipuram, Andhra Pradesh 533253",
        href: null,
    },
    {
        Icon: Phone,
        title: "Phone",
        value: "+91 88622 26372",
        href: "tel:+918862226372",
    },
    {
        Icon: Mail,
        title: "Email",
        value: "college@example.com",
        href: "mailto:college@example.com",
    },
    {
        Icon: Clock,
        title: "Working Hours",
        value: "Monday – Saturday",
        href: null,
    },
];

export default function Footer() {
    const handleBackToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    return (
        <footer className="relative w-full overflow-hidden border-t-[3px] border-[#c3a365] bg-[#064e49] text-white">

            {/* MAIN FOOTER */}
            <div className="mx-auto max-w-[1500px] px-6 py-12 sm:px-10 lg:px-12 lg:pt-14 lg:pb-4 ">

                <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.9fr_1.2fr] lg:gap-10 xl:gap-14">

                    {/* COLLEGE BRAND */}
                    <div className="flex flex-col items-center text-center sm:col-span-2 lg:col-span-1 lg:items-start lg:text-left">

                        {/* LOGO */}
                        <Image
                            src="/images/Mvn_logo-Bg-2.png"
                            alt="MVN JS & RVR College Logo"
                            width={120}
                            height={120}
                            className="h-[100px] w-[100px] object-contain object-left"
                        />
                        {/* COLLEGE NAME */}
                        <div className="mt-3">
                            <h2 className="font-serif text-2xl font-bold leading-tight text-[#c3a365] sm:text-[26px]">
                                MVN JS & RVR College
                            </h2>
                            <h2 className="font-serif text-2xl font-bold leading-tight text-[#c3a365] sm:text-[26px]">
                                of Arts & Science
                            </h2>
                        </div>

                        {/* TAGLINE */}

                        <p className="mt-4 max-w-[390px] text-sm leading-6 text-[#cbd8d3]">
                            Committed to quality education, academic excellence, and holistic student development.
                        </p>
                        {/* SOCIAL LINKS */}
                        <div className="mt-6 flex items-center gap-3">
                            {socialLinks.map(({ Icon, href, label }) => (
                                <a
                                    key={label}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={label}
                                    className="flex h-11 w-11 items-center justify-center rounded-full border border-[#c3a365]/30 bg-white/[0.07] text-[#d3ded8] transition-all duration-300 hover:-translate-y-1 hover:border-[#c3a365] hover:bg-[#c3a365] hover:text-[#064e49]"
                                >
                                    <Icon size={19} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* QUICK LINKS */}
                    <div>
                        <h3 className="mb-5 font-serif text-base font-bold tracking-[2px] text-[#c3a365]">
                            QUICK LINKS
                        </h3>

                        <span className="mb-5 block h-px w-16 bg-[#c3a365]/40" />

                        <ul className="flex flex-col gap-4">
                            {quickLinks.map((link) => (
                                <li key={link.name}>
                                    <a
                                        href={link.href}
                                        className="group inline-flex items-center gap-2 text-sm font-medium text-[#cbd8d3] transition-all duration-300 hover:translate-x-1 hover:text-[#c3a365]"
                                    >
                                        <ChevronRight size={16} className="shrink-0 text-[#c3a365]" />
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* USEFUL LINKS */}
                    <div>
                        <h3 className="mb-5 font-serif text-base font-bold tracking-[2px] text-[#c3a365]">
                            USEFUL LINKS
                        </h3>

                        <span className="mb-5 block h-px w-16 bg-[#c3a365]/40" />

                        <ul className="flex flex-col gap-4">
                            {usefulLinks.map((link) => (
                                <li key={link.name}>
                                    <a
                                        href={link.href}
                                        className="group inline-flex items-center gap-2 text-sm font-medium text-[#cbd8d3] transition-all duration-300 hover:translate-x-1 hover:text-[#c3a365]"
                                    >
                                        <ChevronRight size={16} className="shrink-0 text-[#c3a365]" />
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* CONTACT DETAILS */}
                    <div>
                        <h3 className="mb-5 font-serif text-base font-bold tracking-[2px] text-[#c3a365]">
                            CONTACT DETAILS
                        </h3>

                        <span className="mb-5 block h-px w-16 bg-[#c3a365]/40" />


                        <div className="flex flex-col gap-5">
                            {contactDetails.map(({ Icon, value, href }, index) => (
                                <div
                                    key={index}
                                    className="flex items-center gap-3"
                                >
                                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#c3a365]/30 bg-white/[0.06] text-[#c3a365]">
                                        <Icon size={14} />
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        {href ? (
                                            <a
                                                href={href}
                                                className="break-words text-sm leading-relaxed text-[#cbd8d3] transition-colors hover:text-[#c3a365]"
                                            >
                                                {value}
                                            </a>
                                        ) : (
                                            <p className="break-words text-sm leading-relaxed text-[#cbd8d3]">
                                                {value}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>

                    </div>

                </div>

                {/* BOTTOM FOOTER */}
                <div className="mt-12 border-t border-[#c3a365]/25 pt-6 lg:mt-14 lg:pt-4">

                    <div className="flex flex-col items-center justify-between gap-5 text-center lg:flex-row lg:text-left">

                        {/* COPYRIGHT */}
                        <p className="text-xs leading-relaxed text-[#a9c1b9] sm:text-sm">
                            © {new Date().getFullYear()} MVN JS & RVR College of Arts & Science.
                            All Rights Reserved.
                            <span className="mx-1 hidden sm:inline">|</span>
                            <br className="sm:hidden" />
                            Designed & Developed by{" "}
                            <a
                                href="https://krionatech.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-bold text-[#c3a365] transition-colors hover:text-white"
                            >
                                Kriona Tech
                            </a>
                        </p>

                        {/* BACK TO TOP */}
                        <button
                            onClick={handleBackToTop}
                            className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-[#c3a365]/40 bg-white/[0.06] px-5 py-3 text-xs font-bold text-[#c3a365] transition-all duration-300 hover:-translate-y-1 hover:border-[#c3a365] hover:bg-[#c3a365] hover:text-[#064e49]"
                        >
                            <ArrowUp
                                size={17}
                                className="transition-transform duration-300 group-hover:-translate-y-1"
                            />
                            Back to Top
                        </button>

                    </div>
                </div>

            </div>
        </footer>
    );
}
