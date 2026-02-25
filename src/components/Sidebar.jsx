import React from 'react';
import { LayoutDashboard, CloudRain, History, Waves, MapPin, Settings, HelpCircle, LogOut } from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab }) => {
    const menuItems = [
        { id: 'current', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
        { id: 'forecast', icon: <CloudRain size={20} />, label: 'Forecast' },
        { id: 'historical', icon: <History size={20} />, label: 'Historical' },
        { id: 'marine', icon: <Waves size={20} />, label: 'Marine' },
        { id: 'location', icon: <MapPin size={20} />, label: 'Locations' },
    ];

    return (
        <div className="glass-panel" style={{ height: 'calc(100vh - 40px)', width: '260px', margin: '20px', display: 'flex', flexDirection: 'column', padding: '24px', position: 'fixed', left: 0, zIndex: 100 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '40px', padding: '0 8px' }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'linear-gradient(135deg, var(--accent-purple), var(--accent-cyan))', display: 'flex', alignItems: 'center', justifyCenter: 'center' }}>
                    <CloudRain size={20} color="white" />
                </div>
                <h2 style={{ fontSize: '1.2rem', fontWeight: 700, letterSpacing: '-0.5px' }}>SkyGlass</h2>
            </div>

            <nav style={{ flex: 1 }}>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {menuItems.map((item) => (
                        <li key={item.id}>
                            <button
                                onClick={() => setActiveTab(item.id)}
                                style={{
                                    width: '100%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '12px',
                                    padding: '12px 16px',
                                    borderRadius: '12px',
                                    border: 'none',
                                    background: activeTab === item.id ? 'var(--glass-accent)' : 'transparent',
                                    color: activeTab === item.id ? 'white' : 'var(--text-secondary)',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s ease',
                                    fontSize: '0.95rem',
                                    fontWeight: activeTab === item.id ? 600 : 400,
                                    textAlign: 'left'
                                }}
                                className={activeTab === item.id ? 'glow-active' : ''}
                            >
                                {item.icon}
                                {item.label}
                            </button>
                        </li>
                    ))}
                </ul>
            </nav>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', paddingTop: '20px', borderTop: '1px solid var(--glass-border)' }}>
                <button style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', borderRadius: '12px', border: 'none', background: 'transparent', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                    <Settings size={20} />
                    Settings
                </button>
                <button style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', borderRadius: '12px', border: 'none', background: 'transparent', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                    <LogOut size={20} />
                    Logout
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
