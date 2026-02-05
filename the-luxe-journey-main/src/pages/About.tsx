import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { Layout } from '@/components/layout/Layout';
import { SectionTitle } from '@/components/ui/SectionTitle';
import lobbyImage from '@/assets/lobby.jpg';
import poolImage from '@/assets/pool.jpg';

const values = [
  {
    title: 'Heritage',
    description: 'Seven decades of hospitality excellence, rooted in tradition.',
  },
  {
    title: 'Craftsmanship',
    description: 'Every detail meticulously curated by master artisans.',
  },
  {
    title: 'Service',
    description: 'Anticipating needs before they arise, exceeding expectations.',
  },
  {
    title: 'Sustainability',
    description: 'Luxury that respects and preserves our natural world.',
  },
];

const milestones = [
  { year: '1952', event: 'The Aurelia opens its doors' },
  { year: '1978', event: 'First Michelin star awarded' },
  { year: '1995', event: 'Presidential Suite unveiled' },
  { year: '2010', event: 'Award-winning spa expansion' },
  { year: '2024', event: 'Complete heritage restoration' },
];

const About = () => {
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.timeline-item',
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          stagger: 0.2,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 70%',
          },
        }
      );
    }, timelineRef);

    return () => ctx.revert();
  }, []);

  return (
    <Layout>
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url(${lobbyImage})`,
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
          <span className="section-subtitle text-primary">Est. 1952</span>
          <h1 className="hero-headline mt-4">Our Story</h1>
        </motion.div>
      </section>

      {/* Story Section */}
      <section className="section-padding bg-background">
        <div className="container-luxury">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <SectionTitle
                subtitle="The Beginning"
                title="A Vision of Elegance"
                align="left"
              />
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p>
                  In 1952, visionary hotelier Alessandro Aurelia purchased a 
                  breathtaking clifftop estate overlooking the Pacific Ocean. 
                  His dream was simple yet ambitious: to create a sanctuary 
                  where guests could experience the art of living beautifully.
                </p>
                <p>
                  What began as a 24-room boutique retreat has blossomed into 
                  one of the world's most celebrated luxury destinations. Yet 
                  through seven decades of evolution, our founding principles 
                  remain unchanged: impeccable service, attention to every 
                  detail, and an unwavering commitment to creating moments 
                  that linger in memory.
                </p>
                <p>
                  Today, The Aurelia stands as a living monument to the 
                  original vision—a place where Mediterranean warmth meets 
                  California's casual elegance, where tradition embraces 
                  innovation, and where every guest becomes part of our story.
                </p>
              </div>
            </div>
            <div className="relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="aspect-[4/5] overflow-hidden rounded-lg"
              >
                <img
                  src={poolImage}
                  alt="The Aurelia Pool"
                  className="w-full h-full object-cover"
                />
              </motion.div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 border border-primary/30 rounded-lg -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-card">
        <div className="container-luxury">
          <SectionTitle
            subtitle="Our Philosophy"
            title="Pillars of Excellence"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-8 bg-background rounded-lg"
              >
                <h3 className="text-2xl font-serif mb-4">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-background">
        <div className="container-luxury">
          <SectionTitle
            subtitle="Our Journey"
            title="Seven Decades of Excellence"
          />
          <div ref={timelineRef} className="max-w-3xl mx-auto mt-16">
            {milestones.map((milestone, index) => (
              <div
                key={milestone.year}
                className="timeline-item flex items-center gap-8 mb-8"
              >
                <div className="w-24 text-right">
                  <span className="text-2xl font-serif text-primary">
                    {milestone.year}
                  </span>
                </div>
                <div className="w-4 h-4 rounded-full bg-primary flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-lg">{milestone.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
