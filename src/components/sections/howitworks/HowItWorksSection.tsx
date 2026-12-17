import { motion, useReducedMotion } from "motion/react";
import MarkerText from "@/components/kit/MarkerText";
import { ArrowUpRight } from "lucide-react";

type Step = {
  step: string;
  title: string;
  description: string;
};

const STEPS: Step[] = [
  {
    step: "01",
    title: "Quick chat",
    description: "Tell us about your business, your goals, and any style preferences.",
  },
  {
    step: "02",
    title: "We design",
    description: "A custom site built around your business, optimized for speed and conversion.",
  },
  {
    step: "03",
    title: "You approve",
    description: "Request changes until you're 100% happy with the look and feel.",
  },
  {
    step: "04",
    title: "We launch and look after it",
    description: "Domain, hosting, SSL and small ongoing updates completely handled.",
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function HowItWorksSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section aria-label="How it works" className="relative bg-black px-6 py-28 text-white md:px-12 md:py-40">
      <div className="mx-auto flex max-w-6xl flex-col gap-14 md:gap-20">
        <div className="flex flex-col gap-6 md:max-w-3xl">
          <p className="text-xs uppercase tracking-[0.25em] text-white/50">Process</p>
          <MarkerText as="h2" className="text-platinum font-(family-name:--font-heading) text-[clamp(3rem,7vw,7rem)] leading-[0.9] tracking-tight">
            How it works
          </MarkerText>
          <p className="max-w-xl text-base text-white/60 md:text-lg">
            From initial chat to live site, four simple steps to get your business online.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <motion.div
              key={s.step}
              initial={reduceMotion ? false : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-5%" }}
              transition={{ duration: 0.8, ease, delay: i * 0.1 }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8 transition-colors duration-500 hover:border-white/25 hover:bg-white/[0.05]"
            >
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.06)_1px,transparent_1.5px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]" />
              <div className="relative z-10">
                <span className="font-mono text-xs tracking-[0.2em] text-white/40 block mb-6">{s.step}</span>
                <h3 className="font-(family-name:--font-heading) text-2xl md:text-3xl font-normal leading-tight mb-3 text-white">
                  {s.title}
                </h3>
                <p className="text-sm md:text-base text-white/60 leading-relaxed">{s.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease }}
          className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8 transition-colors duration-500 hover:border-white/25 hover:bg-white/[0.05] flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left"
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.06)_1px,transparent_1.5px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]" />
          <div className="relative z-10 flex flex-col gap-1">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/40">Website bargain</p>
            <p className="font-(family-name:--font-heading) text-xl md:text-2xl font-normal text-white">
              Website bargain: websites from $449 + $49/month care plan
            </p>
          </div>
          <a
            href="https://pricing.oorloffandsons.com"
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-10 group/btn inline-flex shrink-0 items-center gap-2 rounded-full border border-white/20 bg-white px-6 py-3 text-sm font-medium text-black transition-transform duration-300 hover:scale-[1.04] cursor-pointer"
          >
            <span>See pricing</span>
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
