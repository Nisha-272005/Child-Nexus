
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
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import ThreeDScene from "@/components/ThreeDScene";

// Mock data for charts
const userGrowthData = [
  { month: "Jan", users: 200, advocates: 15 },
  { month: "Feb", users: 250, advocates: 18 },
  { month: "Mar", users: 300, advocates: 22 },
  { month: "Apr", users: 380, advocates: 25 },
  { month: "May", users: 450, advocates: 30 },
  { month: "Jun", users: 520, advocates: 35 },
];

const consultationData = [
  { name: "Child Custody", value: 35 },
  { name: "Child Abuse", value: 25 },
  { name: "Education Rights", value: 15 },
  { name: "Protection Laws", value: 20 },
  { name: "Other", value: 5 },
];

const COLORS = ["#4338CA", "#0EA5E9", "#7E22CE", "#0D9488", "#1E40AF"];

const satisfactionData = [
  { name: "Very Satisfied", value: 45 },
  { name: "Satisfied", value: 30 },
  { name: "Neutral", value: 15 },
  { name: "Unsatisfied", value: 8 },
  { name: "Very Unsatisfied", value: 2 },
];

const SATISFACTION_COLORS = ["#22c55e", "#84cc16", "#facc15", "#f97316", "#ef4444"];

const AdminDashboard = () => {
  const { user } = useAuth();

  // Stats data
  const stats = [
    {
      title: "Total Users",
      value: "1,482",
      change: "+12%",
      positive: true
    },
    {
      title: "Advocates",
      value: "86",
      change: "+5%",
      positive: true
    },
    {
      title: "Consultations",
      value: "3,248",
      change: "+18%",
      positive: true
    },
    {
      title: "Satisfaction",
      value: "92%",
      change: "+3%",
      positive: true
    },
  ];

  // Recent activities
  const [recentActivities] = useState([
    {
      id: 1,
      type: "New Advocate",
      name: "Dr. Rajendra Kumar",
      timestamp: "2023-05-04T10:30:00Z",
      status: "Pending Approval"
    },
    {
      id: 2,
      type: "User Report",
      name: "Child Abuse Case #2459",
      timestamp: "2023-05-04T09:15:00Z",
      status: "High Severity"
    },
    {
      id: 3,
      type: "System Update",
      name: "IPC Law Database",
      timestamp: "2023-05-04T08:00:00Z",
      status: "Completed"
    },
    {
      id: 4,
      type: "New User",
      name: "250 new users this week",
      timestamp: "2023-05-03T23:59:00Z",
      status: "Growth Milestone"
    }
  ]);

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
                <h1 className="text-3xl font-bold mb-2">
                  Admin Dashboard
                </h1>
                <p className="text-gray-600 dark:text-gray-300 mb-6">
                  Welcome back, {user?.name}. Here's the platform overview.
                </p>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {stats.map((stat, index) => (
                    <Card key={index} className="bg-white/50 dark:bg-gray-900/50">
                      <CardContent className="p-4 text-center">
                        <p className="text-sm text-gray-500 dark:text-gray-400">{stat.title}</p>
                        <p className="text-2xl font-bold">{stat.value}</p>
                        <p className={`text-xs ${stat.positive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                          {stat.change} this month
                        </p>
                      </CardContent>
                    </Card>
                  ))}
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
        {/* Left column - Charts and Analytics */}
        <div className="lg:col-span-2">
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Platform Growth</CardTitle>
              <CardDescription>
                User and advocate growth over time
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={userGrowthData}
                    margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Area
                      type="monotone"
                      dataKey="users"
                      name="Users"
                      stroke="#3B82F6"
                      fill="#3B82F6"
                      fillOpacity={0.3}
                      activeDot={{ r: 8 }}
                    />
                    <Area
                      type="monotone"
                      dataKey="advocates"
                      name="Advocates"
                      stroke="#7E22CE"
                      fill="#7E22CE"
                      fillOpacity={0.3}
                      activeDot={{ r: 8 }}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            {/* Consultation Topics */}
            <Card>
              <CardHeader>
                <CardTitle>Consultation Topics</CardTitle>
                <CardDescription>
                  Distribution of legal consultation categories
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={consultationData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        fill="#8884d8"
                        paddingAngle={5}
                        dataKey="value"
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      >
                        {consultationData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* User Satisfaction */}
            <Card>
              <CardHeader>
                <CardTitle>User Satisfaction</CardTitle>
                <CardDescription>
                  Feedback from user consultations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={satisfactionData}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                        label={({ name, percent }) => `${(percent * 100).toFixed(0)}%`}
                      >
                        {satisfactionData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={SATISFACTION_COLORS[index % SATISFACTION_COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Monthly Consultations</CardTitle>
              <CardDescription>
                Number of consultations conducted each month
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={userGrowthData}
                    margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar
                      dataKey="advocates"
                      name="Consultations"
                      fill="#0EA5E9"
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right column - Activities and Actions */}
        <div className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Recent Activities</CardTitle>
              <CardDescription>
                Latest platform activities and alerts
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <div 
                    key={activity.id} 
                    className="p-4 border border-gray-100 dark:border-gray-800 rounded-md hover:shadow-md transition-shadow"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-semibold">{activity.name}</p>
                        <p className="text-xs text-gray-500 mt-1">{activity.type}</p>
                      </div>
                      <span 
                        className={`text-xs px-2 py-1 rounded-full ${
                          activity.status === "High Severity" 
                            ? "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-200" 
                            : activity.status === "Pending Approval"
                            ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-200"
                            : activity.status === "Completed"
                            ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200"
                            : "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-200"
                        }`}
                      >
                        {activity.status}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mt-2">
                      {new Date(activity.timestamp).toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>
              <Button className="w-full mt-4">View All Activities</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>
                Common administrative tasks
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button className="w-full bg-legal-dark hover:bg-legal-dark/90">
                Manage Users
              </Button>
              <Button className="w-full bg-legal-justice hover:bg-legal-justice/90">
                Review Advocates
              </Button>
              <Button className="w-full bg-legal-protection hover:bg-legal-protection/90">
                Update Legal Database
              </Button>
              <Button className="w-full bg-legal-accent hover:bg-legal-accent/90">
                System Settings
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>System Health</CardTitle>
              <CardDescription>
                Platform performance metrics
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium">Server Load</span>
                    <span className="text-sm font-medium text-green-600">32%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700">
                    <div className="bg-green-600 h-2.5 rounded-full" style={{ width: "32%" }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium">Database Usage</span>
                    <span className="text-sm font-medium text-green-600">45%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700">
                    <div className="bg-green-600 h-2.5 rounded-full" style={{ width: "45%" }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium">API Responsiveness</span>
                    <span className="text-sm font-medium text-green-600">98%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700">
                    <div className="bg-green-600 h-2.5 rounded-full" style={{ width: "98%" }}></div>
                  </div>
                </div>
              </div>
              <Button variant="outline" className="w-full mt-4">
                View Detailed Metrics
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
