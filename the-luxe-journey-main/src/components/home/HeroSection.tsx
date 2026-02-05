import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollIndicator } from '@/components/ui/ScrollIndicator';
import heroImage from '@/assets/hero-hotel.jpg';

export const HeroSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subtextRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Image parallax reveal
      tl.fromTo(
        imageRef.current,
        { scale: 1.2, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.5 }
      );

      // Headline reveal
      tl.fromTo(
        headlineRef.current,
        { y: 100, opacity: 0 },
        { y: 0, opacity: 1, duration: 1 },
        '-=0.8'
      );

      // Subtext reveal
      tl.fromTo(
        subtextRef.current,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 },
        '-=0.5'
      );

      // CTA reveal
      tl.fromTo(
        ctaRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 },
        '-=0.3'
      );

      // Parallax on scroll
      gsap.to(imageRef.current, {
        y: 100,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Overlay */}
      <div
        ref={imageRef}
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/40 via-foreground/30 to-foreground/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <h1
          ref={headlineRef}
          className="hero-headline text-white mb-6"
        >
          Where Every Stay
          <br />
          <span className="text-gold-gradient italic">is Poetry.</span>
        </h1>

        <p
          ref={subtextRef}
          className="hero-subheadline text-white/80 mb-10 max-w-xl mx-auto"
        >
          Experience timeless luxury redefined at The Aurelia, 
          where Mediterranean elegance meets modern sophistication.
        </p>

        <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/rooms"
            className="btn-luxury-primary text-sm rounded-sm"
          >
            View Rooms
          </Link>
          <Link
            to="/contact"
            className="btn-luxury border border-white/30 bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 text-sm rounded-sm"
          >
            Book Now
          </Link>
        </div>
      </div>

      {/* Scroll Indicator */}
      <ScrollIndicator />

      {/* Vignette Effect */}
      <div className="absolute inset-0 pointer-events-none vignette z-20" />
    </section>
  );
};
