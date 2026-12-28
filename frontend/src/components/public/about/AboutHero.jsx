import field from "../../../assets/about/hero-bg.jpg";

const AboutHero = () => (
  <section className="relative isolate grid min-h-[min(70vh,44rem)] place-items-center px-5 pt-24 pb-14 text-center text-white lg:pt-40 lg:pb-20">
    <img
      src={field}
      alt=""
      fetchPriority="high"
      className="absolute inset-0 -z-20 size-full object-cover object-[center_51%]"
    />
    <div className="absolute inset-0 -z-10 bg-[#31493f]/65" />
    <div className="max-w-3xl">
      <p className="mx-auto max-w-xs text-sm font-bold uppercase text-[#ffca52]">
        Connecting India&apos;s farms to global markets
      </p>
      <h1 className="mt-5 text-3xl font-bold tracking-tight lg:text-[2.5rem]">
        <span lang="hi" className="block text-5xl leading-tight lg:text-7xl">हमारी यात्रा</span>
        Our Journey
      </h1>
      <p lang="hi" className="mt-7 leading-relaxed lg:text-lg lg:leading-8">
        भारत की उपजाऊ भूमि से लेकर वैश्विक बाजारों तक, कृषि प्रधान भारत किसानों को सशक्त बनाते हुए और स्थायी साझेदारी का निर्माण करते हुए प्रीमियम गुणवत्ता वाले कृषि उत्पाद प्रदान करने के लिए प्रतिबद्ध है।
      </p>
      <p className="mt-6 leading-relaxed lg:text-lg">
        From the fertile lands of India to global markets, Krishi Pradhan Bharat is committed to delivering premium-quality agricultural products while empowering farmers and building sustainable partnerships.
      </p>
      <a href="#story" className="mt-9 inline-block rounded-full bg-(--leaf) px-8 py-3.5 font-semibold hover:bg-primary focus-visible:outline-3 focus-visible:outline-offset-4">
        Explore Our Story
      </a>
    </div>
  </section>
);

export default AboutHero;
