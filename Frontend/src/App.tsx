import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import { GroupOrderProvider } from "./context/GroupOrderContext";
import { SupportProvider } from "./context/SupportContext";
import { VerificationProvider } from "./context/VerificationContext";
import { NotificationProvider } from "./context/NotificationContext";
import Index from "./pages/Index";
import Boys from "./pages/Boys";
import Girls from "./pages/Girls";
import Teachers from "./pages/Teachers";
import ClubCustomization from "./pages/ClubCustomization";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Orders from "./pages/Orders";
import GroupOrders from "./pages/GroupOrders";
import EventMerch from "./pages/EventMerch";
import ReturnPolicy from "./pages/ReturnPolicy";
import PaymentSupport from "./pages/PaymentSupport";
import Admin from "./pages/Admin";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <CartProvider>
        <GroupOrderProvider>
          <SupportProvider>
            <VerificationProvider>
              <NotificationProvider>
                <Toaster />
                <Sonner />
                <BrowserRouter>
                  <Routes>
                    <Route path="/" element={<Index />} />
                    <Route path="/boys" element={<Boys />} />
                    <Route path="/girls" element={<Girls />} />
                    <Route path="/teachers" element={<Teachers />} />
                    <Route path="/club-customization" element={<ClubCustomization />} />
                    <Route path="/cart" element={<Cart />} />
                    <Route path="/checkout" element={<Checkout />} />
                    <Route path="/orders" element={<Orders />} />
                    <Route path="/group-orders" element={<GroupOrders />} />
                    <Route path="/group-orders/:code" element={<GroupOrders />} />
                    <Route path="/event-merch" element={<EventMerch />} />
                    <Route path="/return-policy" element={<ReturnPolicy />} />
                    <Route path="/payment-support" element={<PaymentSupport />} />
                    <Route path="/admin" element={<Admin />} />
                    {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                    <Route path="*" element={<NotFound />} />
                  </Routes>
                </BrowserRouter>
              </NotificationProvider>
            </VerificationProvider>
          </SupportProvider>
        </GroupOrderProvider>
      </CartProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
