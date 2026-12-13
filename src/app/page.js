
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

    const data = await getHomePageData();

    // API console logs (Next.js server terminal)
    console.log("HOME PAGE API RESPONSE:", data);
    console.log("BANNERS:", data.collegeBanners);
    console.log("ABOUT:", data.about);
    console.log("LEADERSHIP:", data.leadership);
    console.log("PRINCIPAL:", data.principal);
    console.log("COURSES:", data.courses);

    return (
        <>
            <HeroSlider data={data.collegeBanners} />

            <AboutSection data={data.about} />

            <LeadershipSection data={data.leadership} />

            <OurPrincipal data={data.principal} />

            <OrgChart />

            <WhyChooseSection whyChoose={data.whychoose} />

            <CoursesSection courses={data.courses} />

            <FacilitiesSection facilities={data.facilities} />

            <LifeAtMVN items={data.lifeAtMvn} />

            <NewsEvents
                items={data.newsEvents}
                showViewAll={true}
            />

            <AchievementsSection items={data.achievements} />

            <AlumniSection
                alumni={data.alumni}
                showViewAll={true}
            />

            <ContactSection collegeInfo={data.collegeInfo} />
        </>
    );
}
