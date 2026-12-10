import api from "@/lib/axios";

export const getOrganizationDetailsBySlug = async (slug) => {
    if (!slug) {
        throw new Error("Organization slug is required");
    }

    const response = await api.get(
        `/api/website/organizations/${encodeURIComponent(slug)}`
    );

    if (!response.data?.success) {
        return [];
    }

    return response.data.data || [];
};