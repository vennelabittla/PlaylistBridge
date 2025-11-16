import { createContext, useState, useContext, useEffect } from 'react';
import { spotifyAPI } from '../utils/api';

const UserContext = createContext();

// Custom hook to use the context
export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within UserProvider');
  }
  return context;
};

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [playlists, setPlaylists] = useState([]);

  // Check if user is logged in on mount
  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const userData = await spotifyAPI.getProfile();
      setUser(userData);
    } catch (error) {
      console.log('User not authenticated');
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const fetchPlaylists = async () => {
    try {
      const data = await spotifyAPI.getPlaylists();
      setPlaylists(data.items || []);
      return data.items || [];
    } catch (error) {
      console.error('Error fetching playlists:', error);
      throw error;
    }
  };

  const logout = () => {
    setUser(null);
    setPlaylists([]);
  };

  const value = {
    user,
    setUser,
    loading,
    playlists,
    setPlaylists,
    fetchPlaylists,
    logout,
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};