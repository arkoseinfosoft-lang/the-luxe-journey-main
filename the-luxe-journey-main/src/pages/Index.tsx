import { Layout } from '@/components/layout/Layout';
import { HeroSection } from '@/components/home/HeroSection';
import { AboutSection } from '@/components/home/AboutSection';
import { RoomsPreview } from '@/components/home/RoomsPreview';
import { ExploreSection } from '@/components/home/ExploreSection';
import { DiningPreview } from '@/components/home/DiningPreview';
import { TestimonialsSection } from '@/components/home/TestimonialsSection';
import { CTASection } from '@/components/home/CTASection';

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <AboutSection />
      <RoomsPreview />
      <ExploreSection />
      <DiningPreview />
      <TestimonialsSection />
      <CTASection />
    </Layout>
  );
};

export default Index;
