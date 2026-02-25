import axios from 'axios';

const API_KEY = '4ddfd7a9cd3e22d5eb0b7ece828c0668';
const BASE_URL = 'http://api.weatherstack.com';

const weatherApi = axios.create({
  baseURL: BASE_URL,
  params: {
    access_key: API_KEY,
  },
});

export const fetchCurrentWeather = async (query) => {
  try {
    const response = await weatherApi.get('/current', {
      params: { query },
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching current weather:", error);
    throw error;
  }
};

export const fetchForecast = async (query, days = 7) => {
  try {
    const response = await weatherApi.get('/forecast', {
      params: { query, forecast_days: days },
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching forecast:", error);
    throw error;
  }
};

export const fetchHistorical = async (query, date) => {
  try {
    const response = await weatherApi.get('/historical', {
      params: { query, historical_date: date },
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching historical weather:", error);
    throw error;
  }
};

export const fetchMarine = async (query) => {
  try {
    const response = await weatherApi.get('/marine', {
      params: { query },
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching marine weather:", error);
    throw error;
  }
};

export const fetchAutocomplete = async (query) => {
  try {
    const response = await weatherApi.get('/autocomplete', {
      params: { query },
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching autocomplete:", error);
    throw error;
  }
};
