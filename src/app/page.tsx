"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardTwentyFive from '@/components/sections/feature/FeatureCardTwentyFive';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import MediaAbout from '@/components/sections/about/MediaAbout';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';
import { Leaf, Star } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-shift"
        defaultTextAnimation="reveal-blur"
        borderRadius="rounded"
        contentWidth="mediumSmall"
        sizing="mediumLargeSizeLargeTitles"
        background="floatingGradient"
        cardStyle="glass-elevated"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="layered"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Services",
          id: "services",
        },
        {
          name: "Testimonials",
          id: "testimonials",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Guru Landscaping"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboard
      background={{
        variant: "gradient-bars",
      }}
      title="Mastering the Art of Landscaping"
      description="Guru Landscaping creates breathtaking outdoor environments tailored to your vision and lifestyle."
      buttons={[
        {
          text: "Get a Consultation",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/light-lamp-with-garden-outdoor-view_74190-351.jpg?_wi=1"
      imageAlt="Guru Landscaping hero"
      mediaAnimation="blur-reveal"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/beautiful-view-mesmerizing-nature-traditional-styled-japanese-adelaide-himeji-gardens_181624-46567.jpg",
          alt: "Team member portrait",
        },
        {
          src: "http://img.b2bpic.net/free-photo/labyrinth-labyrinth-park-barcelona_1398-2201.jpg",
          alt: "Team member portrait",
        },
        {
          src: "http://img.b2bpic.net/free-photo/colonnade-trees-cordoba-spain-sunny-day_181624-30921.jpg",
          alt: "Team member portrait",
        },
        {
          src: "http://img.b2bpic.net/free-photo/multicolor-artificial-grass_1232-2986.jpg",
          alt: "Team member portrait",
        },
        {
          src: "http://img.b2bpic.net/free-photo/crop-hands-using-template-stencil_23-2147785517.jpg",
          alt: "Team member portrait",
        },
      ]}
      marqueeItems={[
        {
          type: "text",
          text: "Residential Design",
        },
        {
          type: "text",
          text: "Hardscaping Experts",
        },
        {
          type: "text",
          text: "Sustainable Gardens",
        },
        {
          type: "text",
          text: "Lawn Care Excellence",
        },
        {
          type: "text",
          text: "Full Maintenance",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MediaAbout
      useInvertedBackground={false}
      title="Your Vision, Our Expertise"
      description="At Guru Landscaping, we blend horticulture expertise with precision design to build landscapes that stand the test of time."
      buttons={[
        {
          text: "Meet the Team",
          href: "#",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/high-angle-man-working-eco-friendly-wind-power-project-with-papers-pencil_23-2148847791.jpg?_wi=1"
      imageAlt="Landscape transformation"
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardTwentyFive
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          title: "Lawn Maintenance",
          description: "Precision mowing and grass health care.",
          icon: Leaf,
          mediaItems: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/people-helping-each-other-community_23-2149139733.jpg",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/young-beautiful-florist-taking-care-flowers-focus-plant_176420-2078.jpg",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/light-lamp-with-garden-outdoor-view_74190-351.jpg?_wi=2",
          imageAlt: "lawn mowing gardening service",
        },
        {
          title: "Landscape Design",
          description: "Conceptual planning and planting schemes.",
          icon: Star,
          mediaItems: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/gardener-watering-succulent-plant-soil_23-2147844313.jpg",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/gardening-concept-with-hands-planting-flower_23-2147673259.jpg",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-man-working-eco-friendly-wind-power-project-with-papers-pencil_23-2148847791.jpg?_wi=2",
          imageAlt: "lawn mowing gardening service",
        },
        {
          title: "Hardscaping",
          description: "Patios, paths, and structural masonry.",
          icon: Star,
          mediaItems: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/photo-ground-texture-pattern_58702-13810.jpg",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/path-way_74190-2125.jpg",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/middle-aged-best-friends-spending-time-together-outside_23-2148979086.jpg?_wi=1",
          imageAlt: "lawn mowing gardening service",
        },
      ]}
      title="Professional Services"
      description="Comprehensive landscaping solutions to transform your residential or commercial outdoor space."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardSeven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "15+",
          title: "Years Experience",
          items: [
            "Serving local areas",
            "Reliable expertise",
          ],
        },
        {
          id: "m2",
          value: "500+",
          title: "Projects Completed",
          items: [
            "Gardens transformed",
            "Patios built",
          ],
        },
        {
          id: "m3",
          value: "99%",
          title: "Satisfaction Rate",
          items: [
            "Clients recommend us",
            "Commitment to quality",
          ],
        },
      ]}
      title="Landscape Success"
      description="Years of experience delivering excellence."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSix
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Mark R.",
          handle: "@mark_r",
          testimonial: "Guru transformed our backyard into a paradise.",
          imageSrc: "http://img.b2bpic.net/free-photo/middle-aged-best-friends-spending-time-together-outside_23-2148979086.jpg?_wi=2",
        },
        {
          id: "2",
          name: "Sarah P.",
          handle: "@sarah_p",
          testimonial: "Professional, clean, and incredible attention to detail.",
          imageSrc: "http://img.b2bpic.net/free-photo/senior-old-man-eldery-puring-water-taking-care-small-tree-table_554837-87.jpg",
        },
        {
          id: "3",
          name: "Jason L.",
          handle: "@jason_l",
          testimonial: "Best landscaping service I've ever hired.",
          imageSrc: "http://img.b2bpic.net/free-photo/mother-child-watering-plants-balcony_23-2151964198.jpg",
        },
        {
          id: "4",
          name: "Emily B.",
          handle: "@emily_b",
          testimonial: "The hardscape work is absolutely beautiful.",
          imageSrc: "http://img.b2bpic.net/free-photo/two-concentrated-gardeners-preparing-plants-pots-market-man-woman-blue-shirts-black-aprons-growing-home-plants-caring-flowers-commercial-gardening-summer-concept_74855-12994.jpg",
        },
        {
          id: "5",
          name: "David W.",
          handle: "@david_w",
          testimonial: "Extremely satisfied with the service.",
          imageSrc: "http://img.b2bpic.net/free-photo/people-picnic-togetherness-relaxation-digital-tablet-technology-concept_53876-22892.jpg",
        },
        {
          id: "6",
          name: "Linda K.",
          handle: "@linda_k",
          testimonial: "Transformed our lawn completely.",
          imageSrc: "http://img.b2bpic.net/free-photo/women-working-greenhouse-with-flowerpots_1157-30889.jpg",
        },
      ]}
      title="Client Success Stories"
      description="See why homeowners choose Guru Landscaping."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "How long does a design take?",
          content: "Consultation to plan is typically 2 weeks.",
        },
        {
          id: "f2",
          title: "Do you offer maintenance?",
          content: "Yes, we offer seasonal maintenance packages.",
        },
        {
          id: "f3",
          title: "Are you licensed and insured?",
          content: "We are fully licensed, bonded, and insured.",
        },
      ]}
      title="Frequently Asked"
      description="Answers to your landscape questions."
      faqsAnimation="blur-reveal"
      imageSrc="http://img.b2bpic.net/free-photo/concentrated-gardeners-arranging-coniferous-plants-garden-man-woman-wearing-aprons-growing-small-thuja-greenhouse-selective-focus-commercial-gardening-activity-summer-concept_74855-12739.jpg"
      imageAlt="Professional gardeners working on site"
      mediaAnimation="blur-reveal"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={true}
      background={{
        variant: "plain",
      }}
      tag="Get in touch"
      title="Ready for your dream garden?"
      description="Contact us today for a free on-site consultation."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="GURU"
      columns={[
        {
          title: "Company",
          items: [
            {
              label: "About",
              href: "#about",
            },
            {
              label: "Services",
              href: "#services",
            },
          ],
        },
        {
          title: "Resources",
          items: [
            {
              label: "FAQ",
              href: "#faq",
            },
            {
              label: "Consultation",
              href: "#contact",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
