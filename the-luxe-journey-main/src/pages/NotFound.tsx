import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <Layout>
      <section className="min-h-[80vh] flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center px-6"
        >
          <span className="section-subtitle text-primary">Error 404</span>
          <h1 className="hero-headline mt-4 mb-6">Page Not Found</h1>
          <p className="text-muted-foreground text-lg mb-10 max-w-md mx-auto">
            The page you are looking for seems to have wandered off. 
            Let us guide you back to comfort.
          </p>
          <Link
            to="/"
            className="btn-luxury-primary rounded-sm"
          >
            Return to Home
          </Link>
        </motion.div>
      </section>
    </Layout>
  );
};

export default NotFound;
