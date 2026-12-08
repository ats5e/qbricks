import { VideoResourcePage } from "@/components/resources/VideoResourcePage";
import { QBricksText } from "@/components/ui/QBricksText";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "10 reasons why QBricks (video)",
  description:
    "Ten reasons to use QBricks, in one short video. It runs your data pipelines on EOS, our own engine, which needs significantly less compute than a cluster.",
  path: "/resources/10-reasons-why",
  absolute: true,
});

export default function TenReasonsWhyPage() {
  return (
    <VideoResourcePage
      title={<>10 reasons why <QBricksText />.</>}
      description={<>Ten reasons to use <QBricksText />, in one short video. It runs your data pipelines on EOS, our own engine, which needs significantly less compute than a cluster.</>}
      playerSrc="https://player.mux.com/oDXZTXbzTpzcA28orBxyGhTJxouFBatpFta3nl023aYs?metadata-video-title=QBricks+Ten+Reasons+Why&video-title=QBricks+Ten+Reasons+Why"
      posterAlt="10 reasons why QBricks video cover"
      posterSrc="/assets/brand/poster-10-reasons.webp"
      videoTitle="10 reasons why QBricks"
    />
  );
}
