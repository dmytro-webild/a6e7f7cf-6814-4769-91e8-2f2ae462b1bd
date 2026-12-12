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
            Last updated: 12 December 2026
          </p>
        </AppearOnScroll>

        <AppearOnScroll variant="fade" delay={0.1}>
          <div className="space-y-6 text-sm md:text-base leading-relaxed text-white/90">
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8 backdrop-blur-sm">
              <p className="text-base md:text-lg text-white font-normal leading-relaxed">
                These terms apply when you use this website or engage Oorloff &amp; Sons to build or look after a website. Oorloff &amp; Sons is operated by Tarik Oorloff, ABN 25 113 407 718 (&quot;we&quot;, &quot;us&quot;). By accepting a quote or paying an invoice, you agree to these terms. If a written quote conflicts with these terms, the quote applies to that project.
              </p>
            </div>

            <div className="space-y-4">
              <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8 backdrop-blur-sm space-y-2.5 transition-colors duration-300 hover:border-white/20">
                <h2 className="font-(family-name:--font-heading) text-2xl md:text-3xl text-white tracking-tight">
                  1. Quotes
                </h2>
                <p className="text-white/60 text-xs md:text-sm leading-relaxed">
                  Quotes are valid for 30 days and cover only the work listed. Extra work is quoted before we start it.
                </p>
              </section>

              <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8 backdrop-blur-sm space-y-2.5 transition-colors duration-300 hover:border-white/20">
                <h2 className="font-(family-name:--font-heading) text-2xl md:text-3xl text-white tracking-tight">
                  2. Free previews
                </h2>
                <p className="text-white/60 text-xs md:text-sm leading-relaxed">
                  We may build a free preview of your website. You&apos;re under no obligation to buy it, and if you don&apos;t go ahead we won&apos;t publish it.
                </p>
              </section>

              <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8 backdrop-blur-sm space-y-2.5 transition-colors duration-300 hover:border-white/20">
                <h2 className="font-(family-name:--font-heading) text-2xl md:text-3xl text-white tracking-tight">
                  3. Payment
                </h2>
                <p className="text-white/60 text-xs md:text-sm leading-relaxed">
                  Website builds are paid in full before the site goes live. Invoices are due within 7 days. Monthly hosting and care plan fees are charged in advance. If a payment is more than 14 days overdue, we may pause hosting or work until it is paid. All prices are in Australian dollars. We are not registered for GST, so our prices do not include GST. Third-party costs such as domain renewals, email accounts and paid add-ons are passed on at cost unless your quote includes them. Before pausing or ending services for non-payment or a serious breach of these terms, we will tell you in writing and give you a reasonable chance to fix it.
                </p>
              </section>

              <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8 backdrop-blur-sm space-y-2.5 transition-colors duration-300 hover:border-white/20">
                <h2 className="font-(family-name:--font-heading) text-2xl md:text-3xl text-white tracking-tight">
                  4. Your content
                </h2>
                <p className="text-white/60 text-xs md:text-sm leading-relaxed">
                  You are responsible for the text, photos and logos you give us and confirm you have the right to use them. Stock images we supply are used under the provider&apos;s licence. You must not ask us to publish anything unlawful, misleading or that infringes someone&apos;s rights, and we may refuse or remove that material. You are responsible for your own legal obligations on your website, such as your own privacy policy and the claims you make about your products or services.
                </p>
              </section>

              <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8 backdrop-blur-sm space-y-2.5 transition-colors duration-300 hover:border-white/20">
                <h2 className="font-(family-name:--font-heading) text-2xl md:text-3xl text-white tracking-tight">
                  5. Changes
                </h2>
                <p className="text-white/60 text-xs md:text-sm leading-relaxed">
                  Each build includes 2 rounds of changes before launch. Further changes are quoted first.
                </p>
              </section>

              <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8 backdrop-blur-sm space-y-2.5 transition-colors duration-300 hover:border-white/20">
                <h2 className="font-(family-name:--font-heading) text-2xl md:text-3xl text-white tracking-tight">
                  6. Ownership
                </h2>
                <p className="text-white/60 text-xs md:text-sm leading-relaxed">
                  Once you have paid in full, the content of your website is yours. Where possible your domain is registered in your name, and if you end your care plan we will help you transfer it. We keep ownership of our own templates, layouts, tools and know-how, and you get a licence to use them as part of your website. If your care plan ends, domain renewals become your responsibility.
                </p>
              </section>

              <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8 backdrop-blur-sm space-y-2.5 transition-colors duration-300 hover:border-white/20">
                <h2 className="font-(family-name:--font-heading) text-2xl md:text-3xl text-white tracking-tight">
                  7. Hosting and care plans
                </h2>
                <p className="text-white/60 text-xs md:text-sm leading-relaxed">
                  Care plans run month to month and can be cancelled with 30 days&apos; written notice. We aim to keep your site online but can&apos;t guarantee uninterrupted service from third-party hosting providers. We may change care plan prices with at least 30 days&apos; written notice, and you can cancel before the new price applies.
                </p>
              </section>

              <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8 backdrop-blur-sm space-y-2.5 transition-colors duration-300 hover:border-white/20">
                <h2 className="font-(family-name:--font-heading) text-2xl md:text-3xl text-white tracking-tight">
                  8. Third-party services
                </h2>
                <p className="text-white/60 text-xs md:text-sm leading-relaxed">
                  Your site may rely on services run by others (website platform, domain registrar, email provider, Google Business Profile). Their terms apply, and we are not responsible for their outages or changes. We are also not responsible for delays caused by events outside our reasonable control, such as outages, natural disasters or illness.
                </p>
              </section>

              <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8 backdrop-blur-sm space-y-2.5 transition-colors duration-300 hover:border-white/20">
                <h2 className="font-(family-name:--font-heading) text-2xl md:text-3xl text-white tracking-tight">
                  9. Our liability
                </h2>
                <p className="text-white/60 text-xs md:text-sm leading-relaxed">
                  Nothing in these terms excludes your rights under the Australian Consumer Law. Otherwise, to the extent the law allows, our total liability for any claim is limited to the amount you paid us for that work, and we are not liable for indirect losses such as lost profits. If we fail to meet a consumer guarantee and the law lets us limit our liability, we limit it to supplying the services again or paying the cost of having them supplied again.
                </p>
              </section>

              <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8 backdrop-blur-sm space-y-2.5 transition-colors duration-300 hover:border-white/20">
                <h2 className="font-(family-name:--font-heading) text-2xl md:text-3xl text-white tracking-tight">
                  10. Cancelling a project
                </h2>
                <p className="text-white/60 text-xs md:text-sm leading-relaxed">
                  You can cancel before launch by telling us in writing. You pay only for work already completed.
                </p>
              </section>

              <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8 backdrop-blur-sm space-y-2.5 transition-colors duration-300 hover:border-white/20">
                <h2 className="font-(family-name:--font-heading) text-2xl md:text-3xl text-white tracking-tight">
                  11. Portfolio
                </h2>
                <p className="text-white/60 text-xs md:text-sm leading-relaxed">
                  We may show your website in our portfolio unless you ask us not to.
                </p>
              </section>

              <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8 backdrop-blur-sm space-y-2.5 transition-colors duration-300 hover:border-white/20">
                <h2 className="font-(family-name:--font-heading) text-2xl md:text-3xl text-white tracking-tight">
                  12. General
                </h2>
                <p className="text-white/60 text-xs md:text-sm leading-relaxed">
                  These terms are governed by the laws of Victoria, Australia. We may update them from time to time; the version on this website applies to new work. If you are unhappy, tell us in writing and we will both try in good faith to resolve it within 14 days, then try mediation before going to court. We may send quotes, invoices and notices by email. Information on this website is general, its designs and content belong to us, and we are not responsible for third-party websites we link to. If any part of these terms can&apos;t be enforced, the rest still applies.
                </p>
              </section>

              <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8 backdrop-blur-sm space-y-2.5 transition-colors duration-300 hover:border-white/20">
                <h2 className="font-(family-name:--font-heading) text-2xl md:text-3xl text-white tracking-tight">
                  Contact
                </h2>
                <p className="text-white/60 text-xs md:text-sm leading-relaxed">
                  <a
                    href="mailto:tarik@oorloffandsons.com"
                    className="text-white font-medium underline underline-offset-4 hover:text-white/80 transition-colors"
                  >
                    tarik@oorloffandsons.com
                  </a>{" "}
                  ·{" "}
                  <a
                    href="tel:0434193043"
                    className="text-white font-medium underline underline-offset-4 hover:text-white/80 transition-colors"
                  >
                    0434 193 043
                  </a>
                </p>
              </section>
            </div>
          </div>
        </AppearOnScroll>
      </div>
    </div>
  );
}
