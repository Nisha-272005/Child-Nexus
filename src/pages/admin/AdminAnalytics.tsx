
import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ResponsiveContainer, LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";

const monthlyData = [
  { name: "Jan", users: 40, cases: 24, advocates: 15 },
  { name: "Feb", users: 55, cases: 35, advocates: 18 },
  { name: "Mar", users: 70, cases: 42, advocates: 22 },
  { name: "Apr", users: 85, cases: 53, advocates: 28 },
  { name: "May", users: 100, cases: 68, advocates: 32 },
];

const caseTypeData = [
  { name: "Child Custody", value: 35 },
  { name: "Child Abuse", value: 25 },
  { name: "Child Labor", value: 15 },
  { name: "Education Rights", value: 10 },
  { name: "Others", value: 15 },
];

const adminMetrics = [
  { title: "Total Users", value: "354", trend: "+12%" },
  { title: "Total Cases", value: "215", trend: "+8%" },
  { title: "Advocates", value: "42", trend: "+5%" },
  { title: "Resolution Rate", value: "76%", trend: "+3%" },
];

const AdminAnalytics = () => {
  return (
    <Layout>
      <div className="container mx-auto py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold mb-6">Analytics Dashboard</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            {adminMetrics.map((metric) => (
              <Card key={metric.title}>
                <CardContent className="p-6">
                  <p className="text-sm text-gray-500">{metric.title}</p>
                  <div className="flex items-baseline mt-1">
                    <p className="text-3xl font-bold">{metric.value}</p>
                    <span className={`ml-2 text-sm ${metric.trend.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                      {metric.trend}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <Tabs defaultValue="growth">
            <TabsList className="grid w-full grid-cols-3 mb-6">
              <TabsTrigger value="growth">Growth</TabsTrigger>
              <TabsTrigger value="cases">Cases</TabsTrigger>
              <TabsTrigger value="users">Users</TabsTrigger>
            </TabsList>
            
            <TabsContent value="growth">
              <Card>
                <CardHeader>
                  <CardTitle>Monthly Growth</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={monthlyData}
                        margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="users" stroke="#8884d8" activeDot={{ r: 8 }} />
                        <Line type="monotone" dataKey="cases" stroke="#82ca9d" />
                        <Line type="monotone" dataKey="advocates" stroke="#ffc658" />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="cases">
              <Card>
                <CardHeader>
                  <CardTitle>Case Distribution by Type</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={caseTypeData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="value" fill="#8884d8" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="users">
              <Card>
                <CardHeader>
                  <CardTitle>User Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={[
                          { day: "Mon", active: 120, new: 10 },
                          { day: "Tue", active: 132, new: 15 },
                          { day: "Wed", active: 145, new: 12 },
                          { day: "Thu", active: 140, new: 8 },
                          { day: "Fri", active: 150, new: 20 },
                          { day: "Sat", active: 130, new: 5 },
                          { day: "Sun", active: 110, new: 3 },
                        ]}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="day" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="active" stroke="#8884d8" />
                        <Line type="monotone" dataKey="new" stroke="#82ca9d" />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </Layout>
  );
};

export default AdminAnalytics;
