import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Welcome from "@/components/Welcome";
import Spectrum from "@/components/Spectrum";
import Tracks from "@/components/Tracks";
import Attend from "@/components/Attend";
import Speakers from "@/components/Speakers";
import Champions from "@/components/Champions";
import Recap from "@/components/Recap";
import Partners from "@/components/Partners";
import WhyPartner from "@/components/WhyPartner";
import Location from "@/components/Location";
import Footer from "@/components/Footer";

// Landing flow: sell the 5th edition first (what it is, the day, who's in the room),
// then prove it with the 4th edition (speakers, champions, recap, partners),
// then the partner pitch and the final register CTA.
export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Stats caption="The 4th edition in numbers" />
        <Welcome />
        <Spectrum />
        <Tracks />
        <Attend />
        <Speakers />
        <Champions />
        <Recap />
        <Partners />
        <WhyPartner />
        <Location />
      </main>
      <Footer />
    </>
  );
}
