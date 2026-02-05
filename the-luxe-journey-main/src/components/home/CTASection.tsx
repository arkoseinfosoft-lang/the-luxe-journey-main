import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export const CTASection = () => {
  return (
    <section className="py-24 md:py-32 bg-gradient-to-br from-primary/10 via-background to-primary/5 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="container-luxury relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto"
        >
          <span className="section-subtitle text-primary">Begin Your Journey</span>
          <h2 className="section-title mt-4 mb-8">
            Ready to Experience
            <br />
            <span className="italic">Timeless Luxury?</span>
          </h2>
          <p className="text-muted-foreground text-lg mb-10 max-w-xl mx-auto">
            Let us craft an unforgettable stay tailored to your desires. 
            Our concierge team awaits your call.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="btn-luxury-primary rounded-sm"
            >
              Book Your Stay
            </Link>
            <a
              href="tel:+15551234567"
              className="btn-luxury-outline rounded-sm"
            >
              +1 (555) 123-4567
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
