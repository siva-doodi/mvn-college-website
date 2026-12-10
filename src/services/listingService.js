
import api from "@/lib/axios";

export const getListing = async (endpoint, params = {}) => {
  try {
    const response = await api.get(`/api/${endpoint}`, {
      params,
    });

    if (!response.data?.success) {
      throw new Error(
        response.data?.message || "Failed to fetch listing"
      );
    }

    return response.data.data || [];
  } catch (error) {
    console.error("Listing API Error:", {
      endpoint,
      message: error.message,
      status: error.response?.status,
      response: error.response?.data,
      url: error.config?.url,
      baseURL: error.config?.baseURL,
    });

    throw error;
  }
};
