import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Welcome from "@/components/Welcome";
import Tracks from "@/components/Tracks";
import Attend from "@/components/Attend";
import Speakers from "@/components/Speakers";
import Champions from "@/components/Champions";
import Partners from "@/components/Partners";
import { SHOW_CHAMPIONS } from "@/lib/content";
import Location from "@/components/Location";
import Footer from "@/components/Footer";
import IntroLoader from "@/components/IntroLoader";

// Landing flow: sell the 5th edition first (what it is, the day, who's in the room),
// then prove it with the 4th edition (speakers, champions, recap, partners),
// then the partner pitch and the final register CTA.
export default function Home() {
  return (
    <>
      <IntroLoader />
      <Nav />
      <main>
        <Hero />
        <Stats caption="The 4th edition in numbers" />
        <Welcome />
        <Tracks />
        <Attend />
        <Speakers />
        {SHOW_CHAMPIONS ? <Champions /> : null}
        <Partners />
        <Location />
      </main>
      <Footer />
    </>
  );
}
