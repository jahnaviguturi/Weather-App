import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import TopNav from './components/TopNav';
import Dashboard from './components/Dashboard';
import { fetchCurrentWeather, fetchForecast, fetchHistorical, fetchMarine } from './services/api';

function App() {
  const [activeTab, setActiveTab] = useState('current');
  const [searchQuery, setSearchQuery] = useState('New York');
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async () => {
    if (!searchQuery) return;
    setLoading(true);
    setError(null);
    try {
      let data;
      switch (activeTab) {
        case 'forecast':
          data = await fetchForecast(searchQuery);
          break;
        case 'historical':
          data = await fetchHistorical(searchQuery, '2023-01-01'); // Example date
          break;
        case 'marine':
          data = await fetchMarine(searchQuery);
          break;
        default:
          data = await fetchCurrentWeather(searchQuery);
      }

      if (data.error) {
        setError(data.error.info || "Failed to fetch weather data.");
      } else {
        setWeatherData(data);
      }
    } catch (err) {
      setError("Network error. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    handleSearch();
  }, [activeTab]);

  return (
    <div className="app-container">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="main-layout">
        <TopNav
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onSearch={handleSearch}
          location={weatherData?.location}
        />

        {error && (
          <div className="error-toast glass-card">
            <span>{error}</span>
            <button onClick={() => setError(null)}>×</button>
          </div>
        )}

        {loading && !weatherData ? (
          <div className="initial-loading">
            <div className="loader"></div>
            <span>SkyGlass is initializing...</span>
          </div>
        ) : (
          <Dashboard activeTab={activeTab} weatherData={weatherData} />
        )}
      </div>


    </div>
  );
}

export default App;
