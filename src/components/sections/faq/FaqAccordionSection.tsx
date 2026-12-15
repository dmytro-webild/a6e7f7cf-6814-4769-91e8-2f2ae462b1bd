import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import MarkerText from "@/components/kit/MarkerText";
import { Plus } from "lucide-react";

type FaqItem = {
  question: string;
  answer: string;
};

const FAQS: FaqItem[] = [
  {
    question: "How much does a website cost?",
    answer:
      "Starter websites are $500 to $700 and Business websites are $800 to $1,000, one-off, plus the $49/month care plan. Our first few clients get the launch price of $499.",
  },
  {
    question: "What does the $49 a month cover?",
    answer:
      "Keeping your site online and secure, plus small changes like new prices, hours, photos.",
  },
  {
    question: "How long does it take to launch?",
    answer:
      "Most websites are handed over ready to go within 1 to 2 weeks after receiving your content and details.",
  },
  {
    question: "Do I own my domain and website?",
    answer:
      "Yes, absolutely. You retain 100% ownership of your domain, content, and brand assets.",
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function FaqAccordionSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reduceMotion = useReducedMotion();

  const toggleIndex = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section aria-label="Frequently Asked Questions" className="relative bg-black px-6 py-28 text-white md:px-12 md:py-40">
      <div className="mx-auto flex max-w-6xl flex-col gap-14 md:gap-20">
        <div className="flex flex-col gap-6 md:max-w-3xl">
          <p className="text-xs uppercase tracking-[0.25em] text-white/50">FAQ</p>
          <MarkerText as="h2" className="text-platinum font-(family-name:--font-heading) text-[clamp(3rem,7vw,7rem)] leading-[0.9] tracking-tight">
            Frequently asked questions
          </MarkerText>
          <p className="max-w-xl text-base text-white/60 md:text-lg">
            Everything you need to know about getting your local business online with us.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                key={faq.question}
                initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-5%" }}
                transition={{ duration: 0.6, ease, delay: index * 0.08 }}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition-colors duration-500 hover:border-white/25 hover:bg-white/[0.05]"
              >
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.04)_1px,transparent_1.5px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]" />
                <button
                  type="button"
                  onClick={() => toggleIndex(index)}
                  aria-expanded={isOpen}
                  className="relative z-10 flex w-full cursor-pointer items-center justify-between gap-6 p-6 md:p-8 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
                >
                  <span className="font-(family-name:--font-heading) text-xl md:text-2xl font-normal text-white pr-4 leading-snug">
                    {faq.question}
                  </span>
                  <div className="flex shrink-0 items-center justify-center size-10 rounded-full border border-white/15 bg-white/5 text-white transition-transform duration-300 group-hover:border-white/30">
                    <Plus
                      className={`size-5 text-white transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
                    />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="relative z-10 overflow-hidden"
                    >
                      <div className="border-t border-white/10 px-6 pb-6 pt-5 md:px-8 md:pb-8 md:pt-6">
                        <p className="text-sm md:text-base text-white/60 leading-relaxed max-w-3xl">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
