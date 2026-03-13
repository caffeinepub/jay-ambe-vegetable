import { Toaster } from "@/components/ui/sonner";
import { useState } from "react";
import AdminPanel from "./components/AdminPanel";
import DeliveryInfo from "./components/DeliveryInfo";
import Footer from "./components/Footer";
import Header from "./components/Header";
import HeroBanner from "./components/HeroBanner";
import HowToOrder from "./components/HowToOrder";
import VegetableCatalog from "./components/VegetableCatalog";
import { useInternetIdentity } from "./hooks/useInternetIdentity";
import { useIsAdmin } from "./hooks/useQueries";

export default function App() {
  const [showAdmin, setShowAdmin] = useState(false);
  const { isLoginSuccess, identity } = useInternetIdentity();
  const { data: isAdmin } = useIsAdmin();

  function handleAdminClick() {
    setShowAdmin((p) => !p);
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Toaster richColors position="top-center" />

      <Header onAdminClick={handleAdminClick} showAdmin={showAdmin} />

      <main className="flex-1">
        <HeroBanner />

        {/* Admin Panel — only for logged-in admins */}
        {isLoginSuccess && identity && isAdmin && showAdmin && <AdminPanel />}

        <VegetableCatalog />
        <HowToOrder />
        <DeliveryInfo />
      </main>

      <Footer />
    </div>
  );
}
