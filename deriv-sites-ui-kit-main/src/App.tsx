import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import ProtectedRoute from "@/components/ProtectedRoute";
import Index from "./pages/Index";
import PublicHome from "./pages/PublicHome";
import Dashboard from "./pages/Dashboard";
import Builder from "./pages/Builder";
import NewSite from "./pages/NewSite";
import Domains from "./pages/Domains";
import PlatformUpdates from "./pages/PlatformUpdates";
import XMLBots from "./pages/XMLBots";
import Settings from "./pages/Settings";
import Auth from "./pages/Auth";
import ResetPassword from "./pages/ResetPassword";
import NotFound from "./pages/NotFound";
import Admin from "./pages/Admin";
import Support from "./pages/Support";
import ApiPlatforms from "./pages/ApiPlatforms";
import SiteRuntimeConfig from "./pages/SiteRuntimeConfig";
import SiteWizard from "./pages/SiteWizard";
import Sidebar from "./components/Sidebar";
import MobileNav from "./components/MobileNav";
import WorkspaceTopbar from "./components/WorkspaceTopbar";

const queryClient = new QueryClient();

const Home = () => {
  const { user, loading } = useAuth();
  if (loading) return <div className="min-h-screen bg-[#f8faf9]" />;
  if (!user) return <PublicHome />;
  return <ProtectedShell />;
};

const ProtectedShell = () => (
  <ProtectedRoute>
    <div className="manager-shell workspace-theme min-h-screen flex flex-col lg:flex-row">
      <MobileNav />
      <Sidebar />
      <main className="flex-1 lg:ml-[230px] min-w-0 flex flex-col pt-16 lg:pt-0">
        <WorkspaceTopbar />
        <Routes>
          <Route path="/" element={<div className="manager-light flex flex-1 flex-col"><Index /></div>} />
          <Route path="/builder" element={<Builder />} />
          <Route path="/sites/new" element={<NewSite />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/domains" element={<Domains />} />
          <Route path="/platform-updates" element={<PlatformUpdates />} />
          <Route path="/xml-bots" element={<XMLBots />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/support" element={<Support />} />
          <Route path="/api-platforms" element={<ApiPlatforms />} />
          <Route path="/setup/*" element={<Navigate to="/domains" replace />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/sites/:siteId/config" element={<SiteRuntimeConfig />} />
          <Route path="/sites/:siteId/wizard" element={<div className="manager-light flex flex-1"><SiteWizard /></div>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  </ProtectedRoute>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/auth" element={<Auth />} />
            <Route path="/login" element={<Auth />} />
            <Route path="/signup" element={<Auth />} />
            <Route path="/forgot-password" element={<Auth />} />
            <Route path="/auth/reset-password" element={<ResetPassword />} />
            <Route path="/" element={<Home />} />
            <Route path="/*" element={<ProtectedShell />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
