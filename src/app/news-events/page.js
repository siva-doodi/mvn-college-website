
import { NewsEvents } from "@/components";
import { getListing } from "@/services/listingService";

export default async function NewsEventPage() {
  let newsEvents = [];

  try {
    newsEvents = await getListing("news-list");
  } catch (error) {
    console.error("News & Events API Error:", error);
  }

  return (
    <>
      <NewsEvents items={newsEvents} showViewAll={false} />
    </>
  );
}
