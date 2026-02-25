import React from 'react';
import { Cloud, MapPin, Calendar, Anchor, LayoutDashboard, Settings, Info } from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab }) => {
    const menuItems = [
        { id: 'current', label: 'Current Weather', icon: <LayoutDashboard size={20} /> },
        { id: 'forecast', label: 'Forecast', icon: <Cloud size={20} /> },
        { id: 'historical', label: 'Historical Data', icon: <Calendar size={20} /> },
        { id: 'marine', label: 'Marine Weather', icon: <Anchor size={20} /> },
        { id: 'location', label: 'Location Details', icon: <MapPin size={20} /> },
    ];

    return (
        <div className="sidebar glass-card">
            <div className="sidebar-logo">
                <div className="logo-icon animate-float">
                    <Cloud className="text-accent-primary" size={32} />
                </div>
                <span className="logo-text">SkyGlass <span className="text-accent-secondary">SaaS</span></span>
            </div>

            <nav className="sidebar-nav">
                {menuItems.map((item) => (
                    <div
                        key={item.id}
                        className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
                        onClick={() => setActiveTab(item.id)}
                    >
                        <span className="nav-icon">{item.icon}</span>
                        <span className="nav-label">{item.label}</span>
                    </div>
                ))}
            </nav>

            <div className="sidebar-footer">
                <div className="nav-item">
                    <Settings size={20} />
                    <span>Settings</span>
                </div>
                <div className="nav-item">
                    <Info size={20} />
                    <span>About</span>
                </div>
            </div>


        </div>
    );
};

export default Sidebar;
