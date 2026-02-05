import { motion } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { Clock, Droplets, Leaf, Heart } from 'lucide-react';
import spaImage from '@/assets/spa.jpg';
import poolImage from '@/assets/pool.jpg';

const treatments = [
  {
    name: 'Aurelia Signature Journey',
    duration: '120 min',
    price: 450,
    description: 'Our signature treatment combines ancient Ayurvedic techniques with modern wellness practices. Includes full body massage, facial, and meditation.',
    icon: Heart,
  },
  {
    name: 'Ocean Stone Therapy',
    duration: '90 min',
    price: 280,
    description: 'Heated basalt stones placed along energy meridians, combined with deep tissue massage using Pacific seaweed oils.',
    icon: Droplets,
  },
  {
    name: 'Botanical Facial',
    duration: '75 min',
    price: 220,
    description: 'Customized facial using organic botanicals and marine extracts. Includes LED therapy and lymphatic drainage.',
    icon: Leaf,
  },
  {
    name: 'Couples Retreat',
    duration: '150 min',
    price: 750,
    description: 'Private suite experience for two. Includes champagne, synchronized massage, and aromatic bath ritual.',
    icon: Heart,
  },
];

const facilities = [
  'Heated Infinity Pool',
  'Steam Room & Sauna',
  'Ice Fountain',
  'Meditation Garden',
  'Yoga Studio',
  'Hair & Beauty Salon',
  'Fitness Center',
  'Vitality Pool',
];

const Spa = () => {
  const heroRef = useScrollReveal<HTMLDivElement>();

  return (
    <Layout>
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url(${spaImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-foreground/50" />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center text-white px-6"
        >
          <span className="section-subtitle text-primary">Wellness Sanctuary</span>
          <h1 className="hero-headline mt-4">The Spa</h1>
        </motion.div>
      </section>

      {/* Intro */}
      <section className="section-padding bg-background">
        <div className="container-luxury">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <SectionTitle
                subtitle="Serenity Awaits"
                title="A Sanctuary for the Soul"
                align="left"
              />
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p>
                  The Aurelia Spa is a 25,000 square foot haven of tranquility, 
                  designed to restore balance between body, mind, and spirit. 
                  Our holistic approach draws from ancient healing traditions 
                  of the Mediterranean, Asia, and the Americas.
                </p>
                <p>
                  Every treatment begins with a personal consultation, ensuring 
                  your experience is tailored to your unique needs. Our expert 
                  therapists use only the finest organic products, many crafted 
                  exclusively for The Aurelia.
                </p>
              </div>
              <button className="btn-luxury-primary rounded-sm">
                Book a Treatment
              </button>
            </div>

            <div ref={heroRef} className="relative">
              <div className="aspect-[4/5] overflow-hidden rounded-lg">
                <motion.img
                  src={poolImage}
                  alt="Spa Pool"
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.6 }}
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-48 h-48 border border-primary/30 rounded-lg -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Treatments */}
      <section className="section-padding bg-card">
        <div className="container-luxury">
          <SectionTitle
            subtitle="Treatments"
            title="Signature Experiences"
          />

          <div className="grid md:grid-cols-2 gap-8 mt-16">
            {treatments.map((treatment, index) => (
              <motion.div
                key={treatment.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="luxury-card p-8 group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <treatment.icon className="w-6 h-6 text-primary" />
                  </div>
                  <span className="text-2xl font-serif text-primary">
                    ${treatment.price}
                  </span>
                </div>
                <h3 className="text-xl font-serif mb-2">{treatment.name}</h3>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                  <Clock className="w-4 h-4" />
                  <span>{treatment.duration}</span>
                </div>
                <p className="text-muted-foreground">{treatment.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="section-padding bg-background">
        <div className="container-luxury">
          <SectionTitle
            subtitle="Wellness Amenities"
            title="Spa Facilities"
            description="Complimentary access to all facilities with any spa treatment."
          />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
            {facilities.map((facility, index) => (
              <motion.div
                key={facility}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="p-6 bg-card rounded-lg text-center hover:bg-secondary transition-colors"
              >
                <span className="text-sm font-medium">{facility}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Spa;
