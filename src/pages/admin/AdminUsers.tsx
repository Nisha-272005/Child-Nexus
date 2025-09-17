
import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SearchIcon } from "lucide-react";

const users = [
  { id: 1, name: "John Doe", email: "user@example.com", role: "user", status: "active", joinDate: "Jan 15, 2025" },
  { id: 2, name: "Karna", email: "karnashaiva81@gmail.com", role: "user", status: "active", joinDate: "May 9, 2025" },
  { id: 3, name: "Amit Kumar", email: "amit@example.com", role: "user", status: "inactive", joinDate: "Feb 23, 2025" },
  { id: 4, name: "Priya Singh", email: "priya@example.com", role: "user", status: "active", joinDate: "Mar 11, 2025" },
  { id: 5, name: "Ravi Patel", email: "ravi@example.com", role: "user", status: "pending", joinDate: "Apr 5, 2025" },
];

const AdminUsers = () => {
  return (
    <Layout>
      <div className="container mx-auto py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold">Manage Users</h1>
            <Button>Add New User</Button>
          </div>
          
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Users</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex justify-between mb-4">
                <div className="relative w-64">
                  <SearchIcon className="absolute left-2 top-2.5 h-4 w-4 text-gray-400" />
                  <Input placeholder="Search users..." className="pl-8" />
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
                      <TableHead>Name</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Join Date</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {users.map((user) => (
                      <TableRow key={user.id}>
                        <TableCell className="font-medium">{user.name}</TableCell>
                        <TableCell>{user.email}</TableCell>
                        <TableCell className="capitalize">{user.role}</TableCell>
                        <TableCell>
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            user.status === "active" ? "bg-green-100 text-green-800" :
                            user.status === "inactive" ? "bg-red-100 text-red-800" :
                            "bg-yellow-100 text-yellow-800"
                          }`}>
                            {user.status}
                          </span>
                        </TableCell>
                        <TableCell>{user.joinDate}</TableCell>
                        <TableCell>
                          <Button variant="ghost" size="sm">Edit</Button>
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

export default AdminUsers;
