import { motion } from 'framer-motion';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { Utensils, Wine, Coffee, Cake } from 'lucide-react';
import diningImage from '@/assets/dining.jpg';

const features = [
  {
    icon: Utensils,
    title: 'Aurelius Restaurant',
    description: 'Award-winning Mediterranean cuisine',
  },
  {
    icon: Wine,
    title: 'The Cellar Bar',
    description: 'Rare vintages and craft cocktails',
  },
  {
    icon: Coffee,
    title: 'Terrace Café',
    description: 'Ocean-view morning rituals',
  },
  {
    icon: Cake,
    title: 'Private Dining',
    description: 'Bespoke culinary experiences',
  },
];

export const DiningPreview = () => {
  const imageRef = useScrollReveal<HTMLDivElement>();

  return (
    <section className="section-padding bg-card">
      <div className="container-luxury">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div ref={imageRef} className="relative">
            <div className="aspect-square overflow-hidden rounded-lg">
              <motion.img
                src={diningImage}
                alt="Fine Dining"
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
          </div>

          {/* Content */}
          <div className="space-y-10">
            <SectionTitle
              subtitle="Culinary Excellence"
              title="A Feast for the Senses"
              align="left"
            />

            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-4 group"
                >
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-medium">{feature.title}</h4>
                    <p className="text-sm text-muted-foreground mt-1">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
