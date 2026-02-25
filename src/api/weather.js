const API_KEY = '4ddfd7a9cd3e22d5eb0b7ece828c0668';
const BASE_URL = 'http://api.weatherstack.com';

import axios from 'axios';

export const weatherService = {
    getCurrent: async (query, units = 'm') => {
        try {
            const response = await axios.get(`${BASE_URL}/current`, {
                params: {
                    access_key: API_KEY,
                    query: query,
                    units: units
                }
            });
            return response.data;
        } catch (error) {
            console.error('Error fetching current weather:', error);
            throw error;
        }
    },

    getForecast: async (query, units = 'm', days = 7) => {
        try {
            const response = await axios.get(`${BASE_URL}/forecast`, {
                params: {
                    access_key: API_KEY,
                    query: query,
                    units: units,
                    forecast_days: days,
                    hourly: 1
                }
            });
            return response.data;
        } catch (error) {
            console.error('Error fetching forecast:', error);
            throw error;
        }
    },

    getHistorical: async (query, date, units = 'm') => {
        try {
            const response = await axios.get(`${BASE_URL}/historical`, {
                params: {
                    access_key: API_KEY,
                    query: query,
                    units: units,
                    historical_date: date
                }
            });
            return response.data;
        } catch (error) {
            console.error('Error fetching historical weather:', error);
            throw error;
        }
    },

    getMarine: async (query, units = 'm') => {
        try {
            const response = await axios.get(`${BASE_URL}/marine`, {
                params: {
                    access_key: API_KEY,
                    query: query,
                    units: units
                }
            });
            return response.data;
        } catch (error) {
            console.error('Error fetching marine weather:', error);
            throw error;
        }
    },

    autocomplete: async (query) => {
        try {
            const response = await axios.get(`${BASE_URL}/autocomplete`, {
                params: {
                    access_key: API_KEY,
                    query: query
                }
            });
            return response.data;
        } catch (error) {
            console.error('Error with autocomplete:', error);
            throw error;
        }
    }
};
