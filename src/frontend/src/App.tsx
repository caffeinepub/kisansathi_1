import { Layout } from "@/components/Layout";
import { Toaster } from "@/components/ui/sonner";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { ChatbotPage } from "@/pages/ChatbotPage";
import { DiseasePage } from "@/pages/DiseasePage";
import { ExpensePage } from "@/pages/ExpensePage";
import { FamilyPage } from "@/pages/FamilyPage";
import { HomePage } from "@/pages/HomePage";
import { MarketPage } from "@/pages/MarketPage";
import { RentalPage } from "@/pages/RentalPage";
import { SettingsPage } from "@/pages/SettingsPage";
import { BrowserRouter, Route, Routes } from "react-router-dom";

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/disease" element={<DiseasePage />} />
            <Route path="/expenses" element={<ExpensePage />} />
            <Route path="/rental" element={<RentalPage />} />
            <Route path="/market" element={<MarketPage />} />
            <Route path="/chatbot" element={<ChatbotPage />} />
            <Route path="/family" element={<FamilyPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Routes>
        </Layout>
        <Toaster richColors position="top-right" />
      </BrowserRouter>
    </LanguageProvider>
  );
}
