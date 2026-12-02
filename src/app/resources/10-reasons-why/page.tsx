import { VideoResourcePage } from "@/components/resources/VideoResourcePage";
import { QBricksText } from "@/components/ui/QBricksText";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "10 reasons why QBricks (video)",
  description:
    "Ten reasons to use QBricks, the streaming data management platform that turns the data in your systems of record into governed data products for AI, in hours, not months of waiting on pipelines, on far less compute.",
  path: "/resources/10-reasons-why",
  absolute: true,
});

export default function TenReasonsWhyPage() {
  return (
    <VideoResourcePage
      title={<>10 reasons why <QBricksText /></>}
      description={<>Ten reasons to use <QBricksText />, the streaming data management platform that turns the data in your systems of record into governed data products for AI, in hours, not months of waiting on pipelines, on far less compute.</>}
      playerSrc="https://player.mux.com/oDXZTXbzTpzcA28orBxyGhTJxouFBatpFta3nl023aYs?metadata-video-title=QBricks+Ten+Reasons+Why&video-title=QBricks+Ten+Reasons+Why"
      posterAlt="10 reasons why QBricks video cover"
      posterSrc="/assets/brand/poster-10-reasons.webp"
      videoTitle="10 reasons why QBricks"
    />
  );
}
