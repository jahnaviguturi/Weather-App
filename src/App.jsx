import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import TopNav from './components/TopNav';
import WeatherDashboard from './components/WeatherDashboard';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('current');
  const [query, setQuery] = useState('New York');
  const [unit, setUnit] = useState('m'); // 'm' for Celsius, 'f' for Fahrenheit

  const handleSearch = (newQuery) => {
    if (newQuery.trim()) {
      setQuery(newQuery);
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-deep)' }}>
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main style={{ marginLeft: '300px', flex: 1, position: 'relative' }}>
        <TopNav
          onSearch={handleSearch}
          searchQuery={query}
          setSearchQuery={setQuery}
          unit={unit}
          setUnit={setUnit}
        />

        <div className="scrollbar-hide" style={{ height: 'calc(100vh - 80px)', overflowY: 'auto' }}>
          <WeatherDashboard activeTab={activeTab} query={query} units={unit} />
        </div>
      </main>

      {/* Background Decorative Elements */}
      <div style={{ position: 'fixed', bottom: '5%', right: '5%', width: '300px', height: '300px', background: 'var(--accent-purple)', filter: 'blur(150px)', opacity: 0.1, zIndex: -1, borderRadius: '50%' }} />
      <div style={{ position: 'fixed', top: '10%', left: '20%', width: '200px', height: '200px', background: 'var(--accent-cyan)', filter: 'blur(120px)', opacity: 0.1, zIndex: -1, borderRadius: '50%' }} />
    </div>
  );
}

export default App;
