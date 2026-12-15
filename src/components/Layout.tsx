import { Outlet } from "react-router-dom";
import Footer from "./Footer";
import CornerMorphDrawerMenu from "./showcase/CornerMorphDrawerMenu";

const MENU_LINKS = [
  { label: "Home", href: "/" },
  { label: "Pricing", href: "https://pricing.oorloffandsons.com" },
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
    </div>
  );
}
