
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";

// Pages
import Index from "./pages/Index";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Resources from "./pages/Resources";
import About from "./pages/About";
import Contact from "./pages/Contact";
import UserDashboard from "./pages/user/UserDashboard";
import AdvocateDashboard from "./pages/advocate/AdvocateDashboard";
import AdminDashboard from "./pages/admin/AdminDashboard";
import NotFound from "./pages/NotFound";

// Creating placeholder pages for missing routes
import UserProfile from "./pages/user/UserProfile";
import UserReport from "./pages/user/UserReport";
import UserAdvocates from "./pages/user/UserAdvocates";
import UserResources from "./pages/user/UserResources";

import AdvocateProfile from "./pages/advocate/AdvocateProfile";
import AdvocateConsultations from "./pages/advocate/AdvocateConsultations";
import AdvocateResources from "./pages/advocate/AdvocateResources";

import AdminUsers from "./pages/admin/AdminUsers";
import AdminAdvocates from "./pages/admin/AdminAdvocates";
import AdminAnalytics from "./pages/admin/AdminAnalytics";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Index />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />

          {/* Protected User Routes */}
          <Route 
            path="/user/dashboard" 
            element={
              <ProtectedRoute allowedRoles={["user"]}>
                <UserDashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/user/profile" 
            element={
              <ProtectedRoute allowedRoles={["user"]}>
                <UserProfile />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/user/report" 
            element={
              <ProtectedRoute allowedRoles={["user"]}>
                <UserReport />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/user/advocates" 
            element={
              <ProtectedRoute allowedRoles={["user"]}>
                <UserAdvocates />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/user/resources" 
            element={
              <ProtectedRoute allowedRoles={["user"]}>
                <UserResources />
              </ProtectedRoute>
            } 
          />

          {/* Protected Advocate Routes */}
          <Route 
            path="/advocate/dashboard" 
            element={
              <ProtectedRoute allowedRoles={["advocate"]}>
                <AdvocateDashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/advocate/profile" 
            element={
              <ProtectedRoute allowedRoles={["advocate"]}>
                <AdvocateProfile />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/advocate/consultations" 
            element={
              <ProtectedRoute allowedRoles={["advocate"]}>
                <AdvocateConsultations />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/advocate/resources" 
            element={
              <ProtectedRoute allowedRoles={["advocate"]}>
                <AdvocateResources />
              </ProtectedRoute>
            } 
          />

          {/* Protected Admin Routes */}
          <Route 
            path="/admin/dashboard" 
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <AdminDashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/users" 
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <AdminUsers />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/advocates" 
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <AdminAdvocates />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/analytics" 
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <AdminAnalytics />
              </ProtectedRoute>
            } 
          />

          {/* Catch all for 404s */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
