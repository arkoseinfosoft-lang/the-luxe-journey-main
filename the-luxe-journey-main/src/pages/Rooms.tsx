import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { cn } from '@/lib/utils';
import roomDeluxe from '@/assets/room-deluxe.jpg';
import roomExecutive from '@/assets/room-executive.jpg';
import roomSuite from '@/assets/room-suite.jpg';
import roomPresidential from '@/assets/room-presidential.jpg';

const categories = ['All', 'Rooms', 'Suites'];

const rooms = [
  {
    id: 'deluxe',
    name: 'Deluxe Room',
    category: 'Rooms',
    description: 'Elegant comfort with stunning city views and modern amenities.',
    price: 450,
    size: '45 m²',
    beds: '1 King Bed',
    guests: '2 Guests',
    image: roomDeluxe,
    features: ['City View', 'Rain Shower', 'Mini Bar', 'Smart TV'],
  },
  {
    id: 'executive',
    name: 'Executive Room',
    category: 'Rooms',
    description: 'Refined space designed for the discerning business traveler.',
    price: 650,
    size: '65 m²',
    beds: '1 King Bed',
    guests: '2 Guests',
    image: roomExecutive,
    features: ['Work Desk', 'Lounge Area', 'Espresso Machine', 'Butler Service'],
  },
  {
    id: 'suite',
    name: 'Ocean Suite',
    category: 'Suites',
    description: 'Panoramic views of the Pacific with separate living area.',
    price: 950,
    size: '85 m²',
    beds: '1 King Bed',
    guests: '3 Guests',
    image: roomSuite,
    features: ['Ocean View', 'Living Room', 'Soaking Tub', 'Private Terrace'],
  },
  {
    id: 'presidential',
    name: 'Presidential Suite',
    category: 'Suites',
    description: 'The pinnacle of luxury with grand piano and private chef kitchen.',
    price: 2500,
    size: '180 m²',
    beds: '2 King Beds',
    guests: '4 Guests',
    image: roomPresidential,
    features: ['Grand Piano', 'Private Chef', 'Spa Bath', 'Helipad Access'],
  },
];

const Rooms = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredRooms = rooms.filter(
    (room) => activeCategory === 'All' || room.category === activeCategory
  );

  return (
    <Layout>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-background">
        <div className="container-luxury">
          <SectionTitle
            subtitle="Accommodations"
            title="Rooms & Suites"
            description="Each space is a sanctuary of comfort, designed to exceed the expectations of even the most discerning travelers."
          />
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="pb-8 bg-background">
        <div className="container-luxury">
          <div className="flex justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  'px-6 py-2 text-sm font-medium transition-all duration-300 rounded-sm',
                  activeCategory === category
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                )}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Rooms Grid */}
      <section className="pb-24 bg-background">
        <div className="container-luxury">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid md:grid-cols-2 gap-8"
            >
              {filteredRooms.map((room, index) => (
                <motion.div
                  key={room.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="group luxury-card overflow-hidden"
                >
                  <Link to={`/rooms/${room.id}`}>
                    {/* Image */}
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <motion.img
                        src={room.image}
                        alt={room.name}
                        className="w-full h-full object-cover"
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.6 }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent" />
                      
                      {/* Price */}
                      <div className="absolute top-4 right-4 px-4 py-2 bg-background/90 backdrop-blur-sm rounded-sm">
                        <span className="text-sm font-medium">
                          From ${room.price}
                        </span>
                      </div>

                      {/* Quick Info */}
                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="text-xl font-serif text-white mb-2">
                          {room.name}
                        </h3>
                        <div className="flex gap-4 text-sm text-white/80">
                          <span>{room.size}</span>
                          <span>•</span>
                          <span>{room.beds}</span>
                          <span>•</span>
                          <span>{room.guests}</span>
                        </div>
                      </div>
                    </div>

                    {/* Details */}
                    <div className="p-6 space-y-4">
                      <p className="text-muted-foreground">{room.description}</p>
                      
                      {/* Features */}
                      <div className="flex flex-wrap gap-2">
                        {room.features.slice(0, 4).map((feature) => (
                          <span
                            key={feature}
                            className="px-3 py-1 bg-secondary text-secondary-foreground text-xs rounded-sm"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>

                      {/* CTA */}
                      <div className="flex items-center gap-2 text-primary font-medium pt-2 group-hover:gap-4 transition-all">
                        <span>View Details</span>
                        <span>→</span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </Layout>
  );
};

export default Rooms;
