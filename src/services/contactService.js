
import api from "@/lib/axios";

export const submitContactEnquiry = async (formData) => {
  const response = await api.post("/api/contact", formData);

  if (!response.data?.success) {
    throw new Error(
      response.data?.message || "Failed to submit enquiry."
    );
  }

  return response.data;
};
