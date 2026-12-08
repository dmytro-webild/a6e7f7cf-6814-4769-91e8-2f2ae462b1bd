import { Outlet } from "react-router-dom";
import Footer from "./Footer";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground font-sans">
      <header data-webild-section="Header" />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
