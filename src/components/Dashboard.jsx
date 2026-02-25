import React from 'react';
import { Wind, Droplets, Sun, Eye, CloudRain, Thermometer } from 'lucide-react';

const WeatherCard = ({ title, value, unit, icon, description }) => (
    <div className="glass-card metric-card">
        <div className="card-header">
            <span className="card-icon">{icon}</span>
            <span className="card-title">{title}</span>
        </div>
        <div className="card-body">
            <h3 className="card-value">{value}<span className="card-unit">{unit}</span></h3>
            <p className="card-desc">{description}</p>
        </div>
    </div>
);

const CurrentView = ({ data }) => {
    if (!data?.current) return <div className="loading-state">Loading real-time data...</div>;

    const { current, location } = data;

    return (
        <div className="current-view-grid">
            <div className="glass-card main-weather-card">
                <div className="main-weather-content">
                    <div className="weather-status">
                        <span className="date-badge">{new Date(location.localtime).toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' })}</span>
                        <h1 className="main-temp">{current.temperature}°</h1>
                        <p className="weather-desc">{current.weather_descriptions[0]}</p>
                    </div>
                    <div className="weather-icon-large animate-float">
                        <img src={current.weather_icons[0]} alt="weather icon" />
                    </div>
                </div>
                <div className="main-weather-footer">
                    <div className="footer-item">
                        <Thermometer size={18} />
                        <span>Feels like {current.feelslike}°</span>
                    </div>
                    <div className="footer-item">
                        <Sun size={18} />
                        <span>UV Index {current.uv_index}</span>
                    </div>
                    <div className="footer-item">
                        <Wind size={18} />
                        <span>Wind {current.wind_speed} km/h</span>
                    </div>
                </div>
            </div>

            <div className="metrics-grid">
                <WeatherCard
                    title="Humidity"
                    value={current.humidity}
                    unit="%"
                    icon={<Droplets size={20} className="text-info" />}
                    description="Relative humidity in the air"
                />
                <WeatherCard
                    title="Pressure"
                    value={current.pressure}
                    unit="mb"
                    icon={<CloudRain size={20} className="text-accent-secondary" />}
                    description="Atmospheric pressure"
                />
                <WeatherCard
                    title="Visibility"
                    value={current.visibility}
                    unit="km"
                    icon={<Eye size={20} className="text-warning" />}
                    description="Distance visible to the horizon"
                />
                <WeatherCard
                    title="Precipitation"
                    value={current.precip}
                    unit="mm"
                    icon={<CloudRain size={20} className="text-accent-primary" />}
                    description="Rainfall in the last hour"
                />
            </div>
        </div>
    );
};

const Dashboard = ({ activeTab, weatherData }) => {
    return (
        <div className="dashboard-content">
            {activeTab === 'current' && <CurrentView data={weatherData} />}
            {activeTab === 'forecast' && (
                <div className="placeholder-view glass-card">
                    <h2>Forecast Analytics</h2>
                    <p>Analyzing 7-day trends for {weatherData?.location?.name}...</p>
                    {/* Implement Forecast chart/list here */}
                    <div className="forecast-coming-soon">
                        {weatherData?.forecast ? (
                            <div className="forecast-list">
                                {Object.keys(weatherData.forecast).map(date => (
                                    <div key={date} className="forecast-item glass-card">
                                        <span>{date}</span>
                                        <span>{weatherData.forecast[date].maxtemp}°C</span>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="upgrade-notice">
                                <Info size={40} />
                                <p>Forecast data requires a Professional/Enterprise plan API key.</p>
                                <button className="upgrade-btn">Upgrade Plan</button>
                            </div>
                        )}
                    </div>
                </div>
            )}
            {activeTab === 'historical' && (
                <div className="placeholder-view glass-card">
                    <h2>Historical Archive</h2>
                    <p>Accessing past weather records...</p>
                    <div className="upgrade-notice">
                        <p>This feature is available in the Standard SaaS plan.</p>
                    </div>
                </div>
            )}
            {activeTab === 'marine' && (
                <div className="placeholder-view glass-card">
                    <h2>Marine Intelligence</h2>
                    <p>Fetching swell heights and ocean currents...</p>
                    <div className="upgrade-notice">
                        <p>Marine data requires specific coordinates and a Premium plan.</p>
                    </div>
                </div>
            )}
            {activeTab === 'location' && (
                <div className="placeholder-view glass-card">
                    <h2>Location Intelligence</h2>
                    <div className="location-details-grid">
                        <div className="detail-item">
                            <label>Timezone</label>
                            <span>{weatherData?.location?.timezone_id}</span>
                        </div>
                        <div className="detail-item">
                            <label>Local Time</label>
                            <span>{weatherData?.location?.localtime}</span>
                        </div>
                        <div className="detail-item">
                            <label>Lat/Long</label>
                            <span>{weatherData?.location?.lat} / {weatherData?.location?.lon}</span>
                        </div>
                    </div>
                </div>
            )}


        </div>
    );
};

export default Dashboard;
