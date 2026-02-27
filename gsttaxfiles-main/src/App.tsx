import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import DashboardLayout from "./components/DashboardLayout";
import Index from "./pages/Index";
import KnowledgeGraph from "./pages/KnowledgeGraph";
import Reconciliation from "./pages/Reconciliation";
import ITCRisk from "./pages/ITCRisk";
import AuditTrails from "./pages/AuditTrails";
import VendorCompliance from "./pages/VendorCompliance";
import DataEntry from "./pages/DataEntry";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route element={<DashboardLayout />}>
            <Route path="/" element={<Index />} />
            <Route path="/knowledge-graph" element={<KnowledgeGraph />} />
            <Route path="/reconciliation" element={<Reconciliation />} />
            <Route path="/itc-risk" element={<ITCRisk />} />
            <Route path="/audit-trails" element={<AuditTrails />} />
            <Route path="/vendor-compliance" element={<VendorCompliance />} />
            <Route path="/data-entry" element={<DataEntry />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
