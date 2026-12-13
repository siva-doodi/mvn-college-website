
import { getListing } from "@/services/listingService";
import { Banner, AdministrationSection } from "@/components";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function GoverningBodyPage() {
  let members = [];

  try {
    members = await getListing("organization-list", {
      administration: "Governing Body",
    });

    console.log("LIVE GOVERNING BODY DATA:", members);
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
