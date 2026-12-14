
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Text, Container } from "@/components";
import Link from "next/link";
import { getCollegeProfile } from "@/services/collegeProfileService";

// BACKEND URL
const BACKEND_URL = (
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"
).replace(/\/$/, "");

// DEFAULT LOGOS
const DEFAULT_COLLEGE_LOGO = "/images/Mvn_logo-Bg-2.png";
const DEFAULT_UNIVERSITY_LOGO = "/images/Adikavi_Nannaya_University_logo-Bg.png";

// STATIC FALLBACK DATA
const fallbackCollegeProfile = {
    college_name: "MVN JS & RVR COLLEGE OF ARTS & SCIENCE",

    college_name_telugu:
        "మంగెన వెంకట నరసింహం, జాన శంకరయ్య & రుద్రరాజు వెంకట రామరాజు డిగ్రీ కళాశాల",

    college_logo: null,
    university_logo: null,

    affiliation:
        "Affiliated to Adikavi Nannaya University, Rajamahendravaram",

    accreditation:
        "Accredited by NAAC with Grade B (Score 2.78)",

    recognition:
        "Recognised by UGC under sections 2(f) & 12(B)",

    identification:
        "Identified as CoE by Government of Andhra Pradesh",

    address:
        "Malikipuram – 533253, E.G. Dt., Andhra Pradesh",
};

// LOGO DIMENSIONS - SAME SIZE FOR BOTH LOGOS
const logoBox =
    "relative flex h-[85px] w-[85px] items-center justify-center sm:h-[100px] sm:w-[100px] md:h-[110px] md:w-[110px] lg:h-[140px] lg:w-[140px] xl:h-[170px] xl:w-[170px]";

// IMAGE URL HANDLER
const getImageUrl = (image, fallback) => {
    if (!image || typeof image !== "string" || !image.trim()) {
        return fallback;
    }

    const src = image.trim();

    if (/^https?:\/\//i.test(src)) {
        return src;
    }

    return `${BACKEND_URL}${src.startsWith("/") ? "" : "/"}${src}`;
};

export default function CollegeHeader() {

    // STATIC DATA DISPLAYS IMMEDIATELY
    const [collegeProfile, setCollegeProfile] = useState(
        fallbackCollegeProfile
    );

    // IMAGE ERROR STATES
    const [collegeLogoError, setCollegeLogoError] = useState(false);
    const [universityLogoError, setUniversityLogoError] = useState(false);

    // FETCH COLLEGE PROFILE
    useEffect(() => {
        let isMounted = true;

        const fetchCollegeProfile = async () => {
            try {
                const response = await getCollegeProfile();

                if (
                    isMounted &&
                    response?.success &&
                    response?.data
                ) {
                    setCollegeProfile({
                        ...fallbackCollegeProfile,
                        ...Object.fromEntries(
                            Object.entries(response.data).filter(
                                ([, value]) =>
                                    value !== null &&
                                    value !== undefined &&
                                    value !== ""
                            )
                        ),
                    });
                }
            } catch (error) {
                console.error(
                    "Failed to fetch college profile. Using static data:",
                    error
                );
            }
        };

        fetchCollegeProfile();

        return () => {
            isMounted = false;
        };
    }, []);

    // RESET IMAGE ERRORS WHEN API IMAGES CHANGE
    useEffect(() => {
        setCollegeLogoError(false);
        setUniversityLogoError(false);
    }, [
        collegeProfile.college_logo,
        collegeProfile.university_logo,
    ]);

    const {
        college_name,
        college_name_telugu,
        college_logo,
        university_logo,
        affiliation,
        accreditation,
        recognition,
        identification,
        address,
    } = collegeProfile;

    // COLLEGE LOGO
    const collegeLogoSrc = collegeLogoError
        ? DEFAULT_COLLEGE_LOGO
        : getImageUrl(college_logo, DEFAULT_COLLEGE_LOGO);

    // UNIVERSITY LOGO
    const universityLogoSrc = universityLogoError
        ? DEFAULT_UNIVERSITY_LOGO
        : getImageUrl(university_logo, DEFAULT_UNIVERSITY_LOGO);

    return (
        <header className="w-full border-y-2 border-[#c3a365] bg-[#fffdf8]">
            <Container size="wide">

                <div className="grid grid-cols-2 items-center gap-x-4 gap-y-4 py-5 md:grid-cols-[110px_minmax(0,1fr)_110px] md:gap-x-4 md:py-8 lg:grid-cols-[140px_minmax(0,1fr)_140px] lg:py-7 xl:grid-cols-[170px_minmax(0,1fr)_170px]">

                    {/* LEFT: COLLEGE LOGO */}
                    <div className="order-1 flex items-center justify-start md:justify-center">

                        <Link
                            href="/"
                            aria-label="Go to home page"
                            className="inline-flex rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c3a365]"
                        >
                            <div className={logoBox}>
                                <Image
                                    key={collegeLogoSrc}
                                    src={collegeLogoSrc}
                                    alt="MVN JS & RVR College Logo"
                                    fill
                                    priority
                                    unoptimized
                                    sizes="(max-width: 640px) 85px, (max-width: 768px) 100px, (max-width: 1024px) 110px, (max-width: 1280px) 140px, 170px"
                                    onError={() => {
                                        if (!collegeLogoError) {
                                            setCollegeLogoError(true);
                                        }
                                    }}
                                    className="object-contain object-center"
                                    style={{
                                        width: "100%",
                                        height: "100%",
                                        objectFit: "contain",
                                        objectPosition: "center",
                                    }}
                                />
                            </div>
                        </Link>

                    </div>

                    {/* RIGHT: UNIVERSITY LOGO */}
                    <div className="order-2 flex items-center justify-end md:order-3 md:justify-center">

                        <Link
                            href="/"
                            aria-label="Go to home page"
                            className="inline-flex rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c3a365]"
                        >
                            <div className={logoBox}>
                                <Image
                                    key={universityLogoSrc}
                                    src={universityLogoSrc}
                                    alt="Adikavi Nannaya University Logo"
                                    fill
                                    priority
                                    unoptimized
                                    sizes="(max-width: 640px) 85px, (max-width: 768px) 100px, (max-width: 1024px) 110px, (max-width: 1280px) 140px, 170px"
                                    onError={() => {
                                        if (!universityLogoError) {
                                            setUniversityLogoError(true);
                                        }
                                    }}
                                    className="object-contain object-center"
                                    style={{
                                        width: "100%",
                                        height: "100%",
                                        objectFit: "contain",
                                        objectPosition: "center",
                                    }}
                                />
                            </div>
                        </Link>

                    </div>

                    {/* CENTER CONTENT */}
                    <div className="order-3 col-span-2 flex w-full min-w-0 flex-col items-center text-center md:order-2 md:col-span-1">

                        {/* COLLEGE NAME */}
                        {college_name && (
                            <Text
                                variant="h1"
                                color="goldPrimary"
                                align="center"
                                className="w-full text-[18px] leading-snug sm:text-[22px] md:text-[26px] lg:text-[34px]"
                            >
                                {college_name}
                            </Text>
                        )}

                        {/* TELUGU COLLEGE NAME */}
                        {college_name_telugu && (
                            <Text
                                as="h2"
                                variant="h2"
                                color="primary"
                                align="center"
                                
                                className="font-ponnala mt-2 w-full font-bold leading-normal text-[10px] md:text-[25px] "
                            >
                                {college_name_telugu}
                            </Text>
                        )}

                        {/* GOLD DIVIDER */}
                        <div className="my-4 flex items-center justify-center gap-4 md:my-6 lg:my-7">

                            <span className="h-[1.5px] w-12 bg-[#c3a365] sm:w-16 lg:w-20" />

                            <span className="h-2.5 w-2.5 rotate-45 bg-[#c3a365]" />

                            <span className="h-[1.5px] w-12 bg-[#c3a365] sm:w-16 lg:w-20" />

                        </div>

                        {/* COLLEGE DETAILS */}
                        <div className="flex flex-col items-center gap-1 font-serif font-bold">

                            {affiliation && (
                                <Text
                                    variant="h4"
                                    className="text-[12px] sm:text-[13px] lg:text-[15px]"
                                    color="affiliation"
                                    align="center"
                                >
                                    {affiliation}
                                </Text>
                            )}

                            {accreditation && (
                                <Text
                                    variant="h4"
                                    className="text-[12px] sm:text-[13px] lg:text-[15px]"
                                    color="primary"
                                    align="center"
                                >
                                    {accreditation}
                                </Text>
                            )}

                            {recognition && (
                                <Text
                                    variant="h4"
                                    className="text-[12px] sm:text-[13px] lg:text-[15px]"
                                    color="primary"
                                    align="center"
                                >
                                    {recognition}
                                </Text>
                            )}

                            {identification && (
                                <Text
                                    variant="h4"
                                    className="text-[12px] sm:text-[13px] lg:text-[15px]"
                                    color="primary"
                                    align="center"
                                >
                                    {identification}
                                </Text>
                            )}

                            {address && (
                                <Text
                                    variant="h4"
                                    className="text-[12px] sm:text-[13px] lg:text-[15px]"
                                    color="address"
                                    align="center"
                                >
                                    {address}
                                </Text>
                            )}

                        </div>

                    </div>
                </div>

            </Container>
        </header>
    );
}
