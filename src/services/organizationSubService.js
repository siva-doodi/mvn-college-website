import api from "@/lib/axios";

export const getOrganizationSubBySlug = async (slug) => {
    if (!slug) {
        throw new Error("Organization slug is required");
    }

    const response = await api.get(
        `/api/organization-sub/${encodeURIComponent(slug)}`
    );

    return response.data.data;
};