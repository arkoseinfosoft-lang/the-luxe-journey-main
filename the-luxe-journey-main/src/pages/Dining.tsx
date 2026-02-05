import { motion } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { Clock, Wine, Coffee, Utensils } from 'lucide-react';
import diningImage from '@/assets/dining.jpg';
import lobbyImage from '@/assets/lobby.jpg';

const venues = [
  {
    name: 'Aurelius Restaurant',
    type: 'Fine Dining',
    description: 'Our award-winning flagship restaurant showcases the finest Mediterranean cuisine, reimagined through a contemporary lens. Executive Chef Maria Castellanos crafts seasonal tasting menus that celebrate local ingredients with European technique.',
    cuisine: 'Mediterranean Fine Dining',
    hours: 'Dinner: 6:00 PM - 10:30 PM',
    dress: 'Smart Elegant',
    image: diningImage,
    icon: Utensils,
  },
  {
    name: 'The Cellar Bar',
    type: 'Wine & Cocktails',
    description: 'Descend into our intimate wine cellar, home to over 3,000 bottles from the world\'s most prestigious vineyards. Our sommelier team curates rare vintages alongside signature cocktails crafted with house-made ingredients.',
    cuisine: 'Wine & Small Plates',
    hours: '5:00 PM - 1:00 AM',
    dress: 'Smart Casual',
    image: lobbyImage,
    icon: Wine,
  },
];

const menuHighlights = [
  {
    category: 'Starters',
    items: [
      { name: 'Burrata Caprese', description: 'Heirloom tomatoes, basil oil, aged balsamic', price: 28 },
      { name: 'Tuna Tartare', description: 'Avocado, sesame, ponzu, wonton crisps', price: 32 },
      { name: 'Lobster Bisque', description: 'Cognac cream, fresh chives', price: 26 },
    ],
  },
  {
    category: 'Main Courses',
    items: [
      { name: 'Wagyu Ribeye', description: 'Truffle pomme purée, bone marrow jus', price: 95 },
      { name: 'Dover Sole', description: 'Lemon butter, capers, wilted spinach', price: 78 },
      { name: 'Risotto Nero', description: 'Squid ink, seared scallops, saffron', price: 52 },
    ],
  },
];

const Dining = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url(${diningImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-foreground/60" />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center text-white px-6"
        >
          <span className="section-subtitle text-primary">Culinary Arts</span>
          <h1 className="hero-headline mt-4">Dining</h1>
        </motion.div>
      </section>

      {/* Intro */}
      <section className="section-padding bg-background">
        <div className="container-luxury text-center">
          <SectionTitle
            subtitle="Gastronomic Excellence"
            title="A Feast for Every Sense"
            description="From intimate fine dining to casual poolside fare, The Aurelia offers a culinary journey that celebrates the art of hospitality."
          />
        </div>
      </section>

      {/* Venues */}
      <section className="pb-24 bg-background">
        <div className="container-luxury space-y-24">
          {venues.map((venue, index) => {
            const imageRef = useScrollReveal<HTMLDivElement>();
            const isReversed = index % 2 === 1;

            return (
              <div
                key={venue.name}
                className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${
                  isReversed ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div
                  ref={imageRef}
                  className={`relative ${isReversed ? 'lg:order-2' : ''}`}
                >
                  <div className="aspect-[4/3] overflow-hidden rounded-lg">
                    <motion.img
                      src={venue.image}
                      alt={venue.name}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.6 }}
                    />
                  </div>
                </div>

                <div className={`space-y-6 ${isReversed ? 'lg:order-1' : ''}`}>
                  <div>
                    <span className="section-subtitle text-primary">{venue.type}</span>
                    <h2 className="text-3xl md:text-4xl font-serif mt-2">{venue.name}</h2>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    {venue.description}
                  </p>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="flex items-center gap-3">
                      <venue.icon className="w-5 h-5 text-primary" />
                      <span className="text-sm">{venue.cuisine}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Clock className="w-5 h-5 text-primary" />
                      <span className="text-sm">{venue.hours}</span>
                    </div>
                  </div>
                  <button className="btn-luxury-primary rounded-sm">
                    Reserve a Table
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Sample Menu */}
      <section className="section-padding bg-card">
        <div className="container-luxury">
          <SectionTitle
            subtitle="Taste of Aurelius"
            title="Sample Menu"
          />

          <div className="grid md:grid-cols-2 gap-12 mt-16 max-w-4xl mx-auto">
            {menuHighlights.map((section) => (
              <div key={section.category}>
                <h3 className="text-2xl font-serif mb-6">{section.category}</h3>
                <div className="space-y-6">
                  {section.items.map((item) => (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      className="flex justify-between items-start gap-4"
                    >
                      <div>
                        <h4 className="font-medium">{item.name}</h4>
                        <p className="text-sm text-muted-foreground mt-1">
                          {item.description}
                        </p>
                      </div>
                      <span className="text-primary font-medium">${item.price}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Dining;
