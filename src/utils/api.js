import axios from 'axios';

// Get backend URL from environment variable
const API_BASE_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true, // Important: This sends cookies with requests
});

// Spotify API calls
export const spotifyAPI = {
  // Start Spotify OAuth flow
  login: () => {
    window.location.href = `${API_BASE_URL}/api/spotify/login`;
  },

  // Get user's Spotify playlists
  getPlaylists: async () => {
    const response = await api.get('/api/spotify/playlists');
    return response.data;
  },

  // Get user profile
  getProfile: async () => {
    const response = await api.get('/api/spotify/profile');
    return response.data;
  },
};

// YouTube API calls (placeholder for now)
export const youtubeAPI = {
  transferPlaylist: async (playlistId) => {
    const response = await api.post(`/api/youtube/transfer/${playlistId}`);
    return response.data;
  },
};

export default api;