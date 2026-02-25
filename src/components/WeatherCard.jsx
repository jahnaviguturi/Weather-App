import React from 'react';
import { motion } from 'framer-motion';

const WeatherCard = ({ title, value, unit, icon, trend, color }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.02 }}
            className="glass-panel"
            style={{ padding: '24px', flex: 1, minWidth: '200px', position: 'relative', overflow: 'hidden' }}
        >
            <div style={{ position: 'absolute', top: '-10px', right: '-10px', width: '60px', height: '60px', background: color, filter: 'blur(40px)', opacity: 0.3, borderRadius: '50%' }} />

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: 500 }}>{title}</div>
                <div style={{ color: color }}>{icon}</div>
            </div>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
                <span style={{ fontSize: '1.8rem', fontWeight: 700 }}>{value}</span>
                <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{unit}</span>
            </div>

            {trend && (
                <div style={{ marginTop: '12px', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '4px', color: trend > 0 ? '#4ade80' : '#f87171' }}>
                    <span>{trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%</span>
                    <span style={{ color: 'var(--text-secondary)' }}>from yesterday</span>
                </div>
            )}
        </motion.div>
    );
};

export default WeatherCard;
