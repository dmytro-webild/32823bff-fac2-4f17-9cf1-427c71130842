"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FeatureCardTwentyFive from '@/components/sections/feature/FeatureCardTwentyFive';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroSplitDoubleCarousel from '@/components/sections/hero/HeroSplitDoubleCarousel';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import { Heart, Leaf, Sparkles } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-shift"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="mediumSmall"
        sizing="largeSizeMediumTitles"
        background="noise"
        cardStyle="soft-shadow"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",
          id: "#home",
        },
        {
          name: "Services",
          id: "#services",
        },
        {
          name: "Gallery",
          id: "#gallery",
        },
        {
          name: "Why Choose Us",
          id: "#why-choose-us",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "Book Now",
          id: "#contact",
        },
      ]}
      brandName="BJ Saloon Lahore"
      button={{
        text: "Book Now for Eid",
        href: "https://wa.me/923360093234?text=Hello%2C%20I%27d%20like%20to%20book%20an%20Eid%20special%20appointment%20at%20BJ%20Saloon.%20",
      }}
    />
  </div>

  <div id="home" data-section="home">
      <HeroSplitDoubleCarousel
      background={{
        variant: "glowing-orb",
      }}
      title="Radiant Beauty for Eid"
      description="Celebrate Eid with an unforgettable transformation. BJ Saloon Lahore offers exquisite bridal, party, and festive makeovers."
      leftCarouselItems={[
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EEjkhEJtA5sHQoF8CfLzo2BHNk/uploaded-1779752565302-v3msa4t3.jpg?_wi=1",
          imageAlt: "Saloon interior with reception desk",
        },
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EEjkhEJtA5sHQoF8CfLzo2BHNk/uploaded-1779752565303-xxgoebba.jpg?_wi=1",
          imageAlt: "Saloon interior with styling stations",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/natural-woman-studio-medium-shot_23-2148398576.jpg?_wi=1",
          imageAlt: "Glamorous bridal makeup session",
        },
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EEjkhEJtA5sHQoF8CfLzo2BHNk/uploaded-1779752565303-d3rch0wd.jpg?_wi=1",
          imageAlt: "Saloon interior with client getting hair styled",
        },
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EEjkhEJtA5sHQoF8CfLzo2BHNk/uploaded-1779752565303-llz78flh.jpg?_wi=1",
          imageAlt: "Beauty professional applying makeup",
        },
      ]}
      rightCarouselItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-young-woman-wearing-sari_23-2149503001.jpg?_wi=1",
          imageAlt: "Intricate mehndi design on hands",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/female-hairdresser-making-hairstyle-redhead-woman-beauty-salon_176420-4486.jpg",
          imageAlt: "Client getting hair styled at luxury salon",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-girl-with-orchid-perfect-skin-near-big-window_146671-18628.jpg",
          imageAlt: "Woman enjoying a relaxing spa treatment",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/young-couple-getting-engaged-valentines-day_23-2149202965.jpg",
          imageAlt: "Elegant manicure session with pink polish",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-make-up-artist-applying-nude-lipstick-woman-with-brush_23-2148332532.jpg",
          imageAlt: "Professional makeup application close up",
        },
      ]}
      buttons={[
        {
          text: "Book Now for Eid",
          href: "https://wa.me/923360093234?text=Hello%2C%20I%27d%20like%20to%20book%20an%20Eid%20special%20appointment%20at%20BJ%20Saloon.%20",
        },
      ]}
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/horizontal-portrait-beautiful-positive-young-european-female-blue-shirt-dress-relaxing-home-looking-front-with-easy-carefree-smile_343059-3894.jpg",
          alt: "Smiling female client portrait",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-young-attractive-woman-elegant-hotel-cafeteria_657883-403.jpg",
          alt: "Happy woman looking at camera",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-attractive-young-businesswoman_329181-15813.jpg",
          alt: "Beautiful customer headshot",
        },
        {
          src: "http://img.b2bpic.net/free-photo/great-beautiful-young-female-shows-thumbs-up-smiling-looking-camera_651396-3868.jpg",
          alt: "Satisfied client testimonial photo",
        },
        {
          src: "http://img.b2bpic.net/free-photo/woman-with-ideal-skin-looking-camera-white_633478-585.jpg",
          alt: "Young woman with perfect skin",
        },
      ]}
      avatarText="Loved by 10k+ happy clients"
      marqueeItems={[
        {
          type: "text",
          text: "Beauty Insider Magazine",
        },
        {
          type: "text",
          text: "Lahore Fashion Week",
        },
        {
          type: "text",
          text: "Bridal Diaries",
        },
        {
          type: "text",
          text: "Glamour Spots",
        },
        {
          type: "text",
          text: "Festive Looks Blog",
        },
      ]}
    />
  </div>

  <div id="services" data-section="services">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      carouselMode="buttons"
      products={[
        {
          id: "bridal-makeup",
          name: "Bridal Makeup",
          price: "Starting from PKR 25,000",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-caucasian-bride-getting-ready_1153-9831.jpg?_wi=1",
          imageAlt: "Stunning bridal makeup for wedding ceremony",
        },
        {
          id: "party-makeup",
          name: "Party Makeup",
          price: "Starting from PKR 8,000",
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-portrait-indoors-girl-gray-funny-headphones-lady-with-green-eyes-skillfully-emphasized-her-dignity-with-makeup_197531-8559.jpg",
          imageAlt: "Vibrant party makeup look for celebration",
        },
        {
          id: "hair-styling",
          name: "Hair Styling",
          price: "Starting from PKR 5,000",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-pampering-face-client-salon_23-2147736961.jpg",
          imageAlt: "Professional hair stylist working on client",
        },
        {
          id: "facial",
          name: "Facial",
          price: "Starting from PKR 4,000",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-enjoying-unforgettable-day_1098-3152.jpg",
          imageAlt: "Woman relaxing during a spa facial treatment",
        },
        {
          id: "mehndi",
          name: "Mehndi",
          price: "Starting from PKR 2,500",
          imageSrc: "http://img.b2bpic.net/free-photo/person-with-mehndi-holding-cup-tea_23-2148074754.jpg",
          imageAlt: "Detailed traditional mehndi art on hands",
        },
        {
          id: "manicure-pedicure",
          name: "Manicure & Pedicure",
          price: "Starting from PKR 3,000",
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-beauty-products-spreading-out_23-2151345078.jpg",
          imageAlt: "Woman getting manicure and pedicure at salon",
        },
      ]}
      title="Our Eid Special Services"
      description="Indulge in our premium beauty treatments tailored for your festive glow."
    />
  </div>

  <div id="why-choose-us" data-section="why-choose-us">
      <TextSplitAbout
      useInvertedBackground={false}
      title="Why Choose BJ Saloon Lahore?"
      description={[
        "Expert Stylists & Artists: Our team comprises highly skilled professionals dedicated to perfecting your look with precision and creativity.",
        "Luxurious Experience: Indulge in a relaxing and opulent atmosphere, designed for your comfort and ultimate pampering.",
        "Eid Special Customization: We offer tailored packages and personalized attention to ensure you shine brightest this festive season.",
      ]}
    />
  </div>

  <div id="gallery" data-section="gallery">
      <FeatureCardTwentyFive
      animationType="depth-3d"
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          title: "Elegant Bridal Makeovers",
          description: "Flawless finishes and intricate details for your special day.",
          icon: Heart,
          mediaItems: [
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EEjkhEJtA5sHQoF8CfLzo2BHNk/uploaded-1779752565302-v3msa4t3.jpg?_wi=2",
              imageAlt: "Bridal makeup close-up",
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EEjkhEJtA5sHQoF8CfLzo2BHNk/uploaded-1779752565303-xxgoebba.jpg?_wi=2",
              imageAlt: "Bridal hair styling",
            },
          ],
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EEjkhEJtA5sHQoF8CfLzo2BHNk/uploaded-1779752565303-d3rch0wd.jpg?_wi=2",
          imageAlt: "User provided image",
        },
        {
          title: "Glamorous Party Looks",
          description: "Sparkle and shine at every event with our expert party makeup.",
          icon: Sparkles,
          mediaItems: [
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EEjkhEJtA5sHQoF8CfLzo2BHNk/uploaded-1779752565303-llz78flh.jpg?_wi=2",
              imageAlt: "Party makeup with glitter",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/natural-woman-studio-medium-shot_23-2148398576.jpg?_wi=2",
              imageAlt: "Hair updo for party",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-young-woman-wearing-sari_23-2149503001.jpg?_wi=2",
          imageAlt: "User provided image",
        },
        {
          title: "Intricate Mehndi Designs",
          description: "Traditional and contemporary henna artistry to adorn your hands beautifully.",
          icon: Leaf,
          mediaItems: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/gorgeous-ballet-dancer-ballerina-pointe-girl-by-window_1157-43902.jpg",
              imageAlt: "Detailed bridal mehndi design",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/full-portrait-sexy-girl-with-gold-hair-pink-dress-new-year-hat-isolated-white_231208-5023.jpg",
              imageAlt: "Modern mehndi design",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-caucasian-bride-getting-ready_1153-9831.jpg?_wi=2",
          imageAlt: "User provided image",
        },
      ]}
      title="Our Festive Creations Gallery"
      description="Browse through our exquisite work, showcasing bridal, party, and mehndi artistry."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardThirteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Ayesha Khan",
          handle: "@AyeshaK",
          testimonial: "BJ Saloon made my Eid absolutely perfect! The bridal makeup was stunning and lasted all day. Highly recommend their professional service!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/business-woman-portrait_93675-133099.jpg",
          imageAlt: "Client Ayesha Khan",
        },
        {
          id: "2",
          name: "Fatima Zafar",
          handle: "@FatimaZ",
          testimonial: "The party makeup was incredible. I received so many compliments! The staff are so friendly and talented. A true luxury experience.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/waistup-friendly-charming-elegant-blond-girl-long-hairstyle-silver-stylish-dress-smiling-amused-l_1258-137165.jpg",
          imageAlt: "Client Fatima Zafar",
        },
        {
          id: "3",
          name: "Sara Ahmed",
          handle: "@SaraA",
          testimonial: "I always trust BJ Saloon for my hair styling needs. They perfectly capture the look I want, every single time. My hair looked amazing for Eid!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-person-wearing-make-up-liner_23-2149198482.jpg",
          imageAlt: "Client Sara Ahmed",
        },
        {
          id: "4",
          name: "Zainab Ali",
          handle: "@ZainabA",
          testimonial: "The mehndi designs here are truly artistic and unique. I loved my festive henna for Eid. The attention to detail is remarkable.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/curly-lady-reaches-out-her-hand-man-sitting-before-bright-window-morning_1304-3321.jpg",
          imageAlt: "Client Zainab Ali",
        },
        {
          id: "5",
          name: "Hina Tariq",
          handle: "@HinaT",
          testimonial: "My facial left my skin glowing and refreshed, just in time for Eid festivities. The ambiance is so relaxing. Can't wait to visit again!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/expressive-woman-is-posing-house_344912-160.jpg",
          imageAlt: "Client Hina Tariq",
        },
        {
          id: "6",
          name: "Minahil Usman",
          handle: "@MinahilU",
          testimonial: "Professional and courteous service. My party makeup was absolutely perfect for the Eid dinner. Thank you, BJ Saloon!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/relaxed-woman-warm-sweater-sitting-looking-camera-high-quality-photo_114579-31516.jpg",
          imageAlt: "Client Minahil Usman",
        },
      ]}
      showRating={true}
      title="What Our Clients Say"
      description="Hear from our happy clients about their memorable experiences at BJ Saloon Lahore."
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={[
        "Glamour Magazine",
        "Beauty Bloggers",
        "Local Celebrities",
        "Fashionistas",
        "Lahore Events",
        "Bridal Dreams",
        "Festive Glow",
      ]}
      title="Trusted by Our Happy Clients"
      description="Join our community of delighted customers who choose BJ Saloon for their beauty needs."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "radial-gradient",
      }}
      tag="Connect"
      title="Book Your Eid Transformation"
      description="Ready to look your best this Eid? Contact us directly via WhatsApp to schedule your appointment now!"
      buttonText="Book Now for Eid"
      termsText="By clicking 'Book Now for Eid', you agree to connect with us via WhatsApp for appointment scheduling."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "Services",
          items: [
            {
              label: "Bridal Makeup",
              href: "#services",
            },
            {
              label: "Party Makeup",
              href: "#services",
            },
            {
              label: "Hair Styling",
              href: "#services",
            },
            {
              label: "Facial",
              href: "#services",
            },
            {
              label: "Mehndi",
              href: "#services",
            },
          ],
        },
        {
          title: "About Us",
          items: [
            {
              label: "Why Choose Us",
              href: "#why-choose-us",
            },
            {
              label: "Our Gallery",
              href: "#gallery",
            },
            {
              label: "Client Testimonials",
              href: "#testimonials",
            },
          ],
        },
        {
          title: "Contact",
          items: [
            {
              label: "Book Appointment",
              href: "#contact",
            },
            {
              label: "WhatsApp: 03360093234",
              href: "https://wa.me/923360093234",
            },
            {
              label: "Location: Lahore",
              href: "#",
            },
          ],
        },
      ]}
      logoText="BJ Saloon"
      copyrightText="© 2025 | BJ Saloon Lahore"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
