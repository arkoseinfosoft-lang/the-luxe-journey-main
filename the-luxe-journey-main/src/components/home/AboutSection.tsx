import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import lobbyImage from '@/assets/lobby.jpg';

export const AboutSection = () => {
  const imageRef = useScrollReveal<HTMLDivElement>();

  return (
    <section className="section-padding bg-background">
      <div className="container-luxury">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div ref={imageRef} className="relative">
            <div className="aspect-[4/5] overflow-hidden rounded-lg">
              <motion.img
                src={lobbyImage}
                alt="The Aurelia Lobby"
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
            {/* Decorative Element */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 border border-primary/30 rounded-lg -z-10" />
          </div>

          {/* Content */}
          <div className="space-y-8">
            <SectionTitle
              subtitle="Our Story"
              title="A Legacy of Luxury"
              align="left"
            />
            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p>
                Nestled along the sun-kissed California coastline, The Aurelia 
                stands as a testament to timeless elegance and unparalleled 
                hospitality. Since 1952, we have welcomed discerning travelers 
                seeking refuge from the ordinary.
              </p>
              <p>
                Every corner of our property tells a story of craftsmanship, 
                from the hand-laid marble floors to the bespoke furnishings 
                that grace each suite. Our commitment to excellence extends 
                beyond aesthetics to the very heart of our service philosophy.
              </p>
            </div>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-primary font-medium group"
            >
              <span>Discover Our Heritage</span>
              <motion.span
                className="inline-block"
                initial={{ x: 0 }}
                whileHover={{ x: 5 }}
              >
                →
              </motion.span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
