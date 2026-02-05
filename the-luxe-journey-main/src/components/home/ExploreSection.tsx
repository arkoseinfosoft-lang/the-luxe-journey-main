import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import poolImage from '@/assets/pool.jpg';

export const ExploreSection = () => {
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <section className="section-padding bg-background relative overflow-hidden">
      <div className="container-luxury relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div className="space-y-8 order-2 lg:order-1">
            <SectionTitle
              subtitle="Virtual Experience"
              title="Explore in 360°"
              align="left"
            />
            <p className="text-muted-foreground leading-relaxed">
              Step into our world before you arrive. Our immersive 360° virtual 
              tour allows you to explore every corner of The Aurelia, from the 
              grand lobby to the infinity pool overlooking the Pacific Ocean.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-3 text-sm">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span className="text-muted-foreground">Interactive Hotspots</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span className="text-muted-foreground">Drag to Explore</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span className="text-muted-foreground">HD Quality</span>
              </div>
            </div>
            <Link
              to="/explore"
              className="btn-luxury-primary rounded-sm inline-flex items-center gap-3"
            >
              <span>Start Virtual Tour</span>
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                ○
              </motion.span>
            </Link>
          </div>

          {/* Image */}
          <div ref={ref} className="relative order-1 lg:order-2">
            <div className="aspect-video overflow-hidden rounded-lg">
              <motion.img
                src={poolImage}
                alt="The Aurelia Pool"
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              />
              {/* Play-like overlay */}
              <div className="absolute inset-0 flex items-center justify-center bg-foreground/20">
                <motion.div
                  className="w-20 h-20 rounded-full bg-primary/90 flex items-center justify-center cursor-pointer gold-glow"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="text-primary-foreground font-serif text-xl">360°</span>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
