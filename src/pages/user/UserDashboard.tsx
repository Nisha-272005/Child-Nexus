
import { useAuth } from "@/utils/auth";
import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CalendarIcon, SearchIcon, UserIcon } from "lucide-react";
import ThreeDScene from "@/components/ThreeDScene";
import { useToast } from "@/components/ui/use-toast";

const UserDashboard = () => {
  const { user } = useAuth();
  const { toast } = useToast();

  const [caseDescription, setCaseDescription] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    // Start the analysis process
    setIsAnalyzing(true);
    setAnalysisResult(null);

    // Simulate API call delay
    setTimeout(() => {
      setIsAnalyzing(false);

      // Mock analysis result
      if (caseDescription.toLowerCase().includes("child") || 
          caseDescription.toLowerCase().includes("abuse") ||
          caseDescription.toLowerCase().includes("harm")) {
            
        setAnalysisResult({
          severity: "high",
          relevantSections: [
            {
              section: "IPC Section 370",
              title: "Trafficking of Minors",
              description: "Whoever imports, exports, removes, buys, sells or disposes of any person as a slave, or accepts, receives or detains against his will any person as a slave, shall be punished with imprisonment of either description for a term which may extend to seven years, and shall also be liable to fine.",
              punishment: "Imprisonment up to 7 years and fine"
            },
            {
              section: "IPC Section 375",
              title: "Sexual Offenses Against Children",
              description: "A man is said to commit \"rape\" who, except in the case hereinafter excepted, has sexual intercourse with a woman under circumstances falling under any of the six following descriptions.",
              punishment: "Imprisonment not less than 7 years, which may extend to life imprisonment, and fine"
            }
          ],
          resources: [
            {
              title: "Child Protection Act Guide",
              url: "#"
            },
            {
              title: "Legal Aid for Child Abuse Cases",
              url: "#"
            }
          ],
          recommendations: [
            "Document all evidence and incidents",
            "Contact local child protection services",
            "Consider consulting with a legal advocate specializing in child protection"
          ]
        });

        toast({
          title: "Analysis Complete",
          description: "We've identified some concerning elements in your description that may involve child protection laws.",
        });
      } else {
        setAnalysisResult({
          severity: "low",
          relevantSections: [
            {
              section: "General Information",
              title: "No Specific Child Protection Issues Detected",
              description: "Based on the information provided, we have not identified specific child protection concerns. However, please provide more details if you believe there is a child protection issue.",
              punishment: "Not applicable"
            }
          ],
          resources: [
            {
              title: "General Legal Resources",
              url: "#"
            }
          ],
          recommendations: [
            "Provide more specific details about your concern",
            "Consider general legal consultation if needed"
          ]
        });

        toast({
          title: "Analysis Complete",
          description: "We were unable to identify specific child protection issues based on your description.",
        });
      }
    }, 2000);
  };

  const recentConsultations = [
    {
      id: 1,
      advocate: "Adv. Priya Sharma",
      date: "2023-04-01",
      topic: "Child Custody Rights",
      status: "Completed"
    },
    {
      id: 2,
      advocate: "Adv. Rahul Mehta",
      date: "2023-03-15",
      topic: "Child Protection Laws",
      status: "Scheduled"
    }
  ];

  const upcomingAppointments = [
    {
      id: 1,
      advocate: "Adv. Rahul Mehta",
      date: "2023-05-10",
      time: "14:00",
      topic: "Child Protection Laws",
      mode: "Video Call"
    }
  ];

  return (
    <div className="container mx-auto px-4 py-28">
      {/* Welcome Card with 3D Element */}
      <div className="mb-10">
        <Card className="overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <CardContent className="p-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <h1 className="text-3xl font-bold mb-2">
                  Welcome back, {user?.name}
                </h1>
                <p className="text-gray-600 dark:text-gray-300 mb-6">
                  Your platform for legal awareness and child protection
                </p>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <div className="bg-legal-accent/10 p-2 rounded-full">
                      <SearchIcon className="h-5 w-5 text-legal-accent" />
                    </div>
                    <p className="ml-3 text-gray-700 dark:text-gray-300">
                      Describe any situation for AI-powered legal analysis
                    </p>
                  </div>
                  <div className="flex items-center">
                    <div className="bg-legal-protection/10 p-2 rounded-full">
                      <UserIcon className="h-5 w-5 text-legal-protection" />
                    </div>
                    <p className="ml-3 text-gray-700 dark:text-gray-300">
                      Connect with qualified legal advocates
                    </p>
                  </div>
                  <div className="flex items-center">
                    <div className="bg-legal-justice/10 p-2 rounded-full">
                      <CalendarIcon className="h-5 w-5 text-legal-justice" />
                    </div>
                    <p className="ml-3 text-gray-700 dark:text-gray-300">
                      Schedule and manage your consultations
                    </p>
                  </div>
                </div>
              </motion.div>
            </CardContent>
            <div className="hidden lg:block h-72">
              <ThreeDScene className="h-full" />
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left column - Case Description Form */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Describe Your Situation</CardTitle>
              <CardDescription>
                Explain the situation in your own words. Our AI will analyze it to identify relevant legal considerations.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit}>
                <Textarea
                  placeholder="Describe the situation in detail. For example: 'I noticed a child in my neighborhood who appears to be neglected. They often have bruises and seem malnourished. What legal options are available?'"
                  className="min-h-[200px]"
                  value={caseDescription}
                  onChange={(e) => setCaseDescription(e.target.value)}
                />
                <Button 
                  className="mt-4 bg-legal-accent hover:bg-legal-accent/90" 
                  type="submit"
                  disabled={isAnalyzing || !caseDescription.trim()}
                >
                  {isAnalyzing ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Analyzing...
                    </>
                  ) : "Analyze Case"}
                </Button>
              </form>

              {/* Analysis Results */}
              {analysisResult && (
                <div className="mt-6">
                  <Alert className={`${
                    analysisResult.severity === "high" ? "border-red-400 bg-red-50 dark:bg-red-900/20" : 
                    "border-yellow-400 bg-yellow-50 dark:bg-yellow-900/20"
                  }`}>
                    <AlertTitle className={`${
                      analysisResult.severity === "high" ? "text-red-800 dark:text-red-200" : 
                      "text-yellow-800 dark:text-yellow-200"
                    }`}>
                      {analysisResult.severity === "high" ? "High Priority Case Detected" : "Analysis Complete"}
                    </AlertTitle>
                    <AlertDescription className="text-gray-700 dark:text-gray-300">
                      Based on your description, we've identified the following information:
                    </AlertDescription>
                  </Alert>

                  <div className="mt-6">
                    <h3 className="font-semibold text-lg mb-2">Relevant Legal Sections</h3>
                    <div className="space-y-4">
                      {analysisResult.relevantSections.map((section: any, index: number) => (
                        <Card key={index} className="border-l-4 border-l-legal-justice">
                          <CardContent className="py-4">
                            <h4 className="font-bold">{section.section}: {section.title}</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">{section.description}</p>
                            <div className="mt-2">
                              <span className="font-semibold text-sm">Punishment: </span>
                              <span className="text-sm">{section.punishment}</span>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6">
                    <h3 className="font-semibold text-lg mb-2">Recommendations</h3>
                    <ul className="list-disc list-inside space-y-1">
                      {analysisResult.recommendations.map((rec: string, index: number) => (
                        <li key={index} className="text-gray-700 dark:text-gray-300">{rec}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6">
                    <h3 className="font-semibold text-lg mb-2">Helpful Resources</h3>
                    <ul className="list-disc list-inside space-y-1">
                      {analysisResult.resources.map((resource: any, index: number) => (
                        <li key={index} className="text-legal-accent hover:underline">
                          <a href={resource.url}>{resource.title}</a>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6">
                    <Button className="bg-legal-justice hover:bg-legal-justice/90">
                      Find a Legal Advocate
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right column - Activity and Appointments */}
        <div>
          <Tabs defaultValue="recent" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="recent">Recent Activity</TabsTrigger>
              <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
            </TabsList>

            <TabsContent value="recent" className="space-y-4 mt-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">Recent Consultations</CardTitle>
                </CardHeader>
                <CardContent>
                  {recentConsultations.length > 0 ? (
                    <div className="space-y-4">
                      {recentConsultations.map((consultation) => (
                        <div key={consultation.id} className="border-b pb-4 last:border-b-0 last:pb-0">
                          <div className="flex justify-between items-start">
                            <div>
                              <p className="font-medium">{consultation.advocate}</p>
                              <p className="text-sm text-gray-500">{consultation.topic}</p>
                            </div>
                            <span 
                              className={`text-xs px-2 py-1 rounded-full ${
                                consultation.status === "Completed" 
                                  ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200" 
                                  : "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-200"
                              }`}
                            >
                              {consultation.status}
                            </span>
                          </div>
                          <p className="text-xs text-gray-500 mt-2">
                            Date: {new Date(consultation.date).toLocaleDateString()}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500 text-sm">No recent consultations</p>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">Recent Searches</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-500 text-sm">No recent searches</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="upcoming" className="space-y-4 mt-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">Upcoming Appointments</CardTitle>
                </CardHeader>
                <CardContent>
                  {upcomingAppointments.length > 0 ? (
                    <div className="space-y-4">
                      {upcomingAppointments.map((appointment) => (
                        <div key={appointment.id} className="border-b pb-4 last:border-b-0 last:pb-0">
                          <div className="flex justify-between items-start">
                            <div>
                              <p className="font-medium">{appointment.advocate}</p>
                              <p className="text-sm text-gray-500">{appointment.topic}</p>
                              <p className="text-sm text-gray-500">
                                Mode: {appointment.mode}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center mt-2">
                            <CalendarIcon className="h-4 w-4 text-gray-500 mr-1" />
                            <p className="text-xs text-gray-500">
                              {new Date(appointment.date).toLocaleDateString()} at {appointment.time}
                            </p>
                          </div>
                          <div className="mt-3">
                            <Button 
                              variant="outline" 
                              className="text-xs h-7 w-full border-legal-accent text-legal-accent hover:bg-legal-accent hover:text-white"
                            >
                              Join Meeting
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500 text-sm">No upcoming appointments</p>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">Schedule a Consultation</CardTitle>
                </CardHeader>
                <CardContent>
                  <Button className="w-full bg-legal-accent hover:bg-legal-accent/90">
                    Find an Advocate
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
