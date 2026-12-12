
import {
    AboutSection,
    CoursesSection,
    FacilitiesSection,
    HeroSlider,
    NewsEvents,
    LeadershipSection,
    OrgChart,
    OurPrincipal,
    WhyChooseSection,
    LifeAtMVN,
    AchievementsSection,
    AlumniSection,
    ContactSection,
    FloatingWhatsApp,
    StaticHeroSlider
} from "@/components";

import { getHomePageData } from "@/services/homeService";

const BACKEND_URL = (
    process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000"
).replace(/\/$/, "");

export default async function Home() {
    const data = await getHomePageData();

    return (
        <>
            <HeroSlider
                data={data.collegeBanners}
                backendUrl={BACKEND_URL}
            />
            
            <AboutSection
                data={data.about}
                backendUrl={BACKEND_URL}
            />

            <LeadershipSection
                data={data.leadership}
                backendUrl={BACKEND_URL}
            />

            <OurPrincipal
                data={data.principal}
                backendUrl={BACKEND_URL}
            />

            <OrgChart
                backendUrl={BACKEND_URL}
            />

            <WhyChooseSection
                whyChoose={data.whychoose}
                backendUrl={BACKEND_URL}
            />

            <CoursesSection
                courses={data.courses}
                backendUrl={BACKEND_URL}
            />

            <FacilitiesSection
                facilities={data.facilities}
                backendUrl={BACKEND_URL}
            />

            <LifeAtMVN
                items={data.lifeAtMvn}
                backendUrl={BACKEND_URL}
            />

            <NewsEvents
                items={data.newsEvents}
                showViewAll={true}
                backendUrl={BACKEND_URL}
            />

            <AchievementsSection
                items={data.achievements}
                backendUrl={BACKEND_URL}
            />

            <AlumniSection
                alumni={data.alumni}
                showViewAll={true}
                backendUrl={BACKEND_URL}
            />

            <ContactSection
                collegeInfo={data.collegeInfo}
                backendUrl={BACKEND_URL}
            />
        </>
    );
}
