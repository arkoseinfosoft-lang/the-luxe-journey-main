import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import roomDeluxe from '@/assets/room-deluxe.jpg';
import roomExecutive from '@/assets/room-executive.jpg';
import roomSuite from '@/assets/room-suite.jpg';
import roomPresidential from '@/assets/room-presidential.jpg';

const rooms = [
  {
    id: 'deluxe',
    name: 'Deluxe Room',
    description: 'Elegant comfort with city views',
    price: 'From $450',
    image: roomDeluxe,
    size: '45 m²',
  },
  {
    id: 'executive',
    name: 'Executive Suite',
    description: 'Refined space for the discerning traveler',
    price: 'From $650',
    image: roomExecutive,
    size: '65 m²',
  },
  {
    id: 'suite',
    name: 'Ocean Suite',
    description: 'Panoramic views of the Pacific',
    price: 'From $950',
    image: roomSuite,
    size: '85 m²',
  },
  {
    id: 'presidential',
    name: 'Presidential Suite',
    description: 'The pinnacle of luxury living',
    price: 'From $2,500',
    image: roomPresidential,
    size: '180 m²',
  },
];

export const RoomsPreview = () => {
  return (
    <section className="section-padding bg-card">
      <div className="container-luxury">
        <SectionTitle
          subtitle="Accommodations"
          title="Rooms & Suites"
          description="Each room tells its own story of comfort and elegance, designed to exceed the expectations of even the most discerning guests."
        />

        <div className="grid md:grid-cols-2 gap-8 mt-16">
          {rooms.map((room, index) => (
            <RoomCard key={room.id} room={room} index={index} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/rooms"
            className="btn-luxury-outline rounded-sm"
          >
            View All Rooms
          </Link>
        </div>
      </div>
    </section>
  );
};

interface RoomCardProps {
  room: typeof rooms[0];
  index: number;
}

const RoomCard = ({ room, index }: RoomCardProps) => {
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <motion.div
      ref={ref}
      className="group luxury-card"
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <Link to={`/rooms/${room.id}`}>
        <div className="relative aspect-[16/10] overflow-hidden">
          <motion.img
            src={room.image}
            alt={room.name}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          />
          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-colors duration-500" />
          
          {/* Price Tag */}
          <div className="absolute top-4 right-4 px-4 py-2 bg-background/90 backdrop-blur-sm rounded-sm">
            <span className="text-sm font-medium">{room.price}</span>
          </div>
        </div>

        <div className="p-6 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-serif">{room.name}</h3>
            <span className="text-sm text-muted-foreground">{room.size}</span>
          </div>
          <p className="text-muted-foreground">{room.description}</p>
          
          {/* CTA that slides in */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileHover={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 text-primary pt-2"
          >
            <span className="text-sm font-medium group-hover:opacity-100 opacity-0 transition-opacity duration-300">
              View Details
            </span>
            <span className="group-hover:translate-x-2 transition-transform duration-300">→</span>
          </motion.div>
        </div>
      </Link>
    </motion.div>
  );
};
