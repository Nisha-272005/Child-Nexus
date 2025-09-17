
import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

const advocates = [
  {
    id: 1,
    name: "Jane Smith",
    specialty: "Child Rights",
    experience: "10+ years",
    location: "Mumbai",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg"
  },
  {
    id: 2,
    name: "Rajesh Kumar",
    specialty: "Family Law",
    experience: "15+ years",
    location: "Delhi",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    id: 3,
    name: "Priya Sharma",
    specialty: "Child Protection",
    experience: "8+ years",
    location: "Bangalore",
    avatar: "https://randomuser.me/api/portraits/women/68.jpg"
  },
  {
    id: 4,
    name: "Mohammed Ali",
    specialty: "Juvenile Justice",
    experience: "12+ years",
    location: "Hyderabad",
    avatar: "https://randomuser.me/api/portraits/men/75.jpg"
  }
];

const UserAdvocates = () => {
  return (
    <Layout>
      <div className="container mx-auto py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold mb-6">Find an Advocate</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {advocates.map((advocate) => (
              <Card key={advocate.id}>
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <Avatar className="h-16 w-16">
                      <AvatarImage src={advocate.avatar} />
                      <AvatarFallback>{advocate.name.substring(0, 2).toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle>{advocate.name}</CardTitle>
                      <p className="text-sm text-gray-500">{advocate.specialty}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <p className="text-sm text-gray-500">Experience</p>
                        <p>{advocate.experience}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Location</p>
                        <p>{advocate.location}</p>
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      <Button className="w-full">Contact</Button>
                      <Button variant="outline" className="w-full">View Profile</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default UserAdvocates;
