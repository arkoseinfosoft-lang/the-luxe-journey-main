import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { ChevronLeft, Wifi, Coffee, Bath, Tv, Wind, UtensilsCrossed, Sparkles, Car } from 'lucide-react';
import roomDeluxe from '@/assets/room-deluxe.jpg';
import roomExecutive from '@/assets/room-executive.jpg';
import roomSuite from '@/assets/room-suite.jpg';
import roomPresidential from '@/assets/room-presidential.jpg';

const roomsData: Record<string, {
  name: string;
  category: string;
  description: string;
  longDescription: string;
  price: number;
  size: string;
  beds: string;
  guests: string;
  image: string;
  features: string[];
  amenities: { icon: React.ElementType; name: string }[];
}> = {
  deluxe: {
    name: 'Deluxe Room',
    category: 'Rooms',
    description: 'Elegant comfort with stunning city views and modern amenities.',
    longDescription: 'Our Deluxe Rooms offer a perfect blend of comfort and sophistication. Thoughtfully designed with the modern traveler in mind, each room features floor-to-ceiling windows that frame spectacular city views, luxurious bedding with Egyptian cotton linens, and a marble-clad bathroom with a rainfall shower. The neutral palette and natural materials create a serene retreat from the world outside.',
    price: 450,
    size: '45 m²',
    beds: '1 King Bed',
    guests: '2 Guests',
    image: roomDeluxe,
    features: ['City View', 'Rain Shower', 'Mini Bar', 'Smart TV', 'Work Desk', 'In-Room Safe'],
    amenities: [
      { icon: Wifi, name: 'High-Speed WiFi' },
      { icon: Coffee, name: 'Nespresso Machine' },
      { icon: Bath, name: 'Rainfall Shower' },
      { icon: Tv, name: '55" Smart TV' },
      { icon: Wind, name: 'Climate Control' },
      { icon: Sparkles, name: 'Daily Housekeeping' },
    ],
  },
  executive: {
    name: 'Executive Room',
    category: 'Rooms',
    description: 'Refined space designed for the discerning business traveler.',
    longDescription: 'The Executive Room redefines business travel with its thoughtful blend of productivity and relaxation. A dedicated work area with ergonomic seating and high-speed connectivity ensures you stay productive, while the separate lounge area provides the perfect space to unwind. Butler service is available around the clock, and the Nespresso machine ensures your morning routine is never compromised.',
    price: 650,
    size: '65 m²',
    beds: '1 King Bed',
    guests: '2 Guests',
    image: roomExecutive,
    features: ['Work Desk', 'Lounge Area', 'Espresso Machine', 'Butler Service', 'Premium Minibar', 'Evening Turndown'],
    amenities: [
      { icon: Wifi, name: 'Business WiFi' },
      { icon: Coffee, name: 'Full Coffee Bar' },
      { icon: Bath, name: 'Deep Soaking Tub' },
      { icon: Tv, name: '65" Smart TV' },
      { icon: UtensilsCrossed, name: 'Room Dining' },
      { icon: Car, name: 'Valet Parking' },
    ],
  },
  suite: {
    name: 'Ocean Suite',
    category: 'Suites',
    description: 'Panoramic views of the Pacific with separate living area.',
    longDescription: 'Wake up to the sound of waves and endless ocean horizons in our Ocean Suite. This expansive accommodation features a separate living room that opens onto a private terrace, perfect for watching legendary California sunsets. The bedroom sanctuary includes a king-size bed positioned to capture the view, while the spa-inspired bathroom features both a deep soaking tub and a walk-in rain shower.',
    price: 950,
    size: '85 m²',
    beds: '1 King Bed',
    guests: '3 Guests',
    image: roomSuite,
    features: ['Ocean View', 'Living Room', 'Soaking Tub', 'Private Terrace', 'Premium Bar', 'Concierge Service'],
    amenities: [
      { icon: Wifi, name: 'Premium WiFi' },
      { icon: Coffee, name: 'In-Suite Bar' },
      { icon: Bath, name: 'Spa Bathroom' },
      { icon: Tv, name: '75" OLED TV' },
      { icon: UtensilsCrossed, name: 'Private Dining' },
      { icon: Sparkles, name: 'Twice Daily Service' },
    ],
  },
  presidential: {
    name: 'Presidential Suite',
    category: 'Suites',
    description: 'The pinnacle of luxury with grand piano and private chef kitchen.',
    longDescription: 'The Presidential Suite represents the absolute pinnacle of luxury hospitality. Spanning 180 square meters across the top floor, this magnificent residence features a grand piano in the formal living room, a fully equipped chef\'s kitchen for private dining experiences, and two master bedrooms each with its own spa bathroom. The wraparound terrace offers 360-degree views of the Pacific and surrounding mountains, while a dedicated butler ensures your every wish is anticipated.',
    price: 2500,
    size: '180 m²',
    beds: '2 King Beds',
    guests: '4 Guests',
    image: roomPresidential,
    features: ['Grand Piano', 'Private Chef', 'Spa Bath', 'Helipad Access', 'Wine Cellar', 'Private Elevator'],
    amenities: [
      { icon: Wifi, name: 'Dedicated Internet' },
      { icon: Coffee, name: 'Full Bar & Kitchen' },
      { icon: Bath, name: 'His & Hers Spa' },
      { icon: Tv, name: 'Home Theater' },
      { icon: UtensilsCrossed, name: 'Private Chef' },
      { icon: Car, name: 'Chauffeur Service' },
    ],
  },
};

const RoomDetail = () => {
  const { id } = useParams<{ id: string }>();
  const room = roomsData[id || 'deluxe'];

  if (!room) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <p>Room not found</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Back Button */}
      <div className="pt-24 pb-4 bg-background">
        <div className="container-luxury">
          <Link
            to="/rooms"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Back to Rooms</span>
          </Link>
        </div>
      </div>

      {/* Hero Image */}
      <section className="bg-background pb-12">
        <div className="container-luxury">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="relative aspect-[21/9] overflow-hidden rounded-lg"
          >
            <img
              src={room.image}
              alt={room.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 to-transparent" />
          </motion.div>
        </div>
      </section>

      {/* Room Details */}
      <section className="pb-24 bg-background">
        <div className="container-luxury">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <span className="section-subtitle text-primary">{room.category}</span>
                <h1 className="section-title mt-2">{room.name}</h1>
                <div className="flex gap-6 mt-4 text-muted-foreground">
                  <span>{room.size}</span>
                  <span>•</span>
                  <span>{room.beds}</span>
                  <span>•</span>
                  <span>{room.guests}</span>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="space-y-6"
              >
                <h2 className="text-2xl font-serif">About This Room</h2>
                <p className="text-muted-foreground leading-relaxed">
                  {room.longDescription}
                </p>
              </motion.div>

              {/* Features */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="space-y-6"
              >
                <h2 className="text-2xl font-serif">Room Features</h2>
                <div className="flex flex-wrap gap-3">
                  {room.features.map((feature) => (
                    <span
                      key={feature}
                      className="px-4 py-2 bg-secondary text-secondary-foreground rounded-sm"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </motion.div>

              {/* Amenities Grid */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="space-y-6"
              >
                <h2 className="text-2xl font-serif">Amenities</h2>
                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
                  {room.amenities.map((amenity) => (
                    <div
                      key={amenity.name}
                      className="flex items-center gap-4 p-4 bg-card rounded-lg"
                    >
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <amenity.icon className="w-5 h-5 text-primary" />
                      </div>
                      <span className="text-sm">{amenity.name}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Booking Sidebar */}
            <div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="sticky top-28 p-8 bg-card rounded-lg border border-border"
              >
                <div className="text-center mb-6">
                  <span className="text-3xl font-serif">${room.price}</span>
                  <span className="text-muted-foreground"> / night</span>
                </div>

                <Link
                  to="/contact"
                  className="block w-full btn-luxury-primary rounded-sm text-center mb-4"
                >
                  Book Now
                </Link>

                <button className="w-full btn-luxury-outline rounded-sm">
                  Check Availability
                </button>

                <p className="text-xs text-muted-foreground text-center mt-6">
                  Free cancellation up to 48 hours before check-in
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default RoomDetail;
