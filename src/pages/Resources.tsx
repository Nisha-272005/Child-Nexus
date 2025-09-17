import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Shield, FileText, Gavel, Scale, User, Users, Search, Link as LinkIcon, X, Mail } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";

// Mock database for legal resources
const legalResourcesDB = [
  {
    id: "1",
    title: "Indian Contract Act Guide",
    category: "Legal Guide",
    description: "Comprehensive guide to understanding contract law in India, including formation, performance, and breach of contracts.",
    detailedContent: "The Indian Contract Act, 1872 governs the way in which contracts are formed and enforced in India. This guide covers essential aspects like offer, acceptance, consideration, capacity to contract, free consent, legality of object, and more with relevant case laws.",
    color: "bg-gradient-to-r from-pink-500 to-orange-400",
    icon: Shield,
    url: "#legal-guide-1"
  },
  {
    id: "2",
    title: "Legal Aid Services Directory",
    category: "Support Services",
    description: "Resources for accessing legal aid and support services across India, including government and NGO services.",
    detailedContent: "Under the Legal Services Authorities Act, free legal services are available to certain categories of persons. This directory lists District Legal Services Authorities, specialized NGOs, and pro bono services available state-wise with contact information.",
    color: "bg-gradient-to-r from-violet-600 to-blue-500",
    icon: Users,
    url: "#support-services"
  },
  {
    id: "3",
    title: "Indian Penal Code Reference",
    category: "Legal Reference",
    description: "Detailed information on Indian Penal Code sections with explanations and relevant case law references.",
    detailedContent: "Key IPC Sections explained with case references: Section 299-304 (Homicide), Section 375-376 (Sexual Offenses), Section 378-382 (Theft), Section 391-402 (Robbery and Dacoity), Section 405-409 (Criminal Breach of Trust), and more.",
    color: "bg-gradient-to-r from-cyan-500 to-teal-500",
    icon: FileText,
    url: "#legal-reference"
  },
  {
    id: "4",
    title: "Constitutional Rights Framework",
    category: "Legal Framework",
    description: "Overview of the legal framework protecting citizens' rights under the Constitution of India.",
    detailedContent: "India's constitutional framework includes: Fundamental Rights (Articles 12-35), Directive Principles of State Policy (Articles 36-51), Fundamental Duties (Article 51A), and various Supreme Court judgments expanding the scope of rights under Article 21.",
    color: "bg-gradient-to-r from-amber-500 to-yellow-300",
    icon: Scale,
    url: "#legal-framework"
  },
  {
    id: "5",
    title: "Civil Procedure Code Explained",
    category: "Legal Guide",
    description: "Comprehensive breakdown of the Civil Procedure Code with practical applications in civil litigation.",
    detailedContent: "The Civil Procedure Code, 1908 establishes the procedures for civil courts to handle lawsuits. This guide explains jurisdiction, filing procedures, pleadings, evidence, judgments, execution of decrees, and appeals with practical examples and timelines.",
    color: "bg-gradient-to-r from-green-400 to-emerald-500",
    icon: Gavel,
    url: "#civil-procedure"
  },
  {
    id: "6",
    title: "Intellectual Property Laws",
    category: "Legal Reference",
    description: "Guide to IP laws in India, covering patents, copyrights, trademarks, and industrial designs.",
    detailedContent: "This comprehensive resource covers Patents Act 1970, Copyright Act 1957, Trademarks Act 1999, and Designs Act 2000 with registration procedures, protection periods, infringement remedies, and recent amendments including digital rights management.",
    color: "bg-gradient-to-r from-purple-500 to-indigo-500",
    icon: FileText,
    url: "#intellectual-property"
  },
  {
    id: "7",
    title: "Consumer Protection Act Guide",
    category: "Legal Guide",
    description: "Detailed explanation of the Consumer Protection Act 2019 and consumer rights in India.",
    detailedContent: "The Consumer Protection Act 2019 replaced the 1986 Act with stronger provisions including product liability, unfair trade practices, and e-commerce regulations. This guide covers complaint filing procedures, compensation claims, and the three-tier redressal system.",
    color: "bg-gradient-to-r from-red-500 to-pink-500",
    icon: Shield,
    url: "#consumer-protection"
  },
  {
    id: "8",
    title: "Environmental Law Compendium",
    category: "Legal Reference",
    description: "Compilation of environmental laws, regulations and landmark judgments in India.",
    detailedContent: "This resource covers the Environment Protection Act 1986, Water Act 1974, Air Act 1981, Forest Conservation Act 1980, Wildlife Protection Act 1972, and National Green Tribunal Act 2010 with implementation guidelines, penalties, and landmark Supreme Court judgments.",
    color: "bg-gradient-to-r from-green-500 to-lime-400",
    icon: FileText,
    url: "#environmental-law"
  }
];

// Mock database for educational resources
const educationalResourcesDB = [
  {
    id: "101",
    title: "Understanding Legal Documents",
    category: "Education",
    description: "Learn to identify and understand common legal documents like affidavits, deeds, wills, and power of attorney.",
    detailedContent: "This educational module provides detailed guidance on identifying different legal documents, their specific formats, required clauses, execution processes, and tips for verification. Includes templates and checklists for creating valid legal documents.",
    color: "bg-gradient-to-r from-green-400 to-emerald-500",
    icon: Search,
    url: "#education-1"
  },
  {
    id: "102",
    title: "Legal Procedure Workshops",
    category: "Training",
    description: "Information about workshops on court procedures, filing cases, and navigating the judicial system in India.",
    detailedContent: "Our workshops provide training on understanding court hierarchies, jurisdiction, filing procedures, case status tracking, evidence submission, examination techniques, and procedural timelines. Includes practical exercises and simulated court proceedings.",
    color: "bg-gradient-to-r from-purple-500 to-indigo-500",
    icon: Users,
    url: "#training-workshops"
  },
  {
    id: "103",
    title: "Corporate Law Compliance",
    category: "Education",
    description: "Educational resources for businesses on regulatory compliance, governance, and corporate legal requirements.",
    detailedContent: "Comprehensive materials on Companies Act 2013, SEBI regulations, CSR requirements, board responsibilities, shareholder rights, annual compliance calendars, and practical governance frameworks for different business sizes.",
    color: "bg-gradient-to-r from-blue-400 to-cyan-300",
    icon: Users,
    url: "#corporate-compliance"
  },
  {
    id: "104",
    title: "Digital Legal Literacy Guide",
    category: "Digital Education",
    description: "Guide to understanding cyber laws, digital rights, and online legal protection measures.",
    detailedContent: "This resource covers IT Act provisions, cybercrime reporting procedures, digital evidence collection, online privacy rights, data protection frameworks, digital contracts validity, and best practices for protecting intellectual property online.",
    color: "bg-gradient-to-r from-rose-400 to-red-500",
    icon: Shield,
    url: "#digital-literacy"
  },
  {
    id: "105",
    title: "Alternative Dispute Resolution Training",
    category: "Training",
    description: "Resources for understanding mediation, arbitration, and negotiation as alternatives to litigation.",
    detailedContent: "Detailed training materials on ADR mechanisms including arbitration procedures under the Arbitration and Conciliation Act, mediation techniques, negotiation strategies, and when to choose each pathway for optimal dispute resolution.",
    color: "bg-gradient-to-r from-amber-400 to-orange-500",
    icon: Users,
    url: "#adr-training"
  },
  {
    id: "106",
    title: "Tax Law Essentials",
    category: "Education",
    description: "Educational content on income tax, GST, and other taxation laws for individuals and businesses.",
    detailedContent: "Comprehensive guides on direct and indirect tax regulations, compliance requirements, filing procedures, exemptions, deductions, tax planning strategies, and updates on recent amendments and judicial interpretations.",
    color: "bg-gradient-to-r from-teal-400 to-cyan-500",
    icon: FileText,
    url: "#tax-essentials"
  }
];

// Mock database for advocates
const advocatesDB = [
  {
    id: "a1",
    name: "Adv. Karna Shaiva",
    specialization: "Constitutional Law",
    experience: "10 years",
    location: "Bangalore",
    education: "LLM, National Law School",
    rating: 4.9,
    consultationFee: "₹5,000 per session",
    availability: "Mon-Fri, 10am-6pm",
    contact: "karna.shaiva@legalease.in",
    image: "/lovable-uploads/9367c98b-f03d-4ddd-baed-f22e9bb3ba4a.png"
  },
  {
    id: "a2",
    name: "Adv. Chethan",
    specialization: "Corporate Law",
    experience: "8 years",
    location: "Mumbai",
    education: "LLM, Mumbai University",
    rating: 4.7,
    consultationFee: "₹4,500 per session",
    availability: "Tue-Sat, 9am-5pm",
    contact: "chethan@legalease.in",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=256&h=256&fit=crop"
  },
  {
    id: "a3",
    name: "Adv. Athulith",
    specialization: "Criminal Law",
    experience: "12 years",
    location: "Delhi",
    education: "LLB, Delhi University",
    rating: 4.8,
    consultationFee: "₹4,800 per session",
    availability: "Mon-Thu, 11am-7pm",
    contact: "athulith@legalease.in",
    image: "https://images.unsplash.com/photo-1507003211169-00dcc994a43e?q=80&w=256&h=256&fit=crop"
  },
  {
    id: "a4",
    name: "Adv. Sunita Malhotra",
    specialization: "Intellectual Property",
    experience: "16 years",
    location: "Chennai",
    education: "LLM, Madras University",
    rating: 4.9,
    consultationFee: "₹4,800 per session",
    availability: "Wed-Sun, 10am-6pm",
    contact: "sunita.malhotra@legalease.in",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=256&h=256&fit=crop"
  },
  {
    id: "a5",
    name: "Adv. Arjun Reddy",
    specialization: "Family Law",
    experience: "12 years",
    location: "Hyderabad",
    education: "LLB, Osmania University",
    rating: 4.6,
    consultationFee: "₹3,800 per session",
    availability: "Mon-Fri, 9am-5pm",
    contact: "arjun.reddy@legalease.in",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=256&h=256&fit=crop"
  },
  {
    id: "a6",
    name: "Adv. Priyanka Joshi",
    specialization: "Labor & Employment",
    experience: "14 years",
    location: "Pune",
    education: "LLM, Symbiosis Law School",
    rating: 4.7,
    consultationFee: "₹4,200 per session",
    availability: "Tue-Sat, 10am-6pm",
    contact: "priyanka.joshi@legalease.in",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=256&h=256&fit=crop"
  }
];

const Resources = () => {
  const [selectedResource, setSelectedResource] = useState<any | null>(null);
  const [selectedTab, setSelectedTab] = useState("legal");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedAdvocate, setSelectedAdvocate] = useState<any | null>(null);
  const [showContactDialog, setShowContactDialog] = useState(false);
  const [consultationDetails, setConsultationDetails] = useState({
    date: "",
    time: "",
    details: "",
  });
  const { toast } = useToast();
  
  const [filteredResources, setFilteredResources] = useState({
    legal: legalResourcesDB,
    educational: educationalResourcesDB,
    advocates: advocatesDB
  });

  // Handle search/filtering
  useEffect(() => {
    if (searchQuery.trim() === "") {
      setFilteredResources({
        legal: legalResourcesDB,
        educational: educationalResourcesDB,
        advocates: advocatesDB
      });
      return;
    }
    
    const lowerCaseQuery = searchQuery.toLowerCase();
    
    setFilteredResources({
      legal: legalResourcesDB.filter(resource => 
        resource.title.toLowerCase().includes(lowerCaseQuery) || 
        resource.description.toLowerCase().includes(lowerCaseQuery) ||
        resource.category.toLowerCase().includes(lowerCaseQuery)
      ),
      educational: educationalResourcesDB.filter(resource => 
        resource.title.toLowerCase().includes(lowerCaseQuery) || 
        resource.description.toLowerCase().includes(lowerCaseQuery) ||
        resource.category.toLowerCase().includes(lowerCaseQuery)
      ),
      advocates: advocatesDB.filter(advocate => 
        advocate.name.toLowerCase().includes(lowerCaseQuery) || 
        advocate.specialization.toLowerCase().includes(lowerCaseQuery) ||
        advocate.location.toLowerCase().includes(lowerCaseQuery)
      )
    });
  }, [searchQuery]);
  
  const handleResourceClick = (resource: any) => {
    setSelectedResource(resource);
    window.scrollTo({ top: 0, behavior: "smooth" });
    toast({
      title: `${resource.title} selected`,
      description: "Showing detailed information",
    });
  };
  
  const handleContactAdvocate = (advocate: any) => {
    setSelectedAdvocate(advocate);
    setShowContactDialog(true);
  };

  const handleConsultationSubmit = () => {
    toast({
      title: `Consultation request sent to ${selectedAdvocate?.name}`,
      description: "You'll receive a confirmation email shortly",
    });
    setShowContactDialog(false);
    setConsultationDetails({
      date: "",
      time: "",
      details: "",
    });
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-legal-accent to-legal-protection bg-clip-text text-transparent">
            Legal Resources
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8">
            Access comprehensive legal resources, guides, and educational materials 
            to better understand laws and legal procedures in India.
          </p>

          {/* Search bar */}
          <div className="relative max-w-xl mx-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <Input 
              className="pl-10 pr-10 py-6 rounded-full bg-white dark:bg-gray-800 shadow-lg"
              placeholder="Search resources by keyword, category, or location..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X size={18} />
              </button>
            )}
          </div>
        </motion.div>

        {selectedResource && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-12"
          >
            <Card className="overflow-hidden border-0 shadow-xl">
              <div className={`h-3 w-full ${selectedResource.color}`}></div>
              <CardHeader className="relative">
                <div className="absolute right-6 top-6">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="h-8 w-8 p-0 rounded-full"
                    onClick={() => setSelectedResource(null)}
                  >
                    <X size={18} />
                  </Button>
                </div>
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-full ${selectedResource.color.replace('from-', 'bg-')}`}>
                    <selectedResource.icon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-2xl">{selectedResource.title}</CardTitle>
                    <Badge variant="outline" className="mt-2 bg-legal-accent/10 text-legal-accent border-legal-accent/30">
                      {selectedResource.category}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <div className="prose prose-lg dark:prose-invert max-w-none">
                  <p className="text-lg">{selectedResource.description}</p>
                  <h3 className="text-xl font-bold mt-6 mb-4">Detailed Information</h3>
                  <p>{selectedResource.detailedContent}</p>
                </div>
                
                <div className="flex flex-wrap gap-4 mt-8">
                  <Button className="flex items-center gap-2 bg-legal-accent hover:bg-legal-accent/90">
                    <LinkIcon size={16} />
                    Access Full Resource
                  </Button>
                  <Button variant="outline" className="flex items-center gap-2 border-legal-protection text-legal-protection hover:bg-legal-protection/10">
                    <Mail size={16} />
                    Email this Resource
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
        
        <Tabs 
          defaultValue="legal" 
          className="mb-12"
          value={selectedTab}
          onValueChange={(value) => setSelectedTab(value)}
        >
          <div className="flex justify-center mb-8">
            <TabsList className="grid grid-cols-3 w-full max-w-md">
              <TabsTrigger value="legal" className="text-sm md:text-base">
                Legal Resources
              </TabsTrigger>
              <TabsTrigger value="educational" className="text-sm md:text-base">
                Educational
              </TabsTrigger>
              <TabsTrigger value="advocates" className="text-sm md:text-base">
                Advocates
              </TabsTrigger>
            </TabsList>
          </div>
          
          <TabsContent value="legal">
            {filteredResources.legal.length === 0 ? (
              <div className="text-center py-12">
                <FileText className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                <h3 className="text-xl font-medium mb-2">No resources found</h3>
                <p className="text-gray-500">Try adjusting your search query</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredResources.legal.map((resource, index) => (
                  <motion.div
                    key={resource.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="h-full"
                  >
                    <Card className="h-full overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col">
                      <div className={`h-3 w-full ${resource.color}`}></div>
                      <CardHeader>
                        <div className="flex justify-between items-start">
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-full ${resource.color.replace('from-', 'bg-')}`}>
                              <resource.icon className="h-5 w-5 text-white" />
                            </div>
                            <CardTitle className="text-xl">{resource.title}</CardTitle>
                          </div>
                          <Badge variant="outline" className="bg-legal-accent/10 text-legal-accent border-legal-accent/30">
                            {resource.category}
                          </Badge>
                        </div>
                        <CardDescription className="mt-2">{resource.description}</CardDescription>
                      </CardHeader>
                      <CardContent className="flex-grow">
                        <Collapsible>
                          <CollapsibleTrigger asChild>
                            <Button variant="ghost" className="text-legal-accent hover:text-legal-accent/80 hover:bg-legal-accent/10 p-0">
                              Read More →
                            </Button>
                          </CollapsibleTrigger>
                          <CollapsibleContent className="mt-4 text-sm text-gray-600 dark:text-gray-300 border-t pt-4">
                            {resource.detailedContent}
                          </CollapsibleContent>
                        </Collapsible>
                      </CardContent>
                      <CardFooter>
                        <Button 
                          className="w-full bg-legal-accent hover:bg-legal-accent/90 text-white"
                          onClick={() => handleResourceClick(resource)}
                        >
                          View Full Resource
                        </Button>
                      </CardFooter>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}
          </TabsContent>
          
          <TabsContent value="educational">
            {filteredResources.educational.length === 0 ? (
              <div className="text-center py-12">
                <Users className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                <h3 className="text-xl font-medium mb-2">No educational resources found</h3>
                <p className="text-gray-500">Try adjusting your search query</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {filteredResources.educational.map((resource, index) => (
                  <motion.div
                    key={resource.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="h-full"
                  >
                    <Card className="h-full overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col">
                      <div className={`h-3 w-full ${resource.color}`}></div>
                      <CardHeader>
                        <div className="flex justify-between items-start">
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-full ${resource.color.replace('from-', 'bg-')}`}>
                              <resource.icon className="h-5 w-5 text-white" />
                            </div>
                            <CardTitle className="text-xl">{resource.title}</CardTitle>
                          </div>
                          <Badge variant="outline" className="bg-legal-protection/10 text-legal-protection border-legal-protection/30">
                            {resource.category}
                          </Badge>
                        </div>
                        <CardDescription className="mt-2">{resource.description}</CardDescription>
                      </CardHeader>
                      <CardContent className="flex-grow">
                        <Collapsible>
                          <CollapsibleTrigger asChild>
                            <Button variant="ghost" className="text-legal-protection hover:text-legal-protection/80 hover:bg-legal-protection/10 p-0">
                              Read More →
                            </Button>
                          </CollapsibleTrigger>
                          <CollapsibleContent className="mt-4 text-sm text-gray-600 dark:text-gray-300 border-t pt-4">
                            {resource.detailedContent}
                          </CollapsibleContent>
                        </Collapsible>
                      </CardContent>
                      <CardFooter>
                        <Button 
                          className="w-full bg-legal-protection hover:bg-legal-protection/90 text-white"
                          onClick={() => handleResourceClick(resource)}
                        >
                          Access Materials
                        </Button>
                      </CardFooter>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}
          </TabsContent>
          
          <TabsContent value="advocates">
            {filteredResources.advocates.length === 0 ? (
              <div className="text-center py-12">
                <Users className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                <h3 className="text-xl font-medium mb-2">No advocates found</h3>
                <p className="text-gray-500">Try adjusting your search query</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredResources.advocates.map((advocate, index) => (
                  <motion.div
                    key={advocate.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    <Card className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                      <div className="h-3 w-full bg-gradient-to-r from-legal-justice to-legal-accent"></div>
                      <CardHeader>
                        <div className="flex items-center gap-4">
                          <div className="w-16 h-16 rounded-full overflow-hidden bg-gray-100">
                            <img src={advocate.image} alt={advocate.name} className="w-full h-full object-cover" />
                          </div>
                          <div>
                            <CardTitle className="text-xl">{advocate.name}</CardTitle>
                            <div className="flex items-center mt-1">
                              <Badge variant="outline" className="bg-legal-justice/10 text-legal-justice border-legal-justice/30">
                                {advocate.specialization}
                              </Badge>
                              <span className="ml-2 text-sm text-yellow-500">★ {advocate.rating}</span>
                            </div>
                            <CardDescription className="mt-2">{advocate.experience} experience</CardDescription>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-500">Location:</span>
                            <span>{advocate.location}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-500">Education:</span>
                            <span>{advocate.education}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-500">Consultation Fee:</span>
                            <span>{advocate.consultationFee}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-500">Availability:</span>
                            <span>{advocate.availability}</span>
                          </div>
                        </div>
                      </CardContent>
                      <CardFooter>
                        <Button 
                          className="w-full bg-legal-justice hover:bg-legal-justice/90 text-white"
                          onClick={() => handleContactAdvocate(advocate)}
                        >
                          Request Consultation
                        </Button>
                      </CardFooter>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="text-center py-12 px-6 rounded-2xl bg-gradient-to-r from-legal-justice/10 to-legal-accent/10 border border-legal-accent/20"
        >
          <h3 className="text-2xl font-bold mb-4">Need Specialized Legal Assistance?</h3>
          <p className="mb-6 text-gray-600 dark:text-gray-300">
            Connect with qualified legal advocates who specialize in various domains of law.
          </p>
          <Button 
            className="bg-legal-justice hover:bg-legal-justice/90 text-white"
            onClick={() => setSelectedTab("advocates")}
          >
            Find an Advocate
          </Button>
        </motion.div>

        {/* Contact Advocate Dialog */}
        <Dialog open={showContactDialog} onOpenChange={setShowContactDialog}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Request Consultation with {selectedAdvocate?.name}</DialogTitle>
              <DialogDescription>
                Fill out the form below to request a consultation. The advocate will contact you to confirm the appointment.
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4 py-4">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-full overflow-hidden">
                  <img src={selectedAdvocate?.image} alt={selectedAdvocate?.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="font-medium">{selectedAdvocate?.name}</h4>
                  <p className="text-sm text-gray-500">{selectedAdvocate?.specialization}</p>
                  <p className="text-sm text-gray-500">Fee: {selectedAdvocate?.consultationFee}</p>
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="date" className="text-sm font-medium">Preferred Date</label>
                <Input
                  id="date"
                  type="date"
                  value={consultationDetails.date}
                  onChange={(e) => setConsultationDetails(prev => ({ ...prev, date: e.target.value }))}
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="time" className="text-sm font-medium">Preferred Time</label>
                <Input
                  id="time"
                  type="time"
                  value={consultationDetails.time}
                  onChange={(e) => setConsultationDetails(prev => ({ ...prev, time: e.target.value }))}
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="details" className="text-sm font-medium">Consultation Details</label>
                <Textarea
                  id="details"
                  placeholder="Briefly describe your legal issue or questions you'd like to discuss..."
                  value={consultationDetails.details}
                  onChange={(e) => setConsultationDetails(prev => ({ ...prev, details: e.target.value }))}
                  rows={4}
                />
              </div>
            </div>
            
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowContactDialog(false)}>Cancel</Button>
              <Button onClick={handleConsultationSubmit}>Request Consultation</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </Layout>
  );
};

export default Resources;
