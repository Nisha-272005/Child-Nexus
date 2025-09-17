
import Layout from "@/components/Layout";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const About = () => {
  const teamMembers = [
    {
      name: "Rajesh Kumar",
      role: "Senior Legal Consultant",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256&h=256&fit=crop",
      bio: "With over 15 years of experience in constitutional law, Rajesh has served as legal counsel for numerous high-profile cases."
    },
    {
      name: "Priya Sharma",
      role: "Criminal Law Expert",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=256&h=256&fit=crop",
      bio: "Priya specializes in criminal defense and has successfully defended clients in some of the most challenging cases in the Supreme Court."
    },
    {
      name: "Amit Patel",
      role: "Corporate Legal Advisor",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=256&h=256&fit=crop",
      bio: "With expertise in corporate law and governance, Amit helps businesses navigate complex legal frameworks with ease."
    },
    {
      name: "Sanya Desai",
      role: "Legal Technology Specialist",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=256&h=256&fit=crop",
      bio: "Sanya bridges the gap between law and technology, pioneering new solutions for legal document management and access to justice."
    },
  ];

  const missionVision = {
    mission: "To create an accessible and comprehensive legal resource system that empowers individuals and organizations to understand and navigate the complexities of the legal system effectively.",
    vision: "A society where legal knowledge is democratized, and every citizen has the tools and understanding to protect their rights and fulfill their responsibilities under the law."
  };

  const achievements = [
    "Successfully implemented legal management systems in over 200 organizations nationwide",
    "Reduced legal processing time by 40% through our streamlined document management",
    "Awarded 'Legal Tech Innovation of the Year' by the Bar Association of India",
    "Facilitated over 10,000 pro bono consultations for underserved communities",
    "Developed the first AI-powered legal precedent analysis tool recognized by the Supreme Court"
  ];

  return (
    <Layout>
      <div className="container mx-auto px-4 py-20">
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-legal-justice via-legal-accent to-legal-protection bg-clip-text text-transparent">
            About LegalEase
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            India's premier legal management system providing comprehensive resources, 
            expert guidance, and innovative tools to navigate the legal landscape.
          </p>
        </motion.div>

        {/* Tabbed Content */}
        <Tabs defaultValue="mission" className="mb-12">
          <div className="flex justify-center mb-8">
            <TabsList className="grid grid-cols-3 w-full max-w-md">
              <TabsTrigger value="mission" className="text-sm md:text-base">
                Our Mission
              </TabsTrigger>
              <TabsTrigger value="team" className="text-sm md:text-base">
                Our Team
              </TabsTrigger>
              <TabsTrigger value="achievements" className="text-sm md:text-base">
                Achievements
              </TabsTrigger>
            </TabsList>
          </div>
          
          {/* Mission & Vision */}
          <TabsContent value="mission">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="h-full"
              >
                <Card className="h-full overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-legal-accent/10 to-white dark:from-legal-accent/20 dark:to-gray-900">
                  <CardContent className="p-8">
                    <h2 className="text-2xl font-bold mb-4 text-legal-accent">Our Mission</h2>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                      {missionVision.mission}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="h-full"
              >
                <Card className="h-full overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-legal-protection/10 to-white dark:from-legal-protection/20 dark:to-gray-900">
                  <CardContent className="p-8">
                    <h2 className="text-2xl font-bold mb-4 text-legal-protection">Our Vision</h2>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                      {missionVision.vision}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-12"
            >
              <Card className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-legal-justice/10 to-white dark:from-legal-justice/20 dark:to-gray-900">
                <CardContent className="p-8">
                  <h2 className="text-2xl font-bold mb-4 text-legal-justice">Our Approach</h2>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                    At LegalEase, we believe that law should be accessible to everyone. Our approach combines technology, expertise, and human-centered design to create solutions that make legal processes simpler, faster, and more intuitive.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow">
                      <h3 className="font-bold mb-2 text-legal-accent">Technology-Driven</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Leveraging cutting-edge technologies to streamline legal processes and improve access to justice.
                      </p>
                    </div>
                    <div className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow">
                      <h3 className="font-bold mb-2 text-legal-protection">Expert-Guided</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        All our resources and tools are developed and validated by experienced legal professionals.
                      </p>
                    </div>
                    <div className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow">
                      <h3 className="font-bold mb-2 text-legal-justice">User-Centered</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Designed with real users in mind, focusing on usability, clarity, and practical utility.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>
          
          {/* Team Section */}
          <TabsContent value="team">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {teamMembers.map((member, index) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                    <div className="h-48 overflow-hidden">
                      <img 
                        src={member.image} 
                        alt={member.name} 
                        className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-105"
                      />
                    </div>
                    <CardContent className="p-6">
                      <h3 className="font-bold text-xl mb-1">{member.name}</h3>
                      <p className="text-legal-accent mb-3">{member.role}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{member.bio}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="mt-12 text-center"
            >
              <h3 className="text-2xl font-bold mb-6">Join Our Team</h3>
              <p className="max-w-2xl mx-auto mb-8 text-gray-600 dark:text-gray-300">
                We're always looking for talented professionals who are passionate about making legal systems more accessible and efficient.
              </p>
              <a 
                href="/contact" 
                className="inline-flex items-center justify-center rounded-md px-8 py-3 text-sm font-medium bg-legal-accent text-white hover:bg-legal-accent/90 transition-colors"
              >
                View Open Positions
              </a>
            </motion.div>
          </TabsContent>
          
          {/* Achievements */}
          <TabsContent value="achievements">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="max-w-3xl mx-auto"
            >
              <Card className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-legal-justice/5 to-legal-accent/5">
                <CardContent className="p-8">
                  <h2 className="text-2xl font-bold mb-8 text-center bg-gradient-to-r from-legal-justice to-legal-accent bg-clip-text text-transparent">
                    Our Milestones
                  </h2>
                  
                  <div className="space-y-8">
                    {achievements.map((achievement, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="flex items-start"
                      >
                        <div className="flex-shrink-0 mr-4">
                          <div className="h-10 w-10 rounded-full bg-gradient-to-r from-legal-justice to-legal-accent flex items-center justify-center text-white font-bold">
                            {index + 1}
                          </div>
                          {index < achievements.length - 1 && (
                            <div className="h-full w-0.5 bg-gradient-to-b from-legal-accent to-legal-justice mx-auto mt-2"></div>
                          )}
                        </div>
                        <div className="bg-white dark:bg-gray-800 p-5 rounded-lg shadow-md flex-grow">
                          <p className="text-gray-700 dark:text-gray-300">{achievement}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>
        </Tabs>
        
        {/* Partners Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center py-16"
        >
          <h2 className="text-2xl font-bold mb-8">Our Partners</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {["Supreme Court of India", "Bar Council of India", "Ministry of Law & Justice", "National Legal Services Authority"].map((partner, index) => (
              <div key={index} className="flex items-center justify-center p-4 bg-white dark:bg-gray-800 rounded-lg shadow-md h-24">
                <span className="font-medium text-gray-800 dark:text-gray-200">{partner}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </Layout>
  );
};

export default About;
