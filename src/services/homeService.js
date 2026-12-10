
import { getCollegeContent } from "@/services/collegeContentService";

export const getHomePageData = async () => {
  const content = await getCollegeContent();

  return {
     collegeBanners: content.collegeBanners || null,
    about: content.about_college?.[0] || null,
    principal: content.principal?.[0] || null,
    leadership: content.leadership || [],
    whychoose: content.whyChooseUs || [],
    courses: content.courses || [],
    facilities: content.facilities || [],
    achievements: content.achievements || [],
    lifeAtMvn: content.life_at_mvn || [],
    newsEvents: content.news_and_events || [],
    alumni: content.alumni || [],
    organizations: content.organizations || [],
    collegeInfo:content.collegeInfo || [],
  };
};
