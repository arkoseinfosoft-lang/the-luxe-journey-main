import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { SectionTitle } from '@/components/ui/SectionTitle';

const testimonials = [
  {
    quote: "An extraordinary experience from the moment we arrived. The attention to detail is unmatched.",
    author: "Victoria Sterling",
    role: "Travel & Leisure",
    rating: 5,
  },
  {
    quote: "The Aurelia redefines what luxury hospitality should be. Simply transcendent.",
    author: "Marcus Chen",
    role: "Forbes Travel Guide",
    rating: 5,
  },
  {
    quote: "Every stay feels like coming home to a place where dreams are the standard.",
    author: "Isabella Romano",
    role: "Condé Nast Traveler",
    rating: 5,
  },
];

export const TestimonialsSection = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container-luxury">
        <SectionTitle
          subtitle="Guest Experiences"
          title="Words from Our Guests"
        />

        <div className="grid md:grid-cols-3 gap-8 mt-16">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.author}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              viewport={{ once: true }}
              className="luxury-card p-8 text-center"
            >
              {/* Stars */}
              <div className="flex justify-center gap-1 mb-6">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-primary text-primary"
                  />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-lg font-serif italic leading-relaxed mb-6">
                "{testimonial.quote}"
              </blockquote>

              {/* Author */}
              <div>
                <p className="font-medium">{testimonial.author}</p>
                <p className="text-sm text-muted-foreground mt-1">
                  {testimonial.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
