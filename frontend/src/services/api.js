import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const extractKeywords = async (text, method, top_n = 10) => {
  try {
    const response = await api.post('/extract', { text, method, top_n });
    return response.data;
  } catch (error) {
    console.error('Error extracting keywords:', error);
    throw error;
  }
};

export const compareAlgorithms = async (text, top_n = 10) => {
  try {
    const response = await api.post('/compare', { text, top_n, method: 'all' });
    return response.data;
  } catch (error) {
    console.error('Error comparing algorithms:', error);
    throw error;
  }
};

export const uploadFile = async (file) => {
  try {
    const formData = new FormData();
    formData.append('file', file);
    const response = await api.post('/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error uploading file:', error);
    throw error;
  }
};

export default api;
