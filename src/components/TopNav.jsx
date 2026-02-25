import React, { useState } from 'react';
import { Search, Bell, User, MapPin, Filter } from 'lucide-react';

const TopNav = ({ searchQuery, setSearchQuery, onSearch, location }) => {
    return (
        <div className="top-nav glass-card">
            <div className="location-info">
                <MapPin size={20} className="text-accent-secondary" />
                <div className="location-text">
                    <span className="city-name">{location?.name || 'Detecting...'}</span>
                    <span className="region-name">{location?.region}, {location?.country}</span>
                </div>
            </div>

            <div className="search-container">
                <div className="search-wrapper glass-card">
                    <Search size={18} className="text-dim" />
                    <input
                        type="text"
                        placeholder="Search city, region or zip..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && onSearch()}
                    />
                    <button className="filter-btn" title="Filter results">
                        <Filter size={16} />
                    </button>
                </div>
                <button className="search-btn" onClick={onSearch}>Search</button>
            </div>

            <div className="user-actions">
                <button className="icon-btn">
                    <Bell size={20} />
                    <span className="notification-badge"></span>
                </button>
                <div className="user-profile">
                    <div className="avatar">
                        <User size={20} />
                    </div>
                    <span className="user-name">Premium User</span>
                </div>
            </div>


        </div>
    );
};

export default TopNav;
