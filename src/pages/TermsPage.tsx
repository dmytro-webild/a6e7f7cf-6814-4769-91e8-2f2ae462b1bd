import AppearOnScroll from "@/components/animation/AppearOnScroll";
import { Link } from "react-router-dom";

export default function TermsPage() {
  return (
    <div className="min-h-svh bg-black text-white py-24 md:py-36 px-6 md:px-12">
      <div className="mx-auto max-w-4xl">
        <AppearOnScroll variant="slide-up">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-xs font-mono uppercase tracking-wider text-white/80 hover:bg-white/10 hover:text-white transition-colors mb-10"
          >
            ← Back to Home
          </Link>
          <p className="text-xs uppercase tracking-[0.25em] text-white/50 mb-3">Legal</p>
          <h1 className="font-(family-name:--font-heading) text-platinum text-[clamp(2.75rem,6vw,5.5rem)] leading-[0.95] tracking-tight mb-3">
            Terms &amp; Conditions
          </h1>
          <p className="text-xs md:text-sm font-mono tracking-[0.15em] text-white/40 uppercase mb-12">
            Last updated: 8 December 2026
          </p>
        </AppearOnScroll>

        <AppearOnScroll variant="fade" delay={0.1}>
          <div className="space-y-6 text-sm md:text-base leading-relaxed text-white/90">
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8 backdrop-blur-sm">
              <p className="text-base md:text-lg text-white font-normal leading-relaxed">
                Welcome to Oorloff &amp; Son (Tarik Oorloff trading as Oorloff &amp; Son, ABN 25 113 407 718). By accessing our website or engaging our services, you agree to these Terms &amp; Conditions.
              </p>
            </div>

            <div className="space-y-4">
              <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8 backdrop-blur-sm space-y-2.5 transition-colors duration-300 hover:border-white/20">
                <h2 className="font-(family-name:--font-heading) text-2xl md:text-3xl text-white tracking-tight">
                  Services Offered
                </h2>
                <p className="text-white/60 text-xs md:text-sm leading-relaxed">
                  We provide custom website design, development, domain registration, SSL security, hosting setup, local SEO optimization, and ongoing support services tailored for local businesses across Australia.
                </p>
              </section>

              <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8 backdrop-blur-sm space-y-2.5 transition-colors duration-300 hover:border-white/20">
                <h2 className="font-(family-name:--font-heading) text-2xl md:text-3xl text-white tracking-tight">
                  Client Responsibilities
                </h2>
                <p className="text-white/60 text-xs md:text-sm leading-relaxed">
                  Clients are responsible for providing accurate business information, text content, logos, and photos required for site implementation in a timely manner.
                </p>
              </section>

              <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8 backdrop-blur-sm space-y-2.5 transition-colors duration-300 hover:border-white/20">
                <h2 className="font-(family-name:--font-heading) text-2xl md:text-3xl text-white tracking-tight">
                  Intellectual Property
                </h2>
                <p className="text-white/60 text-xs md:text-sm leading-relaxed">
                  Upon final payment, full rights and ownership of the completed website content and assets are transferred to the client.
                </p>
              </section>

              <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8 backdrop-blur-sm space-y-2.5 transition-colors duration-300 hover:border-white/20">
                <h2 className="font-(family-name:--font-heading) text-2xl md:text-3xl text-white tracking-tight">
                  Contact &amp; Inquiries
                </h2>
                <p className="text-white/60 text-xs md:text-sm leading-relaxed">
                  For any questions regarding these terms, please contact Tarik Oorloff directly at{" "}
                  <a href="mailto:tarikoorloff1@gmail.com" className="text-white font-medium underline underline-offset-4 hover:text-white/80 transition-colors">
                    tarikoorloff1@gmail.com
                  </a>{" "}
                  or call 0434 193 043.
                </p>
              </section>
            </div>
          </div>
        </AppearOnScroll>
      </div>
    </div>
  );
}
