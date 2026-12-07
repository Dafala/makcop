import { lazy as datacopLazy, Suspense as DataCoPSuspense } from "react";
import { MemberPrivacy, MemberPrivacyLink } from "./pages/CommunityPrivacy";
const AdminPrivacy = datacopLazy(() => import("./pages/AdminPrivacy"));
import { MemberOperations, MemberOperationsLink, VerifyCertificate } from "./pages/CommunityOperations";
const AdminOperations = datacopLazy(() => import("./pages/AdminOperations"));
import { MemberResearch, MemberResearchLink } from "./pages/CommunityResearch";
const AdminResearch = datacopLazy(() => import("./pages/AdminResearch"));
import { MemberGrowth, MemberGrowthLink } from "./pages/CommunityGrowth";
const AdminGrowth = datacopLazy(() => import("./pages/AdminGrowth"));
import { MemberLearning, MemberLearningLink } from "./pages/CommunityLearning";
const AdminLearning = datacopLazy(() => import("./pages/AdminLearning"));
const AdminEventAttendance = datacopLazy(() => import("./pages/AdminEventAttendance"));
import CommunityEvents, { AdminCommunityEvents } from "./pages/CommunityEvents";
import CommunityPolls, { AdminPolls } from "./pages/CommunityPolls";
const AdminMessageReports = datacopLazy(() => import("./pages/AdminMessageReports"));
const CommunityMessages = datacopLazy(() => import("./pages/CommunityMessages"));
const CommunityProfile = datacopLazy(() => import("./pages/CommunityProfile"));
const CommunityDirectory = datacopLazy(() => import("./pages/CommunityDirectory"));
import AdminMfaGate from "./components/admin/AdminMfaGate";
import AdminPortalLayout from "./components/admin/AdminPortalLayout";
import EngagementTracker from "./components/analytics/EngagementTracker";
import TrafficTracker from "./components/analytics/TrafficTracker";
const AdminAnalytics = datacopLazy(() => import("./pages/AdminAnalytics"));
const CommunityNotifications = datacopLazy(() => import("./pages/CommunityNotifications"));
const CommunityAnnouncements = datacopLazy(() => import("./pages/CommunityAnnouncements"));
const AdminAnnouncements = datacopLazy(() => import("./pages/AdminAnnouncements"));
const AdminResources = datacopLazy(() => import("./pages/AdminResources"));
const CommunityResources = datacopLazy(() => import("./pages/CommunityResources"));
const AdminDiscussionReports = datacopLazy(() => import("./pages/AdminDiscussionReports"));
const AdminDiscussions = datacopLazy(() => import("./pages/AdminDiscussions"));
const CommunityDashboard = datacopLazy(() => import("./pages/CommunityDashboard"));
const CommunityDiscussions = datacopLazy(() => import("./pages/CommunityDiscussions"));
const AdminSecurity = datacopLazy(() => import("./pages/AdminSecurity"));
const AdminPermissions = datacopLazy(() => import("./pages/AdminPermissions"));
const AdminAuditLogs = datacopLazy(() => import("./pages/AdminAuditLogs"));
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "@/components/layout/MainLayout";
import ScrollToTop from "@/components/layout/ScrollToTop";
import Home from "./pages/Home";
const AboutCoP = datacopLazy(() => import("./pages/AboutCoP"));
const KnowledgeHub = datacopLazy(() => import("./pages/KnowledgeHub"));
const Patterns = datacopLazy(() => import("./pages/Patterns"));
const Community = datacopLazy(() => import("./pages/Community"));
const AccountRecovery = datacopLazy(() => import("./pages/AccountRecovery"));
const MemberDashboard = datacopLazy(() => import("./pages/MemberDashboard"));
const AdminDashboard = datacopLazy(() => import("./pages/AdminDashboard"));
const AdminMembers = datacopLazy(() => import("./pages/AdminMembers"));
const AdminLogin = datacopLazy(() => import("./pages/AdminLogin"));
const Login = datacopLazy(() => import("./pages/Login"));
const SignUp = datacopLazy(() => import("./pages/SignUp"));
const Events = datacopLazy(() => import("./pages/Events"));
const Survey = datacopLazy(() => import("./pages/Survey"));
const Q4Survey = datacopLazy(() => import("./pages/Q4Survey"));
const Publications = datacopLazy(() => import("./pages/Publications"));
const Contact = datacopLazy(() => import("./pages/Contact"));
const Register = datacopLazy(() => import("./pages/Register"));
const WebinarRedirect = datacopLazy(() => import("./pages/WebinarRedirect"));
const NotFound = datacopLazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <EngagementTracker />
        <TrafficTracker />
        <ScrollToTop />
        <DataCoPSuspense fallback={
    <div className="min-h-[40vh] flex items-center justify-center"
         role="status" aria-live="polite">
      <div className="text-center">
        <div className="h-8 w-8 mx-auto mb-3 animate-spin rounded-full border-4 border-gray-200 border-t-primary" />
        <p className="text-sm text-muted-foreground">
          Loading DataCoP...
        </p>
      </div>
    </div>
  }>
  <Routes>
<Route element={<AdminMfaGate><AdminPortalLayout paths={["/community/admin/security","/community/admin/permissions","/community/admin/audit-logs","/community/admin/members","/community/admin/analytics","/community/admin/announcements","/community/admin/resources","/community/admin/discussions","/community/admin/discussion-reports","/community/admin/message-reports","/community/admin/polls","/community/admin/events",
    "/community/admin/event-attendance"
,
    "/community/admin/learning"
,
    "/community/admin/growth"
,
    "/community/admin/research-centre"
,
    "/community/admin/operations"
,
    "/community/admin/privacy-centre"
]} /></AdminMfaGate>}>
            <Route path="/community/admin/privacy-centre" element={<AdminPrivacy />} />
            <Route path="/community/admin/operations" element={<AdminOperations />} />
            <Route path="/community/admin/research-centre" element={<AdminResearch />} />
            <Route path="/community/admin/growth" element={<AdminGrowth />} />
            <Route path="/community/admin/learning" element={<AdminLearning />} />
            <Route path="/community/admin/event-attendance" element={<AdminEventAttendance />} />
  <Route path="/community/admin/security" element={<AdminSecurity />} />
  <Route path="/community/admin/permissions" element={<AdminPermissions />} />
  <Route path="/community/admin/audit-logs" element={<AdminAuditLogs />} />
            <Route path="/community/admin/members" element={<AdminMembers />} />
            <Route path="/community/admin/analytics" element={<AdminAnalytics />} />
            <Route path="/community/admin/announcements" element={<AdminAnnouncements />} />
            <Route path="/community/admin/resources" element={<AdminResources />} />
            <Route path="/community/admin/discussions" element={<AdminDiscussions />} />
            <Route path="/community/admin/discussion-reports" element={<AdminDiscussionReports />} />
            <Route path="/community/admin/events" element={<AdminCommunityEvents />} />
            <Route path="/community/admin/polls" element={<AdminPolls />} />
            <Route path="/community/admin/message-reports" element={<AdminMessageReports />} />
</Route>


          <Route path="/" element={<MainLayout><Home /></MainLayout>} />
          <Route path="/about" element={<MainLayout><AboutCoP /></MainLayout>} />
          <Route path="/knowledge-hub" element={<MainLayout><KnowledgeHub /></MainLayout>} />
          <Route path="/patterns" element={<MainLayout><Patterns /></MainLayout>} />
          <Route path="/community" element={<MainLayout><Community /></MainLayout>} />
          <Route path="/community/signup" element={<MainLayout><SignUp /></MainLayout>} />
          <Route path="/community/login" element={<MainLayout><Login /></MainLayout>} />
          <Route path="/community/dashboard" element={<MainLayout><CommunityDashboard /><MemberLearningLink /><MemberGrowthLink /><MemberResearchLink /><MemberOperationsLink /><MemberPrivacyLink /></MainLayout>} />
          <Route path="/community/privacy-centre" element={<MainLayout><MemberPrivacy /></MainLayout>} />
          <Route path="/community/operations" element={<MainLayout><MemberOperations /></MainLayout>} />
          <Route path="/community/research-centre" element={<MainLayout><MemberResearch /></MainLayout>} />
          <Route path="/community/growth" element={<MainLayout><MemberGrowth /></MainLayout>} />
          <Route path="/community/learning" element={<MainLayout><MemberLearning /></MainLayout>} />
          <Route path="/community/profile" element={<MainLayout><CommunityProfile /></MainLayout>} />
          <Route path="/community/directory" element={<MainLayout><CommunityDirectory /></MainLayout>} />
          <Route path="/community/messages" element={<MainLayout><CommunityMessages /></MainLayout>} />
          <Route path="/community/notifications" element={<MainLayout><CommunityNotifications /></MainLayout>} />
          <Route path="/community/announcements" element={<MainLayout><CommunityAnnouncements /></MainLayout>} />
          <Route path="/community/discussions" element={<MainLayout><CommunityDiscussions /></MainLayout>} />
          <Route path="/community/events" element={<MainLayout><CommunityEvents /></MainLayout>} />
          <Route path="/community/polls" element={<MainLayout><CommunityPolls /></MainLayout>} />
          <Route path="/community/resources" element={<MainLayout><CommunityResources /></MainLayout>} />
          <Route path="/community/admin/login" element={<AdminLogin />} />
          <Route path="/community/admin" element={<AdminMfaGate><AdminDashboard /></AdminMfaGate>} />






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
          <Route path="/community/certificate-verification" element={<MainLayout><VerifyCertificate /></MainLayout>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
</DataCoPSuspense>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
