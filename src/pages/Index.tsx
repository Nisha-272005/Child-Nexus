
import { useNavigate } from "react-router-dom";
import Layout from "@/components/Layout";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import IndianLegalResources from "@/components/IndianLegalResources";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Search, Users } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { toast } from "sonner";

const Index = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  
  const handleSearch = () => {
    if (searchQuery.trim()) {
      toast.success(`Searching for: ${searchQuery}`);
      navigate(`/resources?search=${encodeURIComponent(searchQuery)}`);
    } else {
      toast.error("Please enter a search term");
    }
  };
  
  const handleButtonClick = (section) => {
    toast.success(`Navigating to ${section}`);
    navigate(`/resources?section=${section}`);
  };
  
  return (
    <Layout>
      <HeroSection />
      <FeaturesSection />
      <HowItWorksSection />
      
      {/* Case Search Section */}
      <section className="py-16 bg-gradient-to-br from-legal-light/10 to-legal-accent/10">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-legal-justice via-legal-accent to-legal-protection bg-clip-text text-transparent">
              Search Indian Legal Cases & Articles
            </h2>
            <div className="flex gap-2 mb-8">
              <Input 
                placeholder="Search for cases, laws, or articles..." 
                className="flex-1"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              />
              <Button 
                onClick={handleSearch}
                className="bg-legal-justice hover:bg-legal-justice/90"
              >
                <Search className="mr-2 h-4 w-4" />
                Search
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
      
      {/* Resources CTA Section */}
      <section className="py-20 px-6 relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-gradient-to-br from-legal-light/30 via-legal-accent/20 to-legal-protection/30 opacity-80"
          style={{
            backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Cg fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.12'%3E%3Cpath opacity='.5' d='M96 95h4v1h-4v4h-1v-4h-9v4h-1v-4h-9v4h-1v-4h-9v4h-1v-4h-9v4h-1v-4h-9v4h-1v-4h-9v4h-1v-4h-9v4h-1v-4h-9v4h-1v-4H0v-1h15v-9H0v-1h15v-9H0v-1h15v-9H0v-1h15v-9H0v-1h15v-9H0v-1h15v-9H0v-1h15v-9H0v-1h15v-9H0v-1h15V0h1v15h9V0h1v15h9V0h1v15h9V0h1v15h9V0h1v15h9V0h1v15h9V0h1v15h9V0h1v15h9V0h1v15h4v1h-4v9h4v1h-4v9h4v1h-4v9h4v1h-4v9h4v1h-4v9h4v1h-4v9h4v1h-4v9h4v1h-4v9zm-1 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-9-10h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm9-10v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-9-10h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm9-10v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-9-10h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
          }}
        />
        <div className="container mx-auto relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-legal-justice via-legal-accent to-legal-protection bg-clip-text text-transparent">
                Comprehensive Law Management System
              </h2>
              <p className="text-lg mb-8 text-gray-700 dark:text-gray-200">
                LegalEase provides legal professionals, students, and citizens with powerful resources 
                to navigate India's complex legal landscape.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button 
                  className="bg-legal-accent hover:bg-legal-accent/90 text-white px-8 py-6"
                  onClick={() => navigate('/resources')}
                >
                  Browse Resources
                </Button>
                <Button 
                  variant="outline" 
                  className="border-legal-justice text-legal-justice hover:bg-legal-justice/10 px-8 py-6"
                  onClick={() => navigate('/about')}
                >
                  About Us
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Indian Laws & Articles Section */}
      <section className="py-16 bg-gradient-to-br from-legal-protection/5 to-legal-accent/5">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold bg-gradient-to-r from-legal-justice to-legal-protection bg-clip-text text-transparent mb-4">
              Explore Indian Laws & Resources
            </h2>
            <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Access comprehensive information on Indian legal frameworks, case studies, and expert guidance
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-3 text-legal-justice">Indian Penal Code (IPC)</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  Explore the comprehensive collection of IPC sections, amendments, and interpretations.
                </p>
                <Button 
                  className="w-full bg-legal-justice hover:bg-legal-justice/90 text-white"
                  onClick={() => handleButtonClick('ipc')}
                >
                  View IPC Knowledge
                </Button>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-3 text-legal-accent">Case Analysis</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  Review expert analysis of landmark Indian legal cases and their implications.
                </p>
                <Button 
                  className="w-full bg-legal-accent hover:bg-legal-accent/90 text-white"
                  onClick={() => handleButtonClick('case-analysis')}
                >
                  View Case Analysis
                </Button>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-3 text-legal-protection">Child Protection</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  Access resources on POCSO Act, juvenile justice, and child rights protection frameworks.
                </p>
                <Button 
                  className="w-full bg-legal-protection hover:bg-legal-protection/90 text-white"
                  onClick={() => handleButtonClick('child-protection')}
                >
                  Child Protection Laws
                </Button>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-3 text-legal-accent">Private Consultancy</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  Connect with experienced legal professionals for personalized guidance.
                </p>
                <Button 
                  className="w-full bg-legal-accent hover:bg-legal-accent/90 text-white"
                  onClick={() => handleButtonClick('consultancy')}
                >
                  Book Consultation
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Indian Legal Resources Section */}
      <IndianLegalResources />
      
      {/* Additional Colorful Sections */}
      <section className="py-20 bg-gradient-to-br from-legal-protection/5 to-legal-accent/5">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-center p-6"
            >
              <div className="bg-gradient-to-r from-legal-justice to-legal-accent rounded-full h-16 w-16 flex items-center justify-center mx-auto mb-4">
                <Gavel className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Legal Database</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Access India's most comprehensive collection of legal acts, statutes, and landmark judgments.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-center p-6"
            >
              <div className="bg-gradient-to-r from-legal-accent to-legal-protection rounded-full h-16 w-16 flex items-center justify-center mx-auto mb-4">
                <Search className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Expert Network</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Connect with specialized legal professionals who can provide guidance and representation.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-center p-6"
            >
              <div className="bg-gradient-to-r from-legal-protection to-legal-justice rounded-full h-16 w-16 flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Educational Resources</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Learn about legal procedures, documentation, and best practices through our comprehensive guides.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;

function Gavel(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m14 13-7.5 7.5c-.83.83-2.17.83-3 0 0 0 0 0 0 0a2.12 2.12 0 0 1 0-3L11 10" />
      <path d="m16 16 6-6" />
      <path d="m8 8 6-6" />
      <path d="m9 7 8 8" />
      <path d="m21 11-8-8" />
    </svg>
  );
}
