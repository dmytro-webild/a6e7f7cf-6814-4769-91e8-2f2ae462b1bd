import Reveal from "@/components/kit/Reveal";

type Chapter = { index: string; title: string; description?: string; from: number; to: number; align: "left" | "right" | "center" };

type HeroScreenWellProps = {
  brand?: string;
  screens?: string[];
  intro?: { title: string; description: string };
  chapters?: Chapter[];
  length?: number;
  scrollHint?: string;
  interactionHint?: string;
};

const HERO_BG_IMAGE = "https://storage.googleapis.com/webild/users/user_3Mm2znDqcOnmWNNsayzwhIwcnAa/uploaded-1796630231260-d6mmemww.jpg";

export default function HeroScreenWell({
  brand = "Oorloff & Son",
  intro = {
    title: "Oorloff & Son",
    description: "A father-and-son web studio in Melbourne (Dad has 14 years as a software engineer) building websites for local businesses like cafes, garages, tradies and salons, handed over ready to go.",
  },
}: HeroScreenWellProps) {
  return (
    <section className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-black px-6 py-32 text-center" aria-label={intro.title}>
      {/* Background Image */}
      <img
        src={HERO_BG_IMAGE}
        alt="Dual desktop monitors and laptop showing web designs on a dark desk with blue lighting"
        className="absolute inset-0 size-full object-cover object-center pointer-events-none"
      />

      {/* Dark Overlay for Text Readability */}
      <div className="absolute inset-0 bg-black/75 backdrop-blur-[1px] pointer-events-none" />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center gap-6">
        <Reveal variant="fade" delay={0.1}>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-white/70">
            {brand}
          </p>
        </Reveal>

        <Reveal variant="blur" delay={0.2}>
          <h1 className="text-platinum font-(family-name:--font-heading) text-[clamp(3.5rem,10vw,7.5rem)] leading-[0.92] tracking-tight drop-shadow-2xl">
            {intro.title}
          </h1>
        </Reveal>

        <Reveal variant="up" delay={0.35}>
          <p className="max-w-2xl text-base text-white/80 md:text-xl leading-relaxed font-sans">
            {intro.description}
          </p>
        </Reveal>

        <Reveal variant="up" delay={0.5}>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
            <a href="#services" className="btn-primary">
              What we do
            </a>
            <a href="#contact" className="btn-secondary">
              Contact us
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
