import MarkerText from "@/components/kit/MarkerText";
import CardWheelSlider, { type CardWheelSliderItem } from "@/components/animation/CardWheelSlider";

type MoreStylesSectionProps = {
  label?: string;
  title?: string;
  subtitle?: string;
  items?: CardWheelSliderItem[];
};

const DEFAULT_ITEMS: CardWheelSliderItem[] = [
  {
    title: "Watchmaker Style",
    imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/watch-maison.jpg?_wi=1",
    videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/watch-maison.mp4#_wi=1",
  },
  {
    title: "Garage & Auto Style",
    imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/car-showroom.jpg?_wi=1",
    videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/car-showroom.mp4#_wi=1",
  },
  {
    title: "Cafe & Drinks Style",
    imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/prebiotic-soda.jpg?_wi=1",
    videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/prebiotic-soda.mp4#_wi=1",
  },
  {
    title: "Craft Store Style",
    imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/craft-soda.jpg?_wi=1",
    videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/craft-soda.mp4#_wi=1",
  },
  {
    title: "Salon & Hotel Style",
    imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/seaside-hotel.jpg?_wi=1",
    videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/seaside-hotel.mp4#_wi=1",
  },
  {
    title: "Tradie & Service Style",
    imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/saas-product.jpg?_wi=1",
    videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/saas-product.mp4#_wi=1",
  },
  {
    title: "Restaurant Style",
    imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/burger-restaurant.jpg?_wi=1",
    videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/burger-restaurant.mp4#_wi=1",
  },
];

export default function MoreStylesSection({
  label = "More styles",
  title = "More styles",
  subtitle = "Swipe through more website templates for local businesses.",
  items = DEFAULT_ITEMS,
}: MoreStylesSectionProps) {
  return (
    <section className="relative overflow-hidden bg-black py-28 text-white md:py-40" aria-label={title}>
      <div className="mx-auto mb-8 flex max-w-[70em] flex-col gap-4 px-6 md:mb-12 md:px-[10vw] md:max-w-none">
        <p className="text-xs uppercase tracking-[0.25em] text-white/50">{label}</p>
        <MarkerText as="h2" className="text-platinum font-[family-name:var(--font-heading)] text-2xl md:text-3xl leading-[0.9] tracking-tight">
          {title}
        </MarkerText>
        <p className="max-w-md text-base text-white/60 md:text-lg">{subtitle}</p>
      </div>

      <CardWheelSlider items={items} showDescription={false} />
    </section>
  );
}
