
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
export const dynamic = 'force-dynamic';
import { getHomePageData } from "@/services/homeService";
console.log("HOME PAGE API RESPONSE:", data.collegeBanners);
export default async function Home() {
    const data = await getHomePageData();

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
