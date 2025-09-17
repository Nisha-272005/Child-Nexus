
import { motion } from "framer-motion";
import { Shield, Book, Users, MessageSquare, Search, Gavel } from "lucide-react";
import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card";

const features = [
  {
    icon: <Shield className="h-10 w-10 text-legal-protection" />,
    title: "Child Protection",
    description: "Our platform specializes in identifying and addressing child abuse cases through legal means.",
    color: "bg-legal-protection/10 border-legal-protection/20",
  },
  {
    icon: <Search className="h-10 w-10 text-legal-accent" />,
    title: "AI Case Analysis",
    description: "Advanced AI analyzes case descriptions to identify applicable laws and legal resources.",
    color: "bg-legal-accent/10 border-legal-accent/20",
  },
  {
    icon: <Gavel className="h-10 w-10 text-legal-dark" />,
    title: "IPC Knowledge",
    description: "Comprehensive information on Indian Penal Code sections related to child protection.",
    color: "bg-legal-dark/10 border-legal-dark/20",
  },
  {
    icon: <Users className="h-10 w-10 text-legal-justice" />,
    title: "Advocate Network",
    description: "Connect with qualified legal experts specializing in child protection laws.",
    color: "bg-legal-justice/10 border-legal-justice/20",
  },
  {
    icon: <MessageSquare className="h-10 w-10 text-legal-safety" />,
    title: "Private Consultation",
    description: "Secure and confidential consultations with legal professionals for sensitive cases.",
    color: "bg-legal-safety/10 border-legal-safety/20",
  },
  {
    icon: <Book className="h-10 w-10 text-legal-light" />,
    title: "Educational Resources",
    description: "Access a wide range of educational materials on child rights and legal protections.",
    color: "bg-legal-light/10 border-legal-light/20",
  },
];

const FeaturesSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    },
  };

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900/50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-legal-dark dark:text-white mb-4 font-playfair">
            Comprehensive Legal Protection Features
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Our platform combines advanced technology with legal expertise to protect children and provide accessible legal guidance.
          </p>
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {features.map((feature, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className={`h-full border-2 ${feature.color} hover:shadow-lg transition-all duration-300`}>
                <CardContent className="p-6">
                  <div className="rounded-full w-16 h-16 flex items-center justify-center mb-4 mx-auto md:mx-0 bg-white dark:bg-gray-800 shadow-md">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-xl font-bold mb-3 text-center md:text-left">
                    {feature.title}
                  </CardTitle>
                  <CardDescription className="text-base text-gray-600 dark:text-gray-300 text-center md:text-left">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesSection;
