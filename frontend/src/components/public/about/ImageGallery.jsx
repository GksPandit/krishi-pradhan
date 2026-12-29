import farmer from "../../../assets/about/gallery/gallery_farmer.png";
import vegetables from "../../../assets/about/gallery/gallery_vegetables.png";
import makhana from "../../../assets/about/gallery/gallery_makhana.png";
import cattle from "../../../assets/about/gallery/gallery_cattle.jpg";
import honey from "../../../assets/about/gallery/gallery_honey.jpg";
import grains from "../../../assets/about/gallery/gallery_grains.png";
import SectionHeading from "./SectionHeading";

const photos = [
  { src: farmer, alt: "Farmer holding a basket of fresh vegetables" },
  { src: vegetables, alt: "Broccoli, peas and leafy greens on a wooden table" },
  { src: makhana, alt: "Bowl of popped makhana on a serving board" },
  { src: cattle, alt: "Dairy cattle feeding in a barn", layout: "md:col-span-3 md:aspect-21/10" },
  { src: honey, alt: "Golden honeycomb on a wire frame", layout: "md:col-span-3 md:aspect-21/10" },
  { src: grains, alt: "Open sacks of assorted grains and pulses", layout: "md:col-span-6 md:aspect-22/5" },
];

const ImageGallery = () => (
  <section>
    <SectionHeading label="Visual Story" title="Our Image Gallery" />
    <div className="mt-10 grid gap-4 md:grid-cols-6 lg:mt-16 lg:gap-6">
      {photos.map(({ src, alt, layout = "md:col-span-2" }) => (
        <img key={src} src={src} alt={alt} loading="lazy"
          className={`aspect-8/5 w-full rounded-2xl object-cover ${layout}`} />
      ))}
    </div>
  </section>
);

export default ImageGallery;
