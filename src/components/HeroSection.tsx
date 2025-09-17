
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import ThreeDScene from "./ThreeDScene";
import { useAuth } from "@/utils/auth";

const HeroSection = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();

  // Determine CTA button based on auth state
  const getPrimaryCta = () => {
    if (!isAuthenticated) {
      return (
        <Button 
          className="bg-legal-accent hover:bg-legal-accent/90 text-white text-lg px-8 py-6"
          onClick={() => navigate('/register')}
        >
          Get Started
        </Button>
      );
    }

    // User is authenticated, show dashboard button based on role
    return (
      <Button 
        className="bg-legal-accent hover:bg-legal-accent/90 text-white text-lg px-8 py-6"
        onClick={() => navigate(`/${user?.role}/dashboard`)}
      >
        Go to Dashboard
      </Button>
    );
  };

  return (
    <div className="relative min-h-screen flex items-center">
      {/* Background overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-50/50 to-white dark:from-gray-900/50 dark:to-gray-900 -z-10" />

      {/* 3D scene absolute positioned behind content */}
      <div className="absolute inset-0 opacity-70 -z-10">
        <ThreeDScene className="h-full" />
      </div>

      <div className="container mx-auto px-4 pt-24 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-legal-dark dark:text-white font-playfair leading-tight">
              Protecting <span className="text-legal-protection">Children</span> Through{" "}
              <span className="text-legal-justice">Legal</span> Knowledge
            </h1>
            
            <p className="text-lg md:text-xl mb-8 text-gray-700 dark:text-gray-300 max-w-2xl">
              Our AI-powered platform helps identify legal concerns related to child protection,
              explains relevant laws, and connects you with qualified legal advocates.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              {getPrimaryCta()}
              
              <Button 
                variant="outline"
                className="border-legal-dark text-legal-dark dark:border-white dark:text-white hover:bg-legal-dark hover:text-white dark:hover:bg-white dark:hover:text-legal-dark text-lg px-8 py-6"
                onClick={() => navigate('/about')}
              >
                Learn More
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative aspect-square max-w-lg mx-auto lg:ml-auto overflow-hidden rounded-2xl shadow-2xl border border-white/20 glassmorphism"
          >
            {/* Interactive 3D element for hero section */}
            <ThreeDScene className="h-full" />
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
