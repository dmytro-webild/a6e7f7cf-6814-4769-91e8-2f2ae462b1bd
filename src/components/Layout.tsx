import { Outlet } from "react-router-dom";
import Footer from "./Footer";
import CornerMorphDrawerMenu from "./showcase/CornerMorphDrawerMenu";
import { Phone } from "lucide-react";

const MENU_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/#services" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "Example styles", href: "/#work" },
  { label: "Pricing", href: "https://pricing.oorloffandsons.com" },
  { label: "FAQ", href: "/#faq" },
  { label: "Start a project", href: "/#contact" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
];

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground font-sans">
      <CornerMorphDrawerMenu
        brand="Oorloff & Sons"
        brandHref="/"
        links={MENU_LINKS}
        menuLabel="Menu"
      />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />

      {/* Fixed mobile Call us button for screens under 768px */}
      <a
        href="tel:0434193043"
        className="fixed bottom-6 right-6 z-40 md:hidden flex items-center gap-2.5 rounded-full border border-white/20 bg-white text-black font-semibold text-sm px-5 py-3 shadow-2xl backdrop-blur-md transition-transform active:scale-95 cursor-pointer"
        aria-label="Call us"
      >
        <Phone className="size-4" fill="currentColor" />
        <span>Call us</span>
      </a>
    </div>
  );
}
