
import { motion } from "framer-motion";
import { FileText, Search, Users, MessageSquare } from "lucide-react";

const steps = [
  {
    icon: <FileText className="h-10 w-10 text-white" />,
    title: "Describe Your Situation",
    description:
      "Explain your legal concerns or any situation related to child protection in your own words.",
    color: "bg-legal-protection",
  },
  {
    icon: <Search className="h-10 w-10 text-white" />,
    title: "AI Analysis",
    description:
      "Our advanced AI system analyzes your description to identify relevant legal considerations.",
    color: "bg-legal-accent",
  },
  {
    icon: <Users className="h-10 w-10 text-white" />,
    title: "Legal Recommendations",
    description:
      "Receive suggestions of relevant IPC sections, punishments, and helpful legal resources.",
    color: "bg-legal-justice",
  },
  {
    icon: <MessageSquare className="h-10 w-10 text-white" />,
    title: "Advocate Consultation",
    description:
      "Connect with qualified legal advocates for personalized consultation and guidance.",
    color: "bg-legal-safety",
  },
];

const HowItWorksSection = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-legal-dark dark:text-white mb-4 font-playfair">
            How Child Law Nexus Works
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Our platform simplifies the process of understanding legal protections for children and connecting with legal experts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connection line */}
          <div className="hidden lg:block absolute top-24 left-[calc(12.5%)] right-[calc(12.5%)] h-0.5 bg-gray-200 dark:bg-gray-700 z-0" />

          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="flex flex-col items-center text-center relative z-10"
            >
              <div
                className={`${step.color} w-16 h-16 rounded-full flex items-center justify-center shadow-lg mb-6`}
              >
                {step.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-legal-dark dark:text-white">
                {step.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                {step.description}
              </p>
              {index < steps.length - 1 && (
                <div className="hidden lg:flex absolute top-8 left-[calc(50%+4rem)] w-[calc(100%-8rem)] items-center">
                  <div className="w-full flex justify-center">
                    <svg
                      className="w-6 h-6 text-gray-300 dark:text-gray-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 7l5 5m0 0l-5 5m5-5H6"
                      />
                    </svg>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
