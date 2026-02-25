import React, { useState } from 'react';
import { Search, Bell, User, Filter, Thermometer } from 'lucide-react';

const TopNav = ({ onSearch, searchQuery, setSearchQuery, unit, setUnit }) => {
    const [showFilters, setShowFilters] = useState(false);

    return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 20px', height: '80px', position: 'sticky', top: 0, zIndex: 10 }}>
            <div className="glass-panel" style={{ display: 'flex', alignItems: 'center', padding: '0 20px', width: '400px', height: '48px' }}>
                <Search size={18} color="var(--text-secondary)" />
                <input
                    type="text"
                    placeholder="Search city, ZIP or coordinates..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && onSearch(searchQuery)}
                    style={{
                        background: 'transparent',
                        border: 'none',
                        color: 'white',
                        padding: '0 12px',
                        width: '100%',
                        outline: 'none',
                        fontSize: '0.9rem'
                    }}
                />
                <button
                    onClick={() => onSearch(searchQuery)}
                    className="glass-button"
                    style={{ padding: '6px 16px', fontSize: '0.8rem', height: '32px' }}
                >
                    Search
                </button>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div className="glass-panel" style={{ display: 'flex', padding: '4px', gap: '4px' }}>
                    <button
                        onClick={() => setUnit('m')}
                        style={{
                            border: 'none',
                            background: unit === 'm' ? 'var(--glass-accent)' : 'transparent',
                            color: 'white',
                            padding: '6px 12px',
                            borderRadius: '8px',
                            fontSize: '0.8rem',
                            cursor: 'pointer'
                        }}
                    >
                        °C
                    </button>
                    <button
                        onClick={() => setUnit('f')}
                        style={{
                            border: 'none',
                            background: unit === 'f' ? 'var(--glass-accent)' : 'transparent',
                            color: 'white',
                            padding: '6px 12px',
                            borderRadius: '8px',
                            fontSize: '0.8rem',
                            cursor: 'pointer'
                        }}
                    >
                        °F
                    </button>
                </div>

                <button className="icon-button" onClick={() => setShowFilters(!showFilters)} style={{ position: 'relative' }}>
                    <Filter size={18} />
                    {showFilters && (
                        <div className="glass-panel" style={{ position: 'absolute', top: '50px', right: 0, width: '200px', padding: '16px', textAlign: 'left', zIndex: 20 }}>
                            <p style={{ fontSize: '0.8rem', fontWeight: 600, marginBottom: '12px' }}>Search Filters</p>
                            <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>Include Hourly</label>
                            <input type="checkbox" defaultChecked />
                            <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-secondary)', margin: '12px 0 4px' }}>Language</label>
                            <select style={{ background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', color: 'white', fontSize: '0.75rem', width: '100%', padding: '4px' }}>
                                <option>English</option>
                                <option>Spanish</option>
                                <option>French</option>
                            </select>
                        </div>
                    )}
                </button>
                <button className="icon-button">
                    <Bell size={18} />
                </button>
                <div style={{ width: '1px', height: '24px', background: 'var(--glass-border)', margin: '0 4px' }} />
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ textAlign: 'right' }}>
                        <p style={{ fontSize: '0.85rem', fontWeight: 600 }}>Guest User</p>
                        <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>Enterprise</p>
                    </div>
                    <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'var(--glass-accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--glass-border)' }}>
                        <User size={20} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TopNav;
