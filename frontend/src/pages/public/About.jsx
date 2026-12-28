import AboutHero from "../../components/public/about/AboutHero";
import WhoWeAre from "../../components/public/about/WhoWeAre";
import JourneyTimeline from "../../components/public/about/JourneyTimeline";
import MissionVision from "../../components/public/about/MissionVision";
import WhyChooseUs from "../../components/public/about/WhyChooseUs";
import OurValues from "../../components/public/about/OurValues";
import CompanySnapshot from "../../components/public/about/CompanySnapshot";
import ImageGallery from "../../components/public/about/ImageGallery";
import AboutCTA from "../../components/public/about/AboutCTA";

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
