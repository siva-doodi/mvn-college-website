
import { AlumniSection } from "@/components";
import { getListing } from "@/services/listingService";

export default async function AlumniPage() {
  let alumniList = [];

  try {
    alumniList = await getListing("alumni-list");
  } catch (error) {
    console.error("Alumni API Error:", error);
  }

  return (
    <AlumniSection
      alumni={alumniList}
      showViewAll={false}
    />
  );
}
