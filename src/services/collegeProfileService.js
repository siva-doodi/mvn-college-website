import api from "@/lib/axios";

export const getCollegeProfile = async () => {
    const response = await api.get("/api/college-profile");
    return response.data;
};