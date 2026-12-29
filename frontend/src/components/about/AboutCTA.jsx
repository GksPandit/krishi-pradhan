const email = "mailto:krishipradhanbharatpvtltd@gmail.com";

const AboutCTA = () => (
  <section className="mx-auto my-16 w-[89%] max-w-[75.5rem] rounded-3xl bg-(--leaf) px-5 py-12 text-center text-white shadow-xl lg:mt-28 lg:mb-20 lg:py-20">
    <h2 className="text-3xl font-bold tracking-tight lg:text-5xl">Let&apos;s Grow Together</h2>
    <div className="mx-auto mt-5 max-w-[50rem] leading-relaxed text-white/90 lg:text-lg">
      <p lang="hi" className="lg:text-xl lg:leading-8">चाहे आप एक विश्वसनीय कृषि आपूर्तिकर्ता या दीर्घकालिक सोर्सिंग भागीदार की तलाश कर रहे हों, कृषि प्रधान भारत प्रीमियम-ग्रेड उपज के साथ आपके व्यवसाय का समर्थन करने के लिए तैयार है।</p>
      <p>Whether you&apos;re looking for a reliable agricultural supplier or a long-term sourcing partner, Krishi Pradhan Bharat is ready to support your business with premium-grade produce.</p>
    </div>
    <div className="mt-8 flex flex-col justify-center gap-5 font-bold sm:flex-row">
      <a href={email} className="rounded-full bg-white px-8 py-3.5 text-(--leaf) hover:bg-(--mint) focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-white">
        Contact Us
      </a>
      <a href={`${email}?subject=Request%20a%20Quote`} className="rounded-full border-2 px-8 py-3 hover:bg-white/10 focus-visible:outline-3 focus-visible:outline-offset-4">
        Request a Quote
      </a>
    </div>
  </section>
);

export default AboutCTA;
