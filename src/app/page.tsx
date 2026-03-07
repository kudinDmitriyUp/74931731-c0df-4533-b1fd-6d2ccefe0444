"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import HeroBillboardGallery from '@/components/sections/hero/HeroBillboardGallery';
import SplitAbout from '@/components/sections/about/SplitAbout';
import FeatureCardOne from '@/components/sections/feature/FeatureCardOne';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import ContactFaq from '@/components/sections/contact/ContactFaq';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import { Award, CheckCircle, Crown, Gem, Leaf, MapPin, Phone, Sparkles, Star } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-magnetic"
      defaultTextAnimation="reveal-blur"
      borderRadius="soft"
      contentWidth="small"
      sizing="largeSmallSizeMediumTitles"
      background="blurBottom"
      cardStyle="soft-shadow"
      primaryButtonStyle="shadow"
      secondaryButtonStyle="radial-glow"
      headingFontWeight="semibold"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleCentered
          navItems={[
            { name: "Home", id: "hero" },
            { name: "About", id: "about" },
            { name: "Amenities", id: "features" },
            { name: "Reviews", id: "testimonials" },
            { name: "Contact", id: "contact" }
          ]}
          button={{ text: "Book Now", href: "contact" }}
          brandName="Luxury Stays"
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardGallery
          title="Welcome to Luxury Stays"
          description="Experience world-class hospitality in our award-winning hotel. Discover elegance, comfort, and exceptional service in every moment of your stay."
          background={{ variant: "radial-gradient" }}
          tag="5-Star Excellence"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          buttons={[
            { text: "Book Your Stay", href: "contact" },
            { text: "Explore More", href: "about" }
          ]}
          buttonAnimation="slide-up"
          mediaItems={[
            { imageSrc: "http://img.b2bpic.net/free-photo/urban-spa-morning-woman-robe-swimsuit-wellness-routine_169016-69425.jpg", imageAlt: "Luxury hotel suite bedroom" },
            { imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-asian-woman-relax-smile-happy-around-outdoor-swimming-pool-hotel-resort-with-sea-ocean-view_74190-9017.jpg", imageAlt: "Resort swimming pool" },
            { imageSrc: "http://img.b2bpic.net/free-photo/delicious-food-table-thanksgiving-day-celebration_23-2148632540.jpg", imageAlt: "Fine dining restaurant" },
            { imageSrc: "http://img.b2bpic.net/free-photo/woman-hot-tub-spa_657883-205.jpg", imageAlt: "Wellness spa center" },
            { imageSrc: "http://img.b2bpic.net/free-photo/chair-nobody-summer-lifestyle-terrace_1203-4897.jpg", imageAlt: "Garden terrace lounge" }
          ]}
          mediaAnimation="slide-up"
        />
      </div>

      <div id="about" data-section="about">
        <SplitAbout
          title="About Our Hotel"
          description="Luxury Stays has been a beacon of hospitality for over 25 years, offering guests an unparalleled blend of modern comfort and timeless elegance. Our dedicated team is committed to creating unforgettable memories."
          tag="Our Story"
          tagIcon={Award}
          tagAnimation="slide-up"
          bulletPoints={[
            { title: "Award-Winning Service", description: "Recognized internationally for exceptional hospitality and attention to detail", icon: Crown },
            { title: "Premium Amenities", description: "State-of-the-art facilities including spa, fitness center, and gourmet restaurants", icon: Gem },
            { title: "Perfect Location", description: "Situated in the heart of the city, close to attractions and business districts", icon: MapPin },
            { title: "Sustainable Luxury", description: "Committed to eco-friendly practices without compromising on luxury", icon: Leaf }
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/pool-with-palm-trees-sides_1203-2070.jpg"
          imageAlt="Luxury hotel exterior architecture"
          mediaAnimation="slide-up"
          imagePosition="right"
          textboxLayout="default"
          useInvertedBackground={false}
          buttons={[{ text: "Learn More", href: "#features" }]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardOne
          title="World-Class Amenities"
          description="Discover our comprehensive range of premium facilities designed to enhance your stay and provide ultimate relaxation and convenience."
          tag="Amenities"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          features={[
            { title: "Fitness Center", description: "Fully equipped gym with personal trainers, yoga classes, and cutting-edge equipment for your wellness journey.", imageSrc: "http://img.b2bpic.net/free-photo/women-treadmill-high-five_23-2148503095.jpg", imageAlt: "Hotel fitness center", button: { text: "Learn More", href: "#" } },
            { title: "Business Center", description: "Professional workspace with high-speed internet, meeting rooms, and conference facilities for business travelers.", imageSrc: "http://img.b2bpic.net/free-photo/people-taking-part-business-event_23-2149346627.jpg", imageAlt: "Hotel business center", button: { text: "Learn More", href: "#" } },
            { title: "Concierge Services", description: "Our expert concierge team is available 24/7 to arrange reservations, bookings, and special requests.", imageSrc: "http://img.b2bpic.net/free-photo/filling-document-reception_1098-18003.jpg", imageAlt: "Hotel concierge service", button: { text: "Learn More", href: "#" } }
          ]}
          gridVariant="two-columns-alternating-heights"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          buttons={[{ text: "View All Amenities", href: "#" }]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTwo
          title="Guest Reviews"
          description="Hear from our satisfied guests about their exceptional experiences at Luxury Stays."
          tag="Testimonials"
          tagIcon={Star}
          tagAnimation="slide-up"
          testimonials={[
            { id: "1", name: "Sarah Johnson", role: "Business Executive", testimonial: "An absolutely outstanding hotel experience. The attention to detail, exceptional service, and luxurious accommodations exceeded all my expectations. I will definitely return!", imageSrc: "http://img.b2bpic.net/free-photo/successful-businesswoman-posing-outdoors_1262-16431.jpg", imageAlt: "Portrait of Sarah Johnson" },
            { id: "2", name: "Michael Chen", role: "Travel Enthusiast", testimonial: "The most incredible stay I've had in years. Every staff member was incredibly helpful and professional. The facilities are world-class and the location is perfect.", imageSrc: "http://img.b2bpic.net/free-photo/young-businessman-takes-coffee-break-workplace_1163-5406.jpg", imageAlt: "Portrait of Michael Chen" },
            { id: "3", name: "Emma Rodriguez", role: "Leisure Traveler", testimonial: "Luxury Stays truly lives up to its name. The rooms are beautifully appointed, the restaurants are phenomenal, and the spa is absolute heaven. Worth every penny!", imageSrc: "http://img.b2bpic.net/free-photo/senior-woman-drinking-coffee-gathering_23-2149230383.jpg", imageAlt: "Portrait of Emma Rodriguez" },
            { id: "4", name: "David Kim", role: "Corporate Manager", testimonial: "Perfect for both business and leisure. The meeting facilities are excellent and the service is impeccable. Our entire team felt completely taken care of.", imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-confident-man_176474-85919.jpg", imageAlt: "Portrait of David Kim" },
            { id: "5", name: "Jessica Martinez", role: "Honeymoon Couple", testimonial: "Our honeymoon was absolutely magical here. The romantic ambiance, fine dining, and personalized service made it unforgettable. Thank you for making our special day perfect!", imageSrc: "http://img.b2bpic.net/free-photo/woman-smiling_1187-1107.jpg", imageAlt: "Portrait of Jessica Martinez" },
            { id: "6", name: "Thomas Anderson", role: "Architecture Enthusiast", testimonial: "The architectural design and interior aesthetics are stunning. Every corner of this hotel is thoughtfully designed. A masterpiece of hospitality design!", imageSrc: "http://img.b2bpic.net/free-photo/serious-young-man-standing-outdoors-with-his-arms-crossed_1262-19037.jpg", imageAlt: "Portrait of Thomas Anderson" }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          buttons={[{ text: "Read All Reviews", href: "#" }]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="social-proof" data-section="social-proof">
        <SocialProofOne
          title="Featured On"
          description="Luxury Stays is recognized and recommended by the world's leading travel platforms and publications."
          tag="Trusted By"
          tagIcon={CheckCircle}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          logos={[
            "http://img.b2bpic.net/free-vector/detailed-travel-logo_23-2148632074.jpg",            "http://img.b2bpic.net/free-vector/minimal-summer-beach-logo-collection_23-2148379527.jpg",            "http://img.b2bpic.net/free-vector/detailed-travel-logo_23-2148608909.jpg",            "http://img.b2bpic.net/free-vector/flat-design-minimal-business-card-design_23-2149298189.jpg",            "http://img.b2bpic.net/free-vector/social-media-logos-collection-watercolor-style_23-2147823356.jpg",            "http://img.b2bpic.net/free-vector/flat-vintage-travel-label_23-2148181730.jpg",            "http://img.b2bpic.net/free-vector/v-logo-template-pack_23-2148629897.jpg"
          ]}
          names={["TripAdvisor", "Booking.com", "Expedia", "Airbnb", "Google Travel", "Agoda", "VRBO"]}
          speed={40}
          showCard={true}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitText
          sideTitle="Frequently Asked Questions"
          sideDescription="Find answers to common questions about our rooms, amenities, policies, and booking process."
          faqs={[
            { id: "1", title: "What check-in and check-out times are available?", content: "Standard check-in is at 3:00 PM and check-out is at 11:00 AM. Early check-in and late check-out may be available upon request, subject to room availability." },
            { id: "2", title: "Do you offer airport transportation?", content: "Yes, we offer airport transportation services for our guests. Contact our concierge desk to arrange pickup and drop-off at your preferred times." },
            { id: "3", title: "Are pets allowed at the hotel?", content: "We welcome well-behaved pets in select rooms. A pet fee applies. Please inform us of your pet when booking to ensure availability." },
            { id: "4", title: "What is your cancellation policy?", content: "Cancellations made 48 hours before arrival receive a full refund. Cancellations within 48 hours may incur a charge. Our team can discuss options for your specific booking." },
            { id: "5", title: "Is WiFi included with my room?", content: "Yes, complimentary high-speed WiFi is included with all room bookings. Additional internet access devices are available upon request." }
          ]}
          textPosition="left"
          useInvertedBackground={false}
          animationType="smooth"
          faqsAnimation="slide-up"
          showCard={true}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactFaq
          ctaTitle="Ready to Book Your Stay?"
          ctaDescription="Contact our reservation team today and let us create the perfect hotel experience for you."
          ctaButton={{ text: "Book Now", href: "#" }}
          ctaIcon={Phone}
          useInvertedBackground={false}
          animationType="slide-up"
          accordionAnimationType="smooth"
          showCard={true}
          faqs={[
            { id: "1", title: "How can I make a reservation?", content: "You can book directly through our website, call our reservation line, or use trusted travel platforms like Booking.com and Expedia. Our concierge team is available 24/7 to assist." },
            { id: "2", title: "What payment methods do you accept?", content: "We accept all major credit cards (Visa, Mastercard, American Express), debit cards, bank transfers, and mobile payment options. Contact us for special payment arrangements." },
            { id: "3", title: "Can I modify my booking after confirmation?", content: "Yes, booking modifications can be made through your booking confirmation email or by contacting our reservation team directly. Changes are subject to availability and room rates." }
          ]}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoEmphasis
          logoText="Luxury Stays"
          columns={[
            { items: [{ label: "Home", href: "hero" }, { label: "About", href: "about" }, { label: "Amenities", href: "features" }, { label: "Reviews", href: "testimonials" }] },
            { items: [{ label: "Book a Room", href: "contact" }, { label: "Contact Us", href: "contact" }, { label: "Careers", href: "#" }, { label: "Press", href: "#" }] },
            { items: [{ label: "Privacy Policy", href: "#" }, { label: "Terms of Service", href: "#" }, { label: "Accessibility", href: "#" }, { label: "Sitemap", href: "#" }] },
            { items: [{ label: "Facebook", href: "https://facebook.com" }, { label: "Instagram", href: "https://instagram.com" }, { label: "Twitter", href: "https://twitter.com" }, { label: "LinkedIn", href: "https://linkedin.com" }] }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}