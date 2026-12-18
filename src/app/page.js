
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
} from "@/components";

import { getHomePageData } from "@/services/homeService";

export const dynamic = "force-dynamic";

export default async function Home() {
    let data = {
        collegeBanners: [],
        about: null,
        leadership: null,
        principal: null,
        whychoose: null,
        courses: [],
        facilities: [],
        lifeAtMvn: [],
        newsEvents: [],
        achievements: [],
        alumni: [],
        collegeInfo: null,
    };

    try {
        const response = await getHomePageData();

        if (response) {
            data = {
                ...data,
                ...response,
            };
        }

        console.log("HOME PAGE API SUCCESS");
        console.log("BANNERS:", data.collegeBanners);
    } catch (error) {
        console.error("HOME PAGE API ERROR:", error);
    }

    return (
        <main className="w-full overflow-x-hidden">

            {/* Hero Banner */}
            <HeroSlider
                data={data.collegeBanners || []}
            />

            {/* About */}
            <AboutSection
                data={data.about}
            />

            {/* Leadership */}
            <LeadershipSection
                data={data.leadership}
            />

            {/* Principal */}
            <OurPrincipal
                data={data.principal}
            />

            {/* Organization Chart */}
            <OrgChart />

            {/* Why Choose MVN */}
            <WhyChooseSection
                whyChoose={data.whychoose}
            />

            {/* Courses */}
            <CoursesSection
                courses={data.courses || []}
            />

            {/* Facilities */}
            <FacilitiesSection
                facilities={data.facilities || []}
            />

            {/* Life At MVN */}
            <LifeAtMVN
                items={data.lifeAtMvn || []}
            />

            {/* News & Events */}
            <NewsEvents
                items={data.newsEvents || []}
                showViewAll={true}
            />

            {/* Achievements */}
            <AchievementsSection
                items={data.achievements || []}
            />

            {/* Alumni */}
            <AlumniSection
                alumni={data.alumni || []}
                showViewAll={true}
            />

            {/* Contact */}
            <ContactSection
                collegeInfo={data.collegeInfo}
            />

        </main>
    );
}
