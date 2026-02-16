
import React, { useState } from 'react';
import Layout from './components/Layout';
import ChatScreen from './screens/ChatScreen';
import MemoryScreen from './screens/MemoryScreen';
import TrackingScreen from './screens/TrackingScreen';
import SettingsScreen from './screens/SettingsScreen';
import DreamDetailScreen from './screens/DreamDetailScreen';
import { TabType, DreamEntry } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('chat');
  const [selectedDream, setSelectedDream] = useState<DreamEntry | null>(null);

  const renderScreen = () => {
    switch (activeTab) {
      case 'chat':
        return <ChatScreen />;
      case 'memory':
        return <MemoryScreen onSelectDream={setSelectedDream} />;
      case 'tracking':
        return <TrackingScreen />;
      case 'settings':
        return <SettingsScreen />;
      default:
        return <ChatScreen />;
    }
  };

  return (
    <div className="dark">
      <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
        {renderScreen()}
      </Layout>

      {selectedDream && (
        <DreamDetailScreen 
          dream={selectedDream} 
          onBack={() => setSelectedDream(null)} 
        />
      )}
    </div>
  );
};

export default App;
