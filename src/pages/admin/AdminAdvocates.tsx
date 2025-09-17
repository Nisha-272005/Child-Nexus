
import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { SearchIcon } from "lucide-react";

const advocates = [
  { 
    id: 1, 
    name: "Jane Smith", 
    email: "advocate@example.com", 
    specialty: "Child Rights", 
    status: "verified", 
    cases: 24,
    image: "https://randomuser.me/api/portraits/women/44.jpg"
  },
  { 
    id: 2, 
    name: "Rajesh Kumar", 
    email: "rajesh@example.com", 
    specialty: "Family Law", 
    status: "pending", 
    cases: 8,
    image: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  { 
    id: 3, 
    name: "Priya Sharma", 
    email: "priya@example.com", 
    specialty: "Child Protection", 
    status: "verified", 
    cases: 15,
    image: "https://randomuser.me/api/portraits/women/68.jpg"
  },
  { 
    id: 4, 
    name: "Mohammed Ali", 
    email: "mohammed@example.com", 
    specialty: "Juvenile Justice", 
    status: "verified", 
    cases: 19,
    image: "https://randomuser.me/api/portraits/men/75.jpg"
  },
];

const AdminAdvocates = () => {
  return (
    <Layout>
      <div className="container mx-auto py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold">Manage Advocates</h1>
            <Button>Verify New Advocate</Button>
          </div>
          
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Advocates</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex justify-between mb-4">
                <div className="relative w-64">
                  <SearchIcon className="absolute left-2 top-2.5 h-4 w-4 text-gray-400" />
                  <Input placeholder="Search advocates..." className="pl-8" />
                </div>
                <div className="flex gap-2">
                  <Button variant="outline">Export</Button>
                  <Button variant="outline">Filter</Button>
                </div>
              </div>
              
              <div className="border rounded-md">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Advocate</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Specialty</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Cases</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {advocates.map((advocate) => (
                      <TableRow key={advocate.id}>
                        <TableCell className="font-medium">
                          <div className="flex items-center gap-2">
                            <Avatar className="h-8 w-8">
                              <AvatarImage src={advocate.image} />
                              <AvatarFallback>{advocate.name.substring(0, 2).toUpperCase()}</AvatarFallback>
                            </Avatar>
                            <span>{advocate.name}</span>
                          </div>
                        </TableCell>
                        <TableCell>{advocate.email}</TableCell>
                        <TableCell>{advocate.specialty}</TableCell>
                        <TableCell>
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            advocate.status === "verified" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"
                          }`}>
                            {advocate.status}
                          </span>
                        </TableCell>
                        <TableCell>{advocate.cases}</TableCell>
                        <TableCell>
                          <div className="flex gap-1">
                            <Button variant="ghost" size="sm">View</Button>
                            <Button variant="ghost" size="sm">Edit</Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default AdminAdvocates;
