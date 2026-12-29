import AboutHero from "../../components/about/AboutHero";
import WhoWeAre from "../../components/about/WhoWeAre";
import JourneyTimeline from "../../components/about/JourneyTimeline";
import MissionVision from "../../components/about/MissionVision";
import WhyChooseUs from "../../components/about/WhyChooseUs";
import OurValues from "../../components/about/OurValues";
import CompanySnapshot from "../../components/about/CompanySnapshot";
import ImageGallery from "../../components/about/ImageGallery";
import AboutCTA from "../../components/about/AboutCTA";

const About = () => (
  <main className="text-[#11291c] [--mint:#f2ffe9] [--leaf:#387542] [--copy:#465b50]">
    <title>About Us | Krishi Pradhan Bharat</title>
    <AboutHero />
    <div className="mx-auto grid w-[89%] max-w-7xl gap-16 py-16 md:gap-28 lg:gap-40 lg:pt-20 lg:pb-28">
      <WhoWeAre />
      <JourneyTimeline />
      <MissionVision />
      <WhyChooseUs />
      <OurValues />
    </div>
    <div className="bg-(--mint) py-16 lg:py-28">
      <div className="mx-auto grid w-[89%] max-w-[75.5rem] gap-20 lg:gap-28">
        <CompanySnapshot />
        <ImageGallery />
      </div>
    </div>
    <AboutCTA />
  </main>
);

export default About;
