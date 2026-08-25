import React from 'react';
import { MobileAppShell } from './components/layout/MobileAppShell';
import { HomeView } from './components/home/HomeView';
import { ProductListingView } from './components/product/ProductListingView';
import { ProductDetailView } from './components/product/ProductDetailView';
import { WishlistView } from './components/wishlist/WishlistView';
import { BagView } from './components/bag/BagView';
import { ProfileView } from './components/profile/ProfileView';
import { DecisionAssistSheet } from './components/decision/DecisionAssistSheet';
import { WatchPreferencesModal } from './components/watch/WatchPreferencesModal';
import { OrderConfirmationModal } from './components/bag/OrderConfirmationModal';
import { useAppState } from './context/AppStateContext';

export const App: React.FC = () => {
  const { currentScreen } = useAppState();

  const renderActiveScreen = () => {
    switch (currentScreen) {
      case 'home':
        return <HomeView />;
      case 'listing':
        return <ProductListingView />;
      case 'detail':
        return <ProductDetailView />;
      case 'wishlist':
        return <WishlistView />;
      case 'bag':
        return <BagView />;
      case 'profile':
        return <ProfileView />;
      default:
        return <HomeView />;
    }
  };

  return (
    <MobileAppShell>
      {renderActiveScreen()}

      {/* Decision Assist Sheet (Modal over Wishlist/PDP) */}
      <DecisionAssistSheet />

      {/* Watch Preferences Modal */}
      <WatchPreferencesModal />

      {/* Mock Order Confirmation Modal */}
      <OrderConfirmationModal />
    </MobileAppShell>
  );
};
