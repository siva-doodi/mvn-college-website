
import api from "@/lib/axios";

export const getContentBySlug = async (endpoint, slug) => {
  try {
    const response = await api.get(
      `/api/${endpoint}/${encodeURIComponent(slug)}`
    );

    if (!response.data.success) {
      throw new Error(
        response.data.message || "Failed to fetch content"
      );
    }

    return response.data.data;
  } catch (error) {
    if (error.response?.status === 404) {
      return null;
    }

    console.error(
      "Content API Error:",
      error.response?.data || error.message
    );

    throw error;
  }
};
