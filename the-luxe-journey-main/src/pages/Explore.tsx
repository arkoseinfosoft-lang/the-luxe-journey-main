import { useState, useRef, Suspense, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Environment, Html, useProgress } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { SectionTitle } from '@/components/ui/SectionTitle';
import * as THREE from 'three';

// Panorama locations
const locations = [
  { 
    id: 'exterior', 
    name: 'Hotel Exterior', 
    description: 'Mediterranean architecture at golden hour',
    color: '#E8D5B7'
  },
  { 
    id: 'lobby', 
    name: 'Grand Lobby', 
    description: 'Crystal chandeliers and marble floors',
    color: '#F5E6D3'
  },
  { 
    id: 'suite', 
    name: 'Ocean Suite', 
    description: 'Panoramic Pacific views',
    color: '#D4E7ED'
  },
  { 
    id: 'pool', 
    name: 'Infinity Pool', 
    description: 'Sunset terrace experience',
    color: '#E8D0A8'
  },
];

// Hotspot data for each location
const hotspots: Record<string, { position: [number, number, number]; label: string; description: string }[]> = {
  exterior: [
    { position: [-3, 0, -2], label: 'Main Entrance', description: 'Welcome to The Aurelia' },
    { position: [2, 1, -3], label: 'Valet Service', description: '24/7 complimentary valet' },
  ],
  lobby: [
    { position: [-2, 0, -3], label: 'Reception', description: 'Multilingual concierge service' },
    { position: [3, 0.5, -2], label: 'Lounge', description: 'Afternoon tea & cocktails' },
  ],
  suite: [
    { position: [-2, 0, -3], label: 'Ocean View', description: 'Floor-to-ceiling windows' },
    { position: [2, 0, -2], label: 'Private Terrace', description: 'Morning coffee spot' },
  ],
  pool: [
    { position: [0, -0.5, -3], label: 'Infinity Edge', description: 'Vanishing horizon effect' },
    { position: [-3, 0, -1], label: 'Cabanas', description: 'Private poolside retreat' },
  ],
};

function Loader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div className="text-center">
        <div className="w-16 h-16 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-sm text-muted-foreground">{progress.toFixed(0)}% loaded</p>
      </div>
    </Html>
  );
}

interface HotspotProps {
  position: [number, number, number];
  label: string;
  description: string;
  onClick: () => void;
}

function Hotspot({ position, label, description, onClick }: HotspotProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <group position={position}>
      <Html center>
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="relative cursor-pointer"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onClick={onClick}
        >
          {/* Pulse ring */}
          <div className="absolute inset-0 w-8 h-8 rounded-full bg-primary/30 animate-ping" />
          
          {/* Main dot */}
          <div className="w-8 h-8 rounded-full bg-primary/80 backdrop-blur-sm flex items-center justify-center gold-glow">
            <div className="w-3 h-3 rounded-full bg-white" />
          </div>

          {/* Tooltip */}
          <AnimatePresence>
            {hovered && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.9 }}
                className="absolute left-1/2 -translate-x-1/2 bottom-full mb-3 w-48 p-3 bg-background/95 backdrop-blur-md rounded-lg shadow-lg border border-border"
              >
                <h4 className="font-medium text-sm">{label}</h4>
                <p className="text-xs text-muted-foreground mt-1">{description}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </Html>
    </group>
  );
}

interface PanoramaSphereProps {
  color: string;
  locationId: string;
  onHotspotClick: (label: string) => void;
}

function PanoramaSphere({ color, locationId, onHotspotClick }: PanoramaSphereProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  // Auto-rotation
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.02;
    }
  });

  const locationHotspots = hotspots[locationId] || [];

  return (
    <>
      {/* Panorama sphere with gradient */}
      <mesh ref={meshRef} scale={[-1, 1, 1]}>
        <sphereGeometry args={[10, 64, 32]} />
        <meshBasicMaterial 
          color={color} 
          side={THREE.BackSide}
        />
      </mesh>

      {/* Ambient lighting simulation */}
      <mesh>
        <sphereGeometry args={[9.8, 32, 16]} />
        <meshBasicMaterial
          color={color}
          side={THREE.BackSide}
          transparent
          opacity={0.3}
        />
      </mesh>

      {/* Hotspots */}
      {locationHotspots.map((hotspot, index) => (
        <Hotspot
          key={index}
          position={hotspot.position}
          label={hotspot.label}
          description={hotspot.description}
          onClick={() => onHotspotClick(hotspot.label)}
        />
      ))}
    </>
  );
}

function CameraController() {
  const { camera } = useThree();
  
  useEffect(() => {
    camera.position.set(0, 0, 0.1);
  }, [camera]);

  return (
    <OrbitControls
      enableZoom={true}
      enablePan={false}
      minDistance={0.1}
      maxDistance={0.5}
      rotateSpeed={0.3}
      zoomSpeed={0.5}
      minPolarAngle={Math.PI * 0.3}
      maxPolarAngle={Math.PI * 0.7}
    />
  );
}

const Explore = () => {
  const [activeLocation, setActiveLocation] = useState(locations[0]);
  const [notification, setNotification] = useState<string | null>(null);

  const handleHotspotClick = (label: string) => {
    setNotification(label);
    setTimeout(() => setNotification(null), 3000);
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="pt-32 pb-8 bg-background">
        <div className="container-luxury">
          <SectionTitle
            subtitle="Virtual Tour"
            title="Explore The Aurelia in 360°"
            description="Drag to look around, scroll to zoom. Click on hotspots to discover details about our spaces."
          />
        </div>
      </section>

      {/* 360 Viewer */}
      <section className="pb-8 bg-background">
        <div className="container-luxury">
          <div className="relative aspect-video rounded-lg overflow-hidden bg-card">
            {/* Canvas */}
            <Canvas camera={{ fov: 75, near: 0.1, far: 1000 }}>
              <Suspense fallback={<Loader />}>
                <CameraController />
                <PanoramaSphere 
                  color={activeLocation.color} 
                  locationId={activeLocation.id}
                  onHotspotClick={handleHotspotClick}
                />
                <ambientLight intensity={0.5} />
              </Suspense>
            </Canvas>

            {/* Vignette overlay */}
            <div className="absolute inset-0 pointer-events-none vignette" />

            {/* Location Info */}
            <motion.div
              key={activeLocation.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="absolute top-6 left-6 p-4 bg-background/90 backdrop-blur-sm rounded-lg max-w-xs"
            >
              <h3 className="font-serif text-lg">{activeLocation.name}</h3>
              <p className="text-sm text-muted-foreground mt-1">
                {activeLocation.description}
              </p>
            </motion.div>

            {/* Controls hint */}
            <div className="absolute bottom-6 left-6 text-xs text-white/70 bg-foreground/50 backdrop-blur-sm px-3 py-2 rounded-sm">
              Drag to rotate • Scroll to zoom
            </div>

            {/* Hotspot notification */}
            <AnimatePresence>
              {notification && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  className="absolute bottom-6 right-6 px-4 py-2 bg-primary text-primary-foreground rounded-sm"
                >
                  {notification}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Location Selector */}
      <section className="pb-24 bg-background">
        <div className="container-luxury">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {locations.map((location) => (
              <motion.button
                key={location.id}
                onClick={() => setActiveLocation(location)}
                className={`p-6 rounded-lg text-left transition-all ${
                  activeLocation.id === location.id
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-card hover:bg-secondary'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div 
                  className="w-8 h-8 rounded-full mb-4"
                  style={{ backgroundColor: location.color }}
                />
                <h4 className="font-medium">{location.name}</h4>
                <p className={`text-sm mt-1 ${
                  activeLocation.id === location.id
                    ? 'text-primary-foreground/70'
                    : 'text-muted-foreground'
                }`}>
                  {location.description}
                </p>
              </motion.button>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Explore;
