import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import PlaceholderPage from "@/components/layout/PlaceholderPage";
import { Hospital, Leaf, Mail } from "lucide-react";
import Index from "./pages/Index";
import KioskDemo from "./pages/KioskDemo";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/kiosk" element={<KioskDemo />} />
            <Route
              path="/hospitals"
              element={
                <PlaceholderPage
                  title="For Hospitals & Institutions"
                  description="A dedicated overview for hospital administrators covering HIS/EMR integration, deployment models, and ROI is coming together here."
                  icon={Hospital}
                />
              }
            />
            <Route
              path="/ayush"
              element={
                <PlaceholderPage
                  title="AYUSH Care Mode"
                  description="A deeper look at the Dashavidha Pariksha interview flow and Ayurvedic OPD workflow for AYUSH institutions is coming together here."
                  icon={Leaf}
                />
              }
            />
            <Route
              path="/contact"
              element={
                <PlaceholderPage
                  title="Request a Demo"
                  description="A contact and demo-scheduling form for hospitals and health systems is coming together here."
                  icon={Mail}
                />
              }
            />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
