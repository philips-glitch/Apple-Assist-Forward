
import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { Dashboard } from './pages/Dashboard';
import { ListingManagement } from './pages/ListingManagement';
import { NegotiationDetail } from './pages/NegotiationDetail';
import { NegotiationHistory } from './pages/NegotiationHistory';
import { AdminPanel } from './pages/AdminPanel';
import { Login } from './pages/Login';
import { MyBidsList } from './pages/MyBidsList';
import { Watchlist } from './pages/Watchlist';
import { SystemDocs } from './pages/SystemDocs';
import { ViewState, User, Language } from './types';
import { MOCK_USERS } from './constants';

function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(MOCK_USERS[0]);
  const [currentView, setCurrentView] = useState<ViewState>('ADMIN_BID_MGMT');
  const [lastListView, setLastListView] = useState<ViewState>('SEARCH_VEHICLES');
  const [lang, setLang] = useState<Language>('JP');

  const [selectedVehicleId, setSelectedVehicleId] = useState<string | null>(null);
  const [filteredMessageVehicleId, setFilteredMessageVehicleId] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleVehicleSelect = (id: string) => {
    if (['SEARCH_VEHICLES', 'MY_INVENTORY', 'WATCHLIST', 'ADMIN_BID_MGMT', 'MY_BIDS', 'NEGOTIATION_HISTORY'].includes(currentView)) {
        if (currentView !== 'NEGOTIATION_DETAIL') {
            setLastListView(currentView);
        }
    }
    setSelectedVehicleId(id);
    setCurrentView('NEGOTIATION_DETAIL');
  };

  const handleMessageSelect = (vehicleId: string) => {
      setFilteredMessageVehicleId(vehicleId);
      if (currentUser?.role === 'ADMIN') {
          setCurrentView('ADMIN_BID_MGMT');
      } else {
          setCurrentView('NEGOTIATION_HISTORY');
      }
  };

  const handleBackToListing = () => {
    setSelectedVehicleId(null);
    setCurrentView(lastListView);
  };

  const renderContent = () => {
    if (!currentUser) return null;

    switch (currentView) {
      case 'DASHBOARD':
        return <Dashboard user={currentUser} onVehicleSelect={handleVehicleSelect} lang={lang} />;
      
      case 'SEARCH_VEHICLES':
        return (
          <ListingManagement 
            mode="buy"
            user={currentUser} 
            onVehicleSelect={handleVehicleSelect}
            onMessageSelect={handleMessageSelect}
            lang={lang}
          />
        );

      case 'MY_INVENTORY':
        return (
          <ListingManagement 
            mode="sell"
            user={currentUser} 
            onVehicleSelect={handleVehicleSelect}
            onMessageSelect={handleMessageSelect}
            lang={lang}
          />
        );

      case 'MY_BIDS':
         return (
             <MyBidsList 
                user={currentUser}
                onVehicleSelect={handleVehicleSelect}
                lang={lang}
             />
         );

      case 'WATCHLIST':
        return <Watchlist user={currentUser} onVehicleSelect={handleVehicleSelect} lang={lang} />;

      case 'NEGOTIATION_DETAIL':
        return (
          <NegotiationDetail 
            user={currentUser} 
            vehicleId={selectedVehicleId}
            onBack={handleBackToListing}
            lang={lang}
          />
        );
      
      case 'NEGOTIATION_HISTORY':
        return (
          <NegotiationHistory 
            user={currentUser} 
            initialFilterVehicleId={filteredMessageVehicleId} 
            lang={lang}
          />
        );

      case 'ADMIN_BID_MGMT':
      case 'ADMIN_STORE_MASTER':
      case 'ADMIN_CUSTOMER_MASTER':
      case 'ADMIN_STORE_USERS':
      case 'ADMIN_ADMIN_USERS':
        return (
            <AdminPanel 
                user={currentUser} 
                view={currentView} 
                negotiationFilterVehicleId={currentView === 'ADMIN_BID_MGMT' ? filteredMessageVehicleId : null}
                lang={lang}
            />
        );
      
      case 'ADMIN_DOCS':
        return <SystemDocs lang={lang} />;
        
      default:
        return <Dashboard user={currentUser} onVehicleSelect={handleVehicleSelect} lang={lang} />;
    }
  };

  if (!currentUser) {
    return <Login onLogin={setCurrentUser} lang={lang} onLangChange={setLang} />;
  }

  const activeSidebarId = currentView === 'NEGOTIATION_DETAIL' ? lastListView : currentView;

  return (
    <div className="flex h-screen bg-gray-50 font-sans">
      <Sidebar 
        currentView={activeSidebarId} 
        onChangeView={(view) => {
          setCurrentView(view);
          if (view !== 'NEGOTIATION_DETAIL') {
              setSelectedVehicleId(null);
              // Only reset filter if explicitly navigating via sidebar
              if (view !== 'ADMIN_BID_MGMT' && view !== 'NEGOTIATION_HISTORY') {
                  setFilteredMessageVehicleId(null);
              }
          }
          setIsMobileMenuOpen(false);
        }} 
        currentUser={currentUser}
        onLogout={() => setCurrentUser(null)}
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        lang={lang}
      />
      
      <div className="flex-1 md:ml-64 flex flex-col h-screen overflow-hidden">
        <Header 
          user={currentUser} 
          onLogout={() => setCurrentUser(null)} 
          onMenuClick={() => setIsMobileMenuOpen(true)}
          lang={lang}
          onLangChange={setLang}
        />
        
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 p-4 md:p-8">
          <div className="max-w-7xl mx-auto">
             {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
