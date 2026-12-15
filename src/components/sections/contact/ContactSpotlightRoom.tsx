import { useEffect, useRef } from "react";
import MarkerText from "@/components/kit/MarkerText";
import { useSiteForm } from "@/components/kit/submitForm";

type ContactSpotlightRoomProps = {
  label: string;
  title: string;
  description: string;
  email: string;
  phone?: string;
  cta?: { text: string; href: string };
  roomSrc: string;
  roomAlt: string;
};

const SPOT_FLOOR = 0.3;
const SPOT_STOPS = [0, 0.05, 0.1, 0.15, 0.2, 0.3, 0.4, 0.5, 0.7, 1];
const SPOT_FOLLOW = 0.16;
const spotFactor = (t: number) => SPOT_FLOOR + (1 - SPOT_FLOOR) * Math.pow(1 - Math.min(1, t), 4);

const ContactSpotlightRoom = ({ label, title, description, email, phone, roomSrc, roomAlt }: ContactSpotlightRoomProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const form = useSiteForm();

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!section || !canvas || !ctx) return;

    const room = new Image();
    room.decoding = "async";
    let dirty = true;
    room.onload = () => (dirty = true);
    room.src = roomSrc;

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    let spotOn = finePointer.matches;
    const onPointerType = () => {
      spotOn = finePointer.matches;
      dirty = true;
    };
    finePointer.addEventListener("change", onPointerType);

    let width = 1;
    let height = 1;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio, 2);
      width = section.clientWidth;
      height = section.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dirty = true;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(section);

    const spot = { x: NaN, y: NaN };
    const aim = { x: NaN, y: NaN };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !visible) return;
      const r = section.getBoundingClientRect();
      aim.x = e.clientX - r.left;
      aim.y = e.clientY - r.top;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let visible = false;
    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    io.observe(section);

    let raf = 0;
    let last = performance.now();
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const ratio = Math.min(3, (now - last) / (1000 / 60));
      last = now;
      if (!visible) return;

      if (Number.isNaN(spot.x)) {
        spot.x = width / 2;
        spot.y = height / 2;
      }
      if (!Number.isNaN(aim.x)) {
        const k = 1 - Math.pow(1 - SPOT_FOLLOW, ratio);
        const dx = (aim.x - spot.x) * k;
        const dy = (aim.y - spot.y) * k;
        spot.x += dx;
        spot.y += dy;
        if (spotOn && Math.abs(dx) + Math.abs(dy) > 0.01) dirty = true;
      }
      if (!dirty) return;
      dirty = false;

      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, width, height);
      if (room.complete && room.naturalWidth > 0) {
        const s = Math.max(width / room.naturalWidth, height / room.naturalHeight);
        const w = room.naturalWidth * s;
        const h = room.naturalHeight * s;
        ctx.drawImage(room, (width - w) / 2, (height - h) / 2, w, h);
      }

      if (spotOn) {
        const reach = height;
        const shade = ctx.createRadialGradient(spot.x, spot.y, 0, spot.x, spot.y, reach);
        const glint = ctx.createRadialGradient(spot.x, spot.y, 0, spot.x, spot.y, reach);
        for (const t of SPOT_STOPS) {
          const v = Math.round(255 * spotFactor(t));
          shade.addColorStop(t, `rgb(${v},${v},${v})`);
          glint.addColorStop(t, `rgba(255,255,255,${(0.045 * Math.pow(1 - t, 2)).toFixed(4)})`);
        }
        ctx.globalCompositeOperation = "multiply";
        ctx.fillStyle = shade;
        ctx.fillRect(0, 0, width, height);
        ctx.globalCompositeOperation = "lighter";
        ctx.fillStyle = glint;
        ctx.fillRect(0, 0, width, height);
        ctx.globalCompositeOperation = "source-over";
      }
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      finePointer.removeEventListener("change", onPointerType);
      ro.disconnect();
      io.disconnect();
    };
  }, [roomSrc]);

  return (
    <section ref={sectionRef} className="relative min-h-svh w-full overflow-hidden bg-black text-white py-28 md:py-40" aria-label={label}>
      <canvas ref={canvasRef} role="img" aria-label={roomAlt} className="absolute inset-0 size-full" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-black/80 via-black/50 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 via-black/50 to-transparent" />

      <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center gap-6 px-6 text-center">
        <p className="text-xs uppercase tracking-[0.25em] text-white/50">{label}</p>
        <MarkerText as="h2" className="text-platinum font-(family-name:--font-heading) text-[clamp(3rem,7vw,7rem)] leading-[0.9] tracking-tight">
          {title}
        </MarkerText>
        <p className="max-w-lg text-base text-white/60 md:text-lg">{description}</p>

        <div className="flex flex-wrap items-center justify-center gap-3 my-1">
          <a
            href={`mailto:${email}`}
            className="rounded-full border border-white/15 bg-white/[0.05] px-6 py-2.5 text-sm font-medium text-white/90 backdrop-blur-md transition-colors duration-300 hover:border-white/30 hover:bg-white/12 hover:text-white"
          >
            {email}
          </a>
          {phone && (
            <a
              href={`tel:${phone.replace(/\s+/g, "")}`}
              className="rounded-full border border-white/15 bg-white/[0.05] px-6 py-2.5 text-sm font-medium text-white/90 backdrop-blur-md transition-colors duration-300 hover:border-white/30 hover:bg-white/12 hover:text-white"
            >
              {phone}
            </a>
          )}
        </div>

        {form.sent ? (
          <div className="w-full rounded-[1.5rem] md:rounded-3xl border border-white/15 bg-black/60 p-8 md:p-10 text-center backdrop-blur-xl shadow-2xl">
            <h3 className="font-(family-name:--font-heading) text-2xl md:text-3xl font-medium text-white mb-2">
              Thanks, we'll be in touch shortly
            </h3>
            <p className="text-white/70 text-sm md:text-base">
              We've received your enquiry and will reply as soon as possible.
            </p>
          </div>
        ) : (
          <form onSubmit={form.onSubmit} className="w-full text-left rounded-[1.5rem] md:rounded-3xl border border-white/12 bg-black/60 p-6 md:p-8 backdrop-blur-xl shadow-2xl flex flex-col gap-4">
            {form.honeypot}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="block font-mono text-xs uppercase tracking-[0.2em] text-white/60 mb-1.5">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  required
                  placeholder="Your name"
                  className="w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-white/50 focus:bg-white/[0.08] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label htmlFor="contact-business" className="block font-mono text-xs uppercase tracking-[0.2em] text-white/60 mb-1.5">
                  Business name
                </label>
                <input
                  id="contact-business"
                  type="text"
                  name="business_name"
                  required
                  placeholder="Your business name"
                  className="w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-white/50 focus:bg-white/[0.08] focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-phone" className="block font-mono text-xs uppercase tracking-[0.2em] text-white/60 mb-1.5">
                  Phone
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  name="phone"
                  placeholder="Phone number"
                  className="w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-white/50 focus:bg-white/[0.08] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block font-mono text-xs uppercase tracking-[0.2em] text-white/60 mb-1.5">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  required
                  placeholder="Email address"
                  className="w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-white/50 focus:bg-white/[0.08] focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-website" className="block font-mono text-xs uppercase tracking-[0.2em] text-white/60 mb-1.5">
                Do you have a website?
              </label>
              <select
                id="contact-website"
                name="has_website"
                defaultValue="No"
                className="w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5 text-sm text-white focus:border-white/50 focus:bg-white/[0.08] focus:outline-none transition-colors [&>option]:bg-zinc-900 [&>option]:text-white cursor-pointer"
              >
                <option value="No">No</option>
                <option value="Yes, but it needs replacing">Yes, but it needs replacing</option>
              </select>
            </div>

            <div>
              <label htmlFor="contact-message" className="block font-mono text-xs uppercase tracking-[0.2em] text-white/60 mb-1.5">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                placeholder="Tell us about your business or project..."
                className="w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-white/50 focus:bg-white/[0.08] focus:outline-none transition-colors resize-none"
              />
            </div>

            {form.failed && (
              <p className="text-xs text-red-400 mt-1">{form.error || "Failed to send message. Please try again."}</p>
            )}

            <button
              type="submit"
              disabled={form.sending}
              className="mt-2 w-full rounded-full bg-white py-3.5 px-6 text-sm font-medium text-black transition-transform duration-300 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 cursor-pointer"
            >
              {form.sending ? "Sending..." : "Send enquiry"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
};

export default ContactSpotlightRoom;
