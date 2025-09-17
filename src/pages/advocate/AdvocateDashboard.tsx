
import { useState } from "react";
import { useAuth } from "@/utils/auth";
import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { User, Users, Calendar, Clock } from "lucide-react";
import ThreeDScene from "@/components/ThreeDScene";

const AdvocateDashboard = () => {
  const { user } = useAuth();
  
  // Mock data for consultations
  const [activeConsultations] = useState([
    {
      id: 1,
      client: "John Doe",
      date: "2023-05-05",
      time: "10:00",
      topic: "Child Custody Rights",
      status: "Scheduled",
      brief: "Client needs advice regarding child custody after divorce."
    },
    {
      id: 2,
      client: "Sarah Johnson",
      date: "2023-05-06",
      time: "14:00",
      topic: "Child Protection Case Review",
      status: "Confirmed",
      brief: "Review of evidence in potential child abuse case."
    }
  ]);
  
  const [pastConsultations] = useState([
    {
      id: 3,
      client: "Raj Patel",
      date: "2023-04-28",
      time: "11:30",
      topic: "Legal Rights for Children",
      status: "Completed",
      rating: 5,
      brief: "General overview of children's rights under Indian law."
    },
    {
      id: 4,
      client: "Meera Khan",
      date: "2023-04-22",
      time: "15:45",
      topic: "Child Labor Laws",
      status: "Completed",
      rating: 4,
      brief: "Discussion about reporting suspected child labor violations."
    }
  ]);

  // Stats data
  const stats = [
    {
      title: "Consultations",
      value: 24,
      change: "+5%",
      positive: true
    },
    {
      title: "Client Rating",
      value: "4.8/5",
      change: "+0.3",
      positive: true
    },
    {
      title: "Cases Won",
      value: 18,
      change: "75%",
      positive: true
    },
    {
      title: "Revenue",
      value: "₹45,600",
      change: "+12%",
      positive: true
    }
  ];

  // Get initials for avatar fallback
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(part => part[0])
      .join('')
      .toUpperCase();
  };

  return (
    <div className="container mx-auto px-4 py-28">
      {/* Welcome Section with 3D Element */}
      <div className="mb-10">
        <Card className="overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <CardContent className="p-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="flex items-center mb-4">
                  <Avatar className="h-14 w-14 mr-4">
                    <AvatarImage src={user?.profileImg || "/lovable-uploads/9367c98b-f03d-4ddd-baed-f22e9bb3ba4a.png"} />
                    <AvatarFallback className="bg-legal-justice text-white text-xl">
                      {user ? getInitials(user.name) : "KS"}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h1 className="text-3xl font-bold">
                      Welcome, Adv. {user?.name || "Karna Shaiva"}
                    </h1>
                    <p className="text-gray-600 dark:text-gray-300">
                      Legal advocate for child protection
                    </p>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                  {stats.map((stat, index) => (
                    <Card key={index} className="bg-white/50 dark:bg-gray-900/50">
                      <CardContent className="p-4 text-center">
                        <p className="text-sm text-gray-500 dark:text-gray-400">{stat.title}</p>
                        <p className="text-2xl font-bold">{stat.value}</p>
                        <p className={`text-xs ${stat.positive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                          {stat.change}
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                
                <div className="mt-6 space-y-2">
                  <Button className="w-full sm:w-auto bg-legal-justice hover:bg-legal-justice/90">
                    Update Availability
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full sm:w-auto ml-0 sm:ml-2 mt-2 sm:mt-0 border-legal-justice text-legal-justice hover:bg-legal-justice hover:text-white"
                  >
                    View Calendar
                  </Button>
                </div>
              </motion.div>
            </CardContent>
            <div className="hidden lg:block h-72">
              <ThreeDScene className="h-full" />
            </div>
          </div>
        </Card>
      </div>

      {/* Dashboard Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left column - Consultations */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Your Consultations</CardTitle>
              <CardDescription>
                Manage your upcoming and past consultations with clients
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="upcoming" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
                  <TabsTrigger value="past">Past Consultations</TabsTrigger>
                </TabsList>
                
                <TabsContent value="upcoming" className="space-y-4 mt-4">
                  {activeConsultations.length > 0 ? (
                    activeConsultations.map((consultation) => (
                      <Card key={consultation.id} className="hover:shadow-md transition-shadow">
                        <CardContent className="p-6">
                          <div className="flex justify-between items-start">
                            <div>
                              <h3 className="font-semibold text-lg">{consultation.topic}</h3>
                              <div className="flex items-center mt-1">
                                <User className="h-4 w-4 text-gray-500 mr-1" />
                                <span className="text-sm text-gray-600 dark:text-gray-400">
                                  {consultation.client}
                                </span>
                              </div>
                              <div className="flex items-center mt-1">
                                <Calendar className="h-4 w-4 text-gray-500 mr-1" />
                                <span className="text-sm text-gray-600 dark:text-gray-400">
                                  {new Date(consultation.date).toLocaleDateString()} at {consultation.time}
                                </span>
                              </div>
                            </div>
                            <span 
                              className={`text-xs px-2 py-1 rounded-full ${
                                consultation.status === "Confirmed" 
                                  ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200" 
                                  : "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-200"
                              }`}
                            >
                              {consultation.status}
                            </span>
                          </div>
                          
                          <div className="mt-4 p-3 bg-gray-50 dark:bg-gray-800 rounded-md">
                            <p className="text-sm">
                              <span className="font-semibold">Brief:</span> {consultation.brief}
                            </p>
                          </div>
                          
                          <div className="mt-4 flex space-x-2">
                            <Button className="bg-legal-justice hover:bg-legal-justice/90 text-white">
                              Join Consultation
                            </Button>
                            <Button variant="outline" className="border-legal-justice text-legal-justice hover:bg-legal-justice hover:text-white">
                              Reschedule
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))
                  ) : (
                    <div className="text-center py-8">
                      <p className="text-gray-500">No upcoming consultations</p>
                      <Button className="mt-4 bg-legal-justice hover:bg-legal-justice/90">
                        Set Availability
                      </Button>
                    </div>
                  )}
                </TabsContent>
                
                <TabsContent value="past" className="space-y-4 mt-4">
                  {pastConsultations.length > 0 ? (
                    pastConsultations.map((consultation) => (
                      <Card key={consultation.id} className="hover:shadow-md transition-shadow">
                        <CardContent className="p-6">
                          <div className="flex justify-between items-start">
                            <div>
                              <h3 className="font-semibold text-lg">{consultation.topic}</h3>
                              <div className="flex items-center mt-1">
                                <User className="h-4 w-4 text-gray-500 mr-1" />
                                <span className="text-sm text-gray-600 dark:text-gray-400">
                                  {consultation.client}
                                </span>
                              </div>
                              <div className="flex items-center mt-1">
                                <Clock className="h-4 w-4 text-gray-500 mr-1" />
                                <span className="text-sm text-gray-600 dark:text-gray-400">
                                  {new Date(consultation.date).toLocaleDateString()} at {consultation.time}
                                </span>
                              </div>
                            </div>
                            <div className="flex items-center">
                              <span className="text-sm mr-1">Rating:</span>
                              <div className="flex">
                                {[...Array(5)].map((_, i) => (
                                  <svg
                                    key={i}
                                    className={`h-4 w-4 ${
                                      i < (consultation.rating || 0)
                                        ? "text-yellow-500"
                                        : "text-gray-300"
                                    }`}
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                  >
                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.8-2.034c-.784-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                                  </svg>
                                ))}
                              </div>
                            </div>
                          </div>
                          
                          <div className="mt-4 p-3 bg-gray-50 dark:bg-gray-800 rounded-md">
                            <p className="text-sm">
                              <span className="font-semibold">Brief:</span> {consultation.brief}
                            </p>
                          </div>
                          
                          <div className="mt-4">
                            <Button variant="outline" className="w-full">
                              View Details
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))
                  ) : (
                    <div className="text-center py-8">
                      <p className="text-gray-500">No past consultations</p>
                    </div>
                  )}
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {/* Right column - Legal Resources & Updates */}
        <div className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Legal Updates</CardTitle>
              <CardDescription>
                Latest updates on child protection laws
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="border-l-4 border-legal-justice pl-4 py-2">
                <h3 className="font-semibold">POCSO Act Amendment</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Recent amendments to the Protection of Children from Sexual Offenses Act strengthen penalties and reporting requirements.
                </p>
                <Button variant="link" className="p-0 h-auto text-legal-justice">
                  Read more
                </Button>
              </div>
              
              <div className="border-l-4 border-legal-justice pl-4 py-2">
                <h3 className="font-semibold">Supreme Court Ruling on Child Witnesses</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  New guidelines issued for handling testimony from child witnesses in abuse cases.
                </p>
                <Button variant="link" className="p-0 h-auto text-legal-justice">
                  Read more
                </Button>
              </div>
              
              <div className="border-l-4 border-legal-justice pl-4 py-2">
                <h3 className="font-semibold">Child Protection in Digital Spaces</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  New regulations addressing online exploitation and digital safety for minors.
                </p>
                <Button variant="link" className="p-0 h-auto text-legal-justice">
                  Read more
                </Button>
              </div>
              
              <Button className="w-full text-legal-justice bg-legal-justice/10 hover:bg-legal-justice hover:text-white">
                View All Updates
              </Button>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Your Contribution</CardTitle>
              <CardDescription>
                Contribute legal resources to help others
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button className="w-full bg-legal-accent hover:bg-legal-accent/90">
                Add Legal Article
              </Button>
              <Button 
                variant="outline" 
                className="w-full border-legal-accent text-legal-accent hover:bg-legal-accent hover:text-white"
              >
                Update Resource Library
              </Button>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Community Forum</CardTitle>
              <CardDescription>
                Discussions with other legal professionals
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded-md">
                  <p className="font-semibold text-sm">Child Rights Workshop</p>
                  <p className="text-xs text-gray-500">23 advocates participating</p>
                </div>
                <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded-md">
                  <p className="font-semibold text-sm">Recent POCSO Cases</p>
                  <p className="text-xs text-gray-500">17 new discussions</p>
                </div>
                <Button className="w-full">Join Discussions</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AdvocateDashboard;
