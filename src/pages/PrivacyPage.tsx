import AppearOnScroll from "@/components/animation/AppearOnScroll";
import { Link } from "react-router-dom";

export default function PrivacyPage() {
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
            Privacy Policy
          </h1>
          <p className="text-xs md:text-sm font-mono tracking-[0.15em] text-white/40 uppercase mb-12">
            Last updated: 17 December 2026
          </p>
        </AppearOnScroll>

        <AppearOnScroll variant="fade" delay={0.1}>
          <div className="space-y-6 text-sm md:text-base leading-relaxed text-white/90">
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8 backdrop-blur-sm">
              <p className="text-base md:text-lg text-white font-normal leading-relaxed">
                Oorloff &amp; Sons (Tarik Oorloff, ABN 25 113 407 718) respects your privacy. This policy explains what personal information we collect, how we use it (including how we use AI tools), and how you can access or remove it. We handle personal information in line with the Privacy Act 1988 (Cth) and the Australian Privacy Principles.
              </p>
            </div>

            <div className="space-y-4">
              <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8 backdrop-blur-sm space-y-2.5 transition-colors duration-300 hover:border-white/20">
                <h2 className="font-(family-name:--font-heading) text-2xl md:text-3xl text-white tracking-tight">
                  What we collect
                </h2>
                <p className="text-white/60 text-xs md:text-sm leading-relaxed">
                  Your name, business name, phone, email and business address; information you give us to build your website, such as services, photos and logos; messages you send us; and basic website usage data (pages visited, device type) collected by our website platform. We may also use publicly listed business contact details, for example from Google Maps, to contact businesses about our services. Our website uses cookies and similar tools to work properly and measure visits; you can block or delete cookies in your browser settings. We collect most information directly from you (by phone, email, our website and meetings) or through contractors who call on our behalf. You can ask a general question without giving your name, but we need your details to quote or build a website. We also keep billing records such as invoices and payments; card payments are handled by our payment provider, and we don't see or store full card numbers.
                </p>
              </section>

              <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8 backdrop-blur-sm space-y-2.5 transition-colors duration-300 hover:border-white/20">
                <h2 className="font-(family-name:--font-heading) text-2xl md:text-3xl text-white tracking-tight">
                  How we use it
                </h2>
                <p className="text-white/60 text-xs md:text-sm leading-relaxed">
                  To contact you about our services, book appointments, prepare quotes and previews, build and look after your website, send invoices and improve our services. We do not sell your personal information. Our team and contractors may call businesses on our call lists. If you don't want to hear from us, tell the caller or email us and we will add you to our do-not-contact list. Our callers always say who they're calling on behalf of, and we only call between 9am and 8pm on weekdays and 9am and 5pm on Saturdays (your local time), never on Sundays or national public holidays. Any marketing emails we send will clearly identify us and include an easy way to unsubscribe. We don't use AI or other automated systems to make decisions about you that could significantly affect your rights or interests.
                </p>
              </section>

              <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8 backdrop-blur-sm space-y-2.5 transition-colors duration-300 hover:border-white/20">
                <h2 className="font-(family-name:--font-heading) text-2xl md:text-3xl text-white tracking-tight">
                  Who we share it with
                </h2>
                <p className="text-white/60 text-xs md:text-sm leading-relaxed">
                  Only as needed to do the work, with service providers we use to run the business (website platform, domain registrar, email, AI tools, payment and accounting tools), contractors who help with sales and support and must keep it confidential, and anyone we are required to share it with by law. Some providers, including AI tool providers, may store or process data outside Australia, such as in the United States. We take reasonable steps to make sure they protect it. If we build or host your website, it may collect information from your customers, such as contact form messages. We handle that information only on your behalf to run your website, and you're responsible for having your own privacy policy that covers it.
                </p>
              </section>

              <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8 backdrop-blur-sm space-y-2.5 transition-colors duration-300 hover:border-white/20">
                <h2 className="font-(family-name:--font-heading) text-2xl md:text-3xl text-white tracking-tight">
                  How we use AI
                </h2>
                <p className="text-white/60 text-xs md:text-sm leading-relaxed">
                  We use AI tools in two ways. Call lists: AI helps us research and organise publicly available business information (such as online business directories and listings) into call lists, so we can find local businesses that don't have a website or may need a new one. These lists only contain publicly available business details, and we don't buy personal data lists. Designing your website: when you become a client, AI helps us sort, tidy and format the information you send us (such as your business description, services, prices and opening hours) so your website is easier and faster to design. We only put into AI tools the information needed for the task, we never enter sensitive information, and where possible we use settings that stop providers training their models on our data. A real person reviews all AI-assisted work, and nothing goes live on your website without your approval.
                </p>
              </section>

              <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8 backdrop-blur-sm space-y-2.5 transition-colors duration-300 hover:border-white/20">
                <h2 className="font-(family-name:--font-heading) text-2xl md:text-3xl text-white tracking-tight">
                  Keeping it safe
                </h2>
                <p className="text-white/60 text-xs md:text-sm leading-relaxed">
                  We store information using reputable, password-protected services and take reasonable steps to protect it from misuse, loss and unauthorised access. We keep it only as long as we need it or the law requires (for example, tax records), then delete or de-identify it. If a data breach is likely to cause you serious harm, we'll tell you and, where required, the Office of the Australian Information Commissioner.
                </p>
              </section>

              <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8 backdrop-blur-sm space-y-2.5 transition-colors duration-300 hover:border-white/20">
                <h2 className="font-(family-name:--font-heading) text-2xl md:text-3xl text-white tracking-tight">
                  Access and corrections
                </h2>
                <p className="text-white/60 text-xs md:text-sm leading-relaxed">
                  Contact us at any time to see or correct the information we hold about you, or to have your details removed from our call lists and records (unless the law requires us to keep them). We will respond within 30 days. Our services are for businesses, and we don't knowingly collect information from anyone under 18. We may update this policy from time to time; the latest version is always on this page, with the date it was last updated.
                </p>
              </section>

              <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8 backdrop-blur-sm space-y-2.5 transition-colors duration-300 hover:border-white/20">
                <h2 className="font-(family-name:--font-heading) text-2xl md:text-3xl text-white tracking-tight">
                  Complaints
                </h2>
                <p className="text-white/60 text-xs md:text-sm leading-relaxed">
                  Email{" "}
                  <a href="mailto:tarik@oorloffandsons.com" className="text-white font-medium underline underline-offset-4 hover:text-white/80 transition-colors">
                    tarik@oorloffandsons.com
                  </a>
                  . If you're not satisfied with our response, contact the Office of the Australian Information Commissioner at{" "}
                  <a href="https://www.oaic.gov.au" target="_blank" rel="noopener noreferrer" className="text-white font-medium underline underline-offset-4 hover:text-white/80 transition-colors">
                    oaic.gov.au
                  </a>
                  .
                </p>
              </section>
            </div>
          </div>
        </AppearOnScroll>
      </div>
    </div>
  );
}
