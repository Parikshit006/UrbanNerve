import { useState, useEffect, createContext, useContext } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import AgentSidebar from './components/AgentSidebar';
import CityHealth from './components/CityHealth';
import ImpactTicker from './components/ImpactTicker';
import MapSection from './components/MapSection';
import WorkOrders from './components/WorkOrders';
import Scenarios from './components/Scenarios';
import TrafficPanel from './components/TrafficPanel';
import CollaborationFeed from './components/CollaborationFeed';
import InactionLog from './components/InactionLog';
import MonsoonBanner from './components/MonsoonBanner';

export const MonsoonContext = createContext();

export function useMonsoon() {
  return useContext(MonsoonContext);
}

function App() {
  const [monsoonMode, setMonsoonMode] = useState(false);

  return (
    <MonsoonContext.Provider value={{ monsoonMode, setMonsoonMode }}>
      <Navbar />
      {monsoonMode && <MonsoonBanner />}
      <div className={`app-layout ${monsoonMode ? 'has-banner' : ''}`}>
        <AgentSidebar />
        <main className="main-content">
          <CityHealth />
          <ImpactTicker />
          <div className="map-wo-row section">
            <MapSection />
            <WorkOrders />
          </div>
          <Scenarios />
          <TrafficPanel />
          <CollaborationFeed />
          <InactionLog />
        </main>
      </div>
    </MonsoonContext.Provider>
  );
}

export default App;
