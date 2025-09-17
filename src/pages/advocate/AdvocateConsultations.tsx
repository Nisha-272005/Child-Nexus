
import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const consultations = [
  {
    id: 1,
    clientName: "Ramesh Kumar",
    date: "May 12, 2025",
    time: "10:00 AM",
    caseType: "Child Custody",
    status: "scheduled"
  },
  {
    id: 2,
    clientName: "Sunita Patel",
    date: "May 15, 2025",
    time: "2:30 PM",
    caseType: "Child Rights Violation",
    status: "scheduled"
  },
  {
    id: 3,
    clientName: "Ajay Singh",
    date: "May 7, 2025",
    time: "11:00 AM",
    caseType: "Juvenile Justice",
    status: "completed"
  },
  {
    id: 4,
    clientName: "Meena Sharma",
    date: "May 5, 2025",
    time: "4:00 PM",
    caseType: "Child Protection",
    status: "completed"
  }
];

const AdvocateConsultations = () => {
  return (
    <Layout>
      <div className="container mx-auto py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold">Consultations</h1>
            <Button>Schedule New Consultation</Button>
          </div>
          
          <Tabs defaultValue="upcoming">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
              <TabsTrigger value="past">Past</TabsTrigger>
            </TabsList>
            
            <TabsContent value="upcoming">
              <div className="space-y-4">
                {consultations
                  .filter(c => c.status === "scheduled")
                  .map(consultation => (
                    <Card key={consultation.id}>
                      <CardHeader>
                        <div className="flex justify-between">
                          <CardTitle>{consultation.clientName}</CardTitle>
                          <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                            {consultation.caseType}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                          <div>
                            <p className="text-sm text-gray-500">Date</p>
                            <p>{consultation.date}</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-500">Time</p>
                            <p>{consultation.time}</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-500">Status</p>
                            <p className="capitalize">{consultation.status}</p>
                          </div>
                        </div>
                        
                        <div className="flex gap-2">
                          <Button variant="outline" className="w-full">View Details</Button>
                          <Button className="w-full">Join Meeting</Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </TabsContent>
            
            <TabsContent value="past">
              <div className="space-y-4">
                {consultations
                  .filter(c => c.status === "completed")
                  .map(consultation => (
                    <Card key={consultation.id}>
                      <CardHeader>
                        <div className="flex justify-between">
                          <CardTitle>{consultation.clientName}</CardTitle>
                          <Badge variant="outline" className="bg-gray-50 text-gray-700 border-gray-200">
                            {consultation.caseType}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                          <div>
                            <p className="text-sm text-gray-500">Date</p>
                            <p>{consultation.date}</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-500">Time</p>
                            <p>{consultation.time}</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-500">Status</p>
                            <p className="capitalize">{consultation.status}</p>
                          </div>
                        </div>
                        
                        <Button variant="outline" className="w-full">View Report</Button>
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </Layout>
  );
};

export default AdvocateConsultations;
