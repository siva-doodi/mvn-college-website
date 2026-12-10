
import { getListing } from "@/services/listingService";
import { Banner,AdministrationSection } from "@/components";


export default async function AcademicCouncilPage() {
  let members = [];

  try {
    members = await getListing("organization-list", {
      administration: "Academic Council",
    });
  } catch (error) {
    console.error("Governing Body API Error:", error);
  }

  return (
    <main className="min-h-screen bg-background">
      <Banner />

      <AdministrationSection members={members} />
    </main>
  );
}
