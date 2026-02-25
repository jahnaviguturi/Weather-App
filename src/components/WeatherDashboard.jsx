import React, { useState, useEffect } from 'react';
import WeatherCard from './WeatherCard';
import { Thermometer, Wind, Droplets, Sun, Cloud, Eye, Compass, Waves, CloudRain } from 'lucide-react';
import { weatherService } from '../api/weather';
import { motion, AnimatePresence } from 'framer-motion';

const WeatherDashboard = ({ activeTab, query }) => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchData();
    }, [activeTab, query]);

    const fetchData = async () => {
        setLoading(true);
        setError(null);
        try {
            let result;
            switch (activeTab) {
                case 'current':
                    result = await weatherService.getCurrent(query);
                    break;
                case 'forecast':
                    result = await weatherService.getForecast(query);
                    break;
                case 'historical':
                    const today = new Date().toISOString().split('T')[0];
                    result = await weatherService.getHistorical(query, today);
                    break;
                case 'marine':
                    result = await weatherService.getMarine(query);
                    break;
                default:
                    result = await weatherService.getCurrent(query);
            }

            if (result.error) {
                setError(result.error.info || 'API Error');
            } else {
                setData(result);
            }
        } catch (err) {
            setError('Failed to fetch data');
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div style={{ padding: '40px', display: 'flex', justifyContent: 'center', alignItems: 'center', height: '400px' }}>
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                    style={{ width: '40px', height: '40px', border: '3px solid var(--glass-border)', borderTopColor: 'var(--accent-purple)', borderRadius: '50%' }}
                />
            </div>
        );
    }

    if (error) {
        return (
            <div style={{ padding: '40px' }}>
                <div className="glass-panel" style={{ padding: '24px', textAlign: 'center', color: '#f87171' }}>
                    <p>{error}</p>
                    <button className="glass-button" style={{ marginTop: '16px', marginInline: 'auto' }} onClick={fetchData}>Retry</button>
                </div>
            </div>
        );
    }

    if (!data) return null;

    const current = data.current;
    const location = data.location;
    const forecast = data.forecast;
    // Weatherstack often returns forecast as an object with dates as keys

    return (
        <div style={{ padding: '0 20px 40px 20px' }}>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={{ marginBottom: '32px' }}
            >
                <h1 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '8px' }}>
                    {location.name}, <span style={{ color: 'var(--text-secondary)', fontWeight: 400 }}>{location.country}</span>
                </h1>
                <p style={{ color: 'var(--text-secondary)' }}>{new Date(location.localtime).toDateString()} • {location.localtime.split(' ')[1]}</p>
            </motion.div>

            {activeTab === 'current' && current && (
                <>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', marginBottom: '40px' }}>
                        <WeatherCard
                            title="Temperature"
                            value={current.temperature}
                            unit="°C"
                            icon={<Thermometer />}
                            color="var(--accent-purple)"
                            trend={2}
                        />
                        <WeatherCard
                            title="Wind Speed"
                            value={current.wind_speed}
                            unit="km/h"
                            icon={<Wind />}
                            color="var(--accent-cyan)"
                        />
                        <WeatherCard
                            title="Humidity"
                            value={current.humidity}
                            unit="%"
                            icon={<Droplets />}
                            color="var(--accent-pink)"
                        />
                        <WeatherCard
                            title="UV Index"
                            value={current.uv_index}
                            unit="idx"
                            icon={<Sun />}
                            color="#fbbf24"
                        />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '20px' }}>
                        <div className="glass-panel" style={{ padding: '32px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                                <h3 style={{ fontSize: '1.2rem' }}>Weather Conditions</h3>
                                <span className="glass-button" style={{ padding: '4px 12px', fontSize: '0.8rem' }}>Detailed</span>
                            </div>
                            <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
                                <div style={{ flex: 1, minWidth: '150px' }}>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '8px' }}>Precipitation</p>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                        <CloudRain size={24} color="var(--accent-cyan)" />
                                        <span style={{ fontSize: '1.4rem', fontWeight: 600 }}>{current.precip} mm</span>
                                    </div>
                                </div>
                                <div style={{ flex: 1, minWidth: '150px' }}>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '8px' }}>Visibility</p>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                        <Eye size={24} color="var(--accent-purple)" />
                                        <span style={{ fontSize: '1.4rem', fontWeight: 600 }}>{current.visibility} km</span>
                                    </div>
                                </div>
                                <div style={{ flex: 1, minWidth: '150px' }}>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '8px' }}>Pressure</p>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                        <Compass size={24} color="var(--accent-pink)" />
                                        <span style={{ fontSize: '1.4rem', fontWeight: 600 }}>{current.pressure} mb</span>
                                    </div>
                                </div>
                                <div style={{ flex: 1, minWidth: '150px' }}>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '8px' }}>Wind Direction</p>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                        <Compass size={24} style={{ transform: `rotate(${current.wind_degree}deg)` }} color="#4ade80" />
                                        <span style={{ fontSize: '1.4rem', fontWeight: 600 }}>{current.wind_dir}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="glass-panel" style={{ padding: '32px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
                            <img src={current.weather_icons[0]} alt="weather icon" style={{ width: '80px', height: '80px', borderRadius: '20px', marginBottom: '16px', boxShadow: '0 0 30px rgba(255,255,255,0.1)' }} />
                            <h2 style={{ fontSize: '1.8rem', marginBottom: '8px' }}>{current.weather_descriptions[0]}</h2>
                            <p style={{ color: 'var(--text-secondary)' }}>Feels like {current.feelslike}°C</p>
                            <div style={{ marginTop: '24px', width: '100%', height: '80px', background: 'var(--glass-accent)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <p style={{ fontSize: '0.9rem' }}>Cloud Cover: {current.cloudcover}%</p>
                            </div>
                        </div>
                    </div>
                </>
            )}

            {activeTab === 'forecast' && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
                    {forecast ? Object.entries(forecast).map(([date, day]) => (
                        <div key={date} className="glass-panel" style={{ padding: '20px', textAlign: 'center' }}>
                            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '12px' }}>{date}</p>
                            <div style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '8px' }}>{day.avgtemp}°C</div>
                            <p style={{ fontSize: '0.8rem' }}>{day.maxtemp}° / {day.mintemp}°</p>
                        </div>
                    )) : (
                        <div className="glass-panel" style={{ padding: '40px', textAlign: 'center', gridColumn: '1 / -1' }}>
                            <p>Forecast data not available on current plan.</p>
                        </div>
                    )}
                </div>
            )}

            {(activeTab === 'marine' || activeTab === 'historical' || activeTab === 'location') && (
                <div className="glass-panel" style={{ padding: '40px', textAlign: 'center' }}>
                    <Waves size={48} color="var(--accent-cyan)" style={{ marginBottom: '20px' }} />
                    <h3>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} View</h3>
                    <p style={{ color: 'var(--text-secondary)', marginTop: '12px' }}>Specific detailed view for {activeTab} coming soon.</p>
                    <div style={{ marginTop: '20px', textAlign: 'left', background: 'rgba(0,0,0,0.2)', padding: '20px', borderRadius: '12px', fontSize: '0.85rem' }}>
                        <strong>Location:</strong> {location.name}, {location.region}, {location.country}<br />
                        <strong>Timezone:</strong> {location.timezone_id}<br />
                        <strong>Lat/Long:</strong> {location.lat}, {location.lon}
                    </div>
                </div>
            )}
        </div>
    );
};

export default WeatherDashboard;
