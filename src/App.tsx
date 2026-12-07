import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "@/components/layout/MainLayout";
import ScrollToTop from "@/components/layout/ScrollToTop";
import Home from "./pages/Home";
import AboutCoP from "./pages/AboutCoP";
import KnowledgeHub from "./pages/KnowledgeHub";
import Patterns from "./pages/Patterns";
import Community from "./pages/Community";
import AccountRecovery from "./pages/AccountRecovery";
import MemberDashboard from "./pages/MemberDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import AdminMembers from "./pages/AdminMembers";
import AdminLogin from "./pages/AdminLogin";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import Events from "./pages/Events";
import Survey from "./pages/Survey";
import Q4Survey from "./pages/Q4Survey";
import Publications from "./pages/Publications";
import Contact from "./pages/Contact";
import Register from "./pages/Register";
import WebinarRedirect from "./pages/WebinarRedirect";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<MainLayout><Home /></MainLayout>} />
          <Route path="/about" element={<MainLayout><AboutCoP /></MainLayout>} />
          <Route path="/knowledge-hub" element={<MainLayout><KnowledgeHub /></MainLayout>} />
          <Route path="/patterns" element={<MainLayout><Patterns /></MainLayout>} />
          <Route path="/community" element={<MainLayout><Community /></MainLayout>} />
          <Route path="/community/signup" element={<MainLayout><SignUp /></MainLayout>} />
          <Route path="/community/login" element={<MainLayout><Login /></MainLayout>} />
          <Route path="/community/dashboard" element={<MainLayout><MemberDashboard /></MainLayout>} />
          <Route path="/community/admin/login" element={<AdminLogin />} />
          <Route path="/community/admin" element={<AdminDashboard />} />
          <Route path="/community/admin/members" element={<AdminMembers />} />
          <Route path="/community/verify" element={<MainLayout><AccountRecovery mode="verify" /></MainLayout>} />
          <Route path="/community/forgot-password" element={<MainLayout><AccountRecovery mode="forgot-password" /></MainLayout>} />
          <Route path="/community/reset-password" element={<MainLayout><AccountRecovery mode="reset-password" /></MainLayout>} />
          <Route path="/community/resend-verification" element={<MainLayout><AccountRecovery mode="resend-verification" /></MainLayout>} />
          <Route path="/events" element={<MainLayout><Events /></MainLayout>} />
          <Route path="/survey" element={<MainLayout><Survey /></MainLayout>} />
          <Route path="/survey/q4-2026" element={<MainLayout><Q4Survey /></MainLayout>} />
          <Route path="/resources" element={<MainLayout><KnowledgeHub /></MainLayout>} />
          <Route path="/publications" element={<MainLayout><Publications /></MainLayout>} />
          <Route path="/register" element={<MainLayout><Register /></MainLayout>} />
          <Route path="/register/q4-2026" element={<WebinarRedirect />} />
          <Route path="/contact" element={<MainLayout><Contact /></MainLayout>} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
