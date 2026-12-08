import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer data-webild-section="Footer" data-section="footer" className="border-t border-white/10 bg-black text-white py-16 md:py-24 relative z-20">
      <div className="mx-auto max-w-6xl px-6 md:px-12 flex flex-col gap-10 md:gap-14">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-white/10 pb-10">
          <div>
            <h3 className="font-(family-name:--font-heading) text-3xl md:text-5xl text-platinum font-normal tracking-tight">
              Oorloff &amp; Sons
            </h3>
            <p className="text-xs md:text-sm text-white/60 mt-2">
              Tarik Oorloff trading as Oorloff &amp; Sons · ABN 25 113 407 718
            </p>
            <p className="text-xs md:text-sm text-white/60 mt-1">
              Serving local businesses across Australia
            </p>
          </div>
          <div className="flex flex-col items-start md:items-end gap-1.5 font-mono">
            <a
              href="mailto:tarik@oorloffandsons.com"
              className="text-xs md:text-sm text-white hover:text-white/80 transition-colors"
            >
              tarik@oorloffandsons.com
            </a>
            <a
              href="tel:0434193043"
              className="text-xs md:text-sm text-white/60 hover:text-white transition-colors"
            >
              0434 193 043
            </a>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs md:text-sm text-white/60">
          <nav className="flex flex-wrap gap-6 font-medium">
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link to="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
          </nav>
          <p className="font-mono text-xs text-white/40">© 2026 Oorloff &amp; Sons. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
