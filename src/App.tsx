import React from 'react';
import { ShopProvider, useShop } from './context/ShopContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ExplorePage } from './pages/ExplorePage';
import { ComparePage } from './pages/ComparePage';
import { DealsPage } from './pages/DealsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { WishlistPage } from './pages/WishlistPage';
import { CartPage } from './pages/CartPage';
import { ProfilePage } from './pages/ProfilePage';
import { AIChatDrawer } from './components/AIChatDrawer';
import { VoiceSearchModal } from './components/VoiceSearchModal';
import { ComparisonTray } from './components/ComparisonTray';
import { PersonalizationWizard } from './components/PersonalizationWizard';
import { AuthModal } from './components/AuthModal';
import { ToastContainer } from './components/Toast';

const AppContent: React.FC = () => {
  const { page } = useShop();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#09090b] text-slate-900 dark:text-slate-200 transition-colors duration-200">
      {/* Global Header */}
      <Header />

      {/* Main Page Content */}
      <main className="flex-1">
        {page === 'home' && <HomePage />}
        {page === 'explore' && <ExplorePage />}
        {page === 'compare' && <ComparePage />}
        {page === 'deals' && <DealsPage />}
        {page === 'product-detail' && <ProductDetailPage />}
        {page === 'wishlist' && <WishlistPage />}
        {page === 'cart' && <CartPage />}
        {page === 'profile' && <ProfilePage />}
      </main>

      {/* Floating Comparison Tray */}
      <ComparisonTray />

      {/* AI Conversational Shopping Drawer */}
      <AIChatDrawer />

      {/* Voice Recognition Search Assistant Modal */}
      <VoiceSearchModal />

      {/* Personalized AI Calibration Wizard Modal */}
      <PersonalizationWizard />

      {/* Auth / Profile Modal */}
      <AuthModal />

      {/* Global Toast Alert Overlay */}
      <ToastContainer />

      {/* Global Footer */}
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <ShopProvider>
      <AppContent />
    </ShopProvider>
  );
}
