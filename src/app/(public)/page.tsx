import { Contact } from "@/components/home/Contact";
import { Hero } from "@/components/home/Hero";
import { LotHighlights } from "@/components/home/LotHighlights";
import { Services } from "@/components/home/Services";
import { TrackAndFaq } from "@/components/home/TrackAndFaq";
import { getPublishedLots } from "@/services/lots";

export const revalidate = 60; // data lot bersifat publik, aman di-cache

export default async function HomePage() {
  const lots = await getPublishedLots(3);
  const liveLot = lots.find((l) => l.status === "open") ?? lots[0];

  return (
    <>
      <Hero lot={liveLot} />
      <Services />
      {/* <LotHighlights lots={lots} /> */}
      {/* <TrackAndFaq /> */}
      <Contact />
    </>
  );
}
