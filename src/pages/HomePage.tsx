import HeroScreenWell from "@/components/sections/hero/HeroScreenWell";
import ServicesParticleBento from "@/components/sections/features/ServicesParticleBento";
import ProjectsCurvedReel from "@/components/sections/gallery/ProjectsCurvedReel";
import MoreStylesSection from "@/components/sections/gallery/MoreStylesSection";
import TestimonialDragCarousel from "@/components/sections/testimonial/TestimonialDragCarousel";
import ContactSpotlightRoom from "@/components/sections/contact/ContactSpotlightRoom";

export default function HomePage() {
  return (
    <>
      <div id="hero" data-webild-section="HeroScreenWell" data-webild-section-id="HeroScreenWell-1" data-section="hero" className="contents" data-scene>
        <HeroScreenWell
          brand="Oorloff & Sons"
          screens={[
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/watch-maison.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/car-showroom.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/racing-driver.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/prebiotic-soda.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/craft-soda.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/saas-product.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/burger-restaurant.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/seaside-hotel.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/joes-coffee.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/le-cercle.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/essentia-safari.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/bakery.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/rev-productions.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/kinimatic.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/ecommerce-dark.mp4"
          ]}
          intro={{
            title: "Oorloff & Sons",
            description: "A father-and-son web studio (Dad has 14 years as a software engineer) building websites for local businesses like cafes, garages, tradies and salons, handed over ready to go."
          }}
          chapters={[
            {
              index: "01",
              title: "Example styles we can build for you.",
              description: "Explore website styles designed for local businesses like cafes, garages, tradies, and salons.",
              from: 0.14,
              to: 0.32,
              align: "left"
            },
            {
              index: "02",
              title: "Scroll faster. The styles keep moving.",
              description: "Dive in to see layouts, typography, and motion tailored to your industry.",
              from: 0.36,
              to: 0.54,
              align: "right"
            },
            {
              index: "03",
              title: "At the bottom, there's room for your business.",
              description: "Handed over ready to go.",
              from: 0.58,
              to: 0.72,
              align: "left"
            }
          ]}
          length={7}
          scrollHint="Scroll to dive"
          interactionHint="Hover to scatter · Drag to spin"
        />
      </div>

      <div id="services" data-webild-section="ServicesParticleBento" data-webild-section-id="ServicesParticleBento-1" data-section="services" data-scene>
        <ServicesParticleBento
          label="Services"
          title="What we do"
          description="Everything your local business needs for a standalone web presence, handed over ready to go."
          items={[
            {
              title: "Web design",
              description: "Custom layouts and art direction for local businesses — cafes, garages, tradies, salons, and local shops.",
              tags: [
                "Custom design",
                "Mobile layout",
                "Brand styling"
              ],
              icon: "browser"
            },
            {
              title: "Development",
              description: "Fast, reliable builds backed by 14 years of software engineering experience. Clean code built to last.",
              tags: [
                "Clean code",
                "Fast loading",
                "14 yrs exp"
              ],
              icon: "code"
            },
            {
              title: "Domain and hosting setup",
              description: "We configure your domain registration, DNS, SSL security, and hosting so your site is handed over ready to go.",
              tags: [
                "Domain setup",
                "Hosting",
                "SSL security"
              ],
              icon: "bag"
            },
            {
              title: "Local SEO",
              description: "Optimised so local customers find your business on Google Search and Maps.",
              tags: [
                "Google ranking",
                "Local search",
                "Google Maps"
              ],
              icon: "growth"
            },
            {
              title: "Ongoing support",
              description: "Direct father-and-son support whenever you need site updates, edits, or additions down the track.",
              tags: [
                "Father & son team",
                "Direct contact",
                "Fast updates"
              ],
              icon: "nib"
            }
          ]}
        />
      </div>

      <div id="work" data-webild-section="ProjectsCurvedReel" data-webild-section-id="ProjectsCurvedReel-1" data-section="gallery" data-scene>
        <ProjectsCurvedReel
          label="Example styles"
          linkText="Explore style"
          items={[
            {
              name: "Watchmaker Style",
              category: "Example style: Luxury Detail",
              year: "2026",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/watch-maison.jpg?_wi=2",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/watch-maison.mp4#_wi=2",
              href: "#more-styles"
            },
            {
              name: "Garage & Auto Style",
              category: "Example style: Automotive & Garage",
              year: "2026",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/car-showroom.jpg?_wi=2",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/car-showroom.mp4#_wi=2",
              href: "#more-styles"
            },
            {
              name: "Cafe & Drinks Style",
              category: "Example style: Cafe & Beverage",
              year: "2026",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/prebiotic-soda.jpg?_wi=2",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/prebiotic-soda.mp4#_wi=2",
              href: "#more-styles"
            },
            {
              name: "Craft Store Style",
              category: "Example style: Local Retail",
              year: "2025",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/craft-soda.jpg?_wi=2",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/craft-soda.mp4#_wi=2",
              href: "#more-styles"
            },
            {
              name: "Salon & Hotel Style",
              category: "Example style: Salon & Hospitality",
              year: "2025",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/seaside-hotel.jpg?_wi=2",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/seaside-hotel.mp4#_wi=2",
              href: "#more-styles"
            },
            {
              name: "Tradie & Service Style",
              category: "Example style: Trade & Services",
              year: "2025",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/saas-product.jpg?_wi=2",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/saas-product.mp4#_wi=2",
              href: "#more-styles"
            },
            {
              name: "Restaurant Style",
              category: "Example style: Cafe & Dining",
              year: "2025",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/burger-restaurant.jpg?_wi=2",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/burger-restaurant.mp4#_wi=2",
              href: "#more-styles"
            }
          ]}
        />
      </div>

      <div id="more-styles" data-webild-section="MoreStylesSection" data-webild-section-id="MoreStylesSection-1" data-section="gallery">
        <MoreStylesSection />
      </div>

      <div id="testimonials" data-webild-section="TestimonialDragCarousel" data-webild-section-id="TestimonialDragCarousel-1" data-section="testimonial">
        <TestimonialDragCarousel
          label="Our promises"
          title="What we promise"
          description="Three simple commitments from our father-and-son studio to every local business."
          items={[
            {
              title: "Handed over ready to go",
              quote: "We handle the complete setup — design, development, domain, SSL, and hosting. Your site goes live without any technical hassle for you."
            },
            {
              title: "14 years of engineering craft",
              quote: "Dad brings 14 years of software engineering experience to your project, ensuring fast loading, clean code, and rock-solid reliability."
            },
            {
              title: "Direct father & son support",
              quote: "You talk directly with the two of us building your website. No middle managers or call centres — just honest, reliable service."
            }
          ]}
          cta={{
            title: "Ready for your new website?",
            text: "Tell us about your business and let's get started.",
            button: "Start a project",
            href: "#contact"
          }}
          dragText="Drag"
        />
      </div>

      <div id="contact" data-webild-section="ContactSpotlightRoom" data-webild-section-id="ContactSpotlightRoom-1" data-section="contact" data-scene>
        <ContactSpotlightRoom
          label="Contact"
          title="Contact us"
          description="We're a father-and-son web studio working with local businesses across Australia. Call or email us today to get your business online."
          email="tarik@oorloffandsons.com"
          phone="0434 193 043"
          cta={{
            text: "Start a project",
            href: "mailto:tarik@oorloffandsons.com"
          }}
          roomSrc="https://storage.googleapis.com/webild/default/templates/web-design-studio/contact/studio.webp"
          roomAlt="A dark concrete studio, an iMac on a lit steel desk in the middle of the room"
        />
      </div>
    </>
  );
}
