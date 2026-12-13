
import api from "@/lib/axios";

export const getHomePageData = async () => {
    try {
        const response = await api.get("/api/college-content");

        const data = response.data?.data ?? response.data;
        
        console.log("HOME PAGE API RESPONSE:", data);

        return {
            collegeBanners: data?.collegeBanners ?? {},
            about: data?.about_college?.[0] ?? null,
            leadership: data?.leadership ?? [],
            principal: data?.principal?.[0] ?? null,
            organizations: data?.organizations ?? [],
            whychoose: data?.whyChooseUs ?? [],
            courses: data?.courses ?? [],
            facilities: data?.facilities ?? [],
            lifeAtMvn: data?.life_at_mvn ?? [],
            newsEvents: data?.news_and_events ?? [],
            achievements: data?.achievements ?? [],
            alumni: data?.alumni ?? [],
            collegeInfo: data?.collegeInfo?.[0] ?? null,
        };

    } catch (error) {
        console.error(
            "HOME PAGE API ERROR:",
            error.response?.data || error.message
        );

        return {
            collegeBanners: {},
            about: null,
            leadership: [],
            principal: null,
            organizations: [],
            whychoose: [],
            courses: [],
            facilities: [],
            lifeAtMvn: [],
            newsEvents: [],
            achievements: [],
            alumni: [],
            collegeInfo: null,
        };
    }
};
