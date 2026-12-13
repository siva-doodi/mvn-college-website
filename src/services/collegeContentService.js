import api from "@/lib/axios";

export const getCollegeContent = async () => {
    try {
        const response = await api.get("/api/college-content", {
            params: { _t: Date.now() },
            headers: {
                "Cache-Control": "no-cache",
                Pragma: "no-cache",
            },
        });

        if (!response.data.success) {
            throw new Error(
                response.data.message || "Failed to fetch college content"
            );
        }
        return response.data.data;
    } catch (error) {
        console.error(
            "College Content API Error:",
            error.response?.data || error.message
        );
        throw error;
    }
};