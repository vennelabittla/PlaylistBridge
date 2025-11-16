// import { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { useUser } from '../context/UserContext';
// import { youtubeAPI } from '../utils/api';
// import toast from 'react-hot-toast';
// import { Music, LogOut, Loader2, Youtube } from 'lucide-react';

// const Dashboard = () => {
//   const { user, loading, playlists, fetchPlaylists, logout } = useUser();
//   const [loadingPlaylists, setLoadingPlaylists] = useState(false);
//   const [transferringId, setTransferringId] = useState(null);
//   const navigate = useNavigate();

//   useEffect(() => {
//     // If not logged in, redirect to home
//     if (!loading && !user) {
//       navigate('/');
//       return;
//     }

//     // Fetch playlists when component mounts
//     if (user && playlists.length === 0) {
//       loadPlaylists();
//     }
//   }, [user, loading]);

//   const loadPlaylists = async () => {
//     setLoadingPlaylists(true);
//     try {
//       await fetchPlaylists();
//       toast.success('Playlists loaded successfully!');
//     } catch (error) {
//       toast.error('Failed to load playlists');
//       console.error(error);
//     } finally {
//       setLoadingPlaylists(false);
//     }
//   };

//   const handleTransfer = async (playlistId, playlistName) => {
//     setTransferringId(playlistId);
    
//     try {
//       await youtubeAPI.transferPlaylist(playlistId);
//       toast.success(`Transfer initiated successfully!`);
      
//       // Navigate to success page
//       navigate(`/success?playlist=${encodeURIComponent(playlistName)}`);
//     } catch (error) {
//       toast.error('Transfer failed. YouTube Music not connected yet.');
//       console.error(error);
//     } finally {
//       setTransferringId(null);
//     }
//   };

//   const handleLogout = () => {
//     logout();
//     navigate('/');
//     toast.success('Logged out successfully');
//   };

//   // Show loading spinner while checking auth
//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 flex items-center justify-center">
//         <Loader2 className="w-8 h-8 text-white animate-spin" />
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 text-white">
//       {/* Navigation Bar */}
//       <nav className="bg-black/20 backdrop-blur-md border-b border-white/10">
//         <div className="container mx-auto px-6 py-4">
//           <div className="flex items-center justify-between">
//             <div className="flex items-center space-x-2">
//               <Music className="w-8 h-8 text-spotify" />
//               <span className="text-2xl font-bold">PlaylistBridge</span>
//             </div>
            
//             <div className="flex items-center space-x-4">
//               {user && (
//                 <div className="flex items-center space-x-3">
//                   {user.images?.[0]?.url && (
//                     <img 
//                       src={user.images[0].url} 
//                       alt={user.display_name}
//                       className="w-10 h-10 rounded-full border-2 border-spotify"
//                     />
//                   )}
//                   <span className="font-medium">{user.display_name}</span>
//                 </div>
//               )}
//               <button
//                 onClick={handleLogout}
//                 className="flex items-center space-x-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-full transition-all"
//               >
//                 <LogOut className="w-4 h-4" />
//                 <span>Logout</span>
//               </button>
//             </div>
//           </div>
//         </div>
//       </nav>

//       {/* Main Content */}
//       <div className="container mx-auto px-6 py-12">
//         {/* Header */}
//         <div className="mb-8">
//           <h1 className="text-4xl font-bold mb-2">Your Playlists</h1>
//           <p className="text-gray-400">Select a playlist to transfer to YouTube Music</p>
//         </div>

//         {/* Loading State */}
//         {loadingPlaylists ? (
//           <div className="flex items-center justify-center py-20">
//             <Loader2 className="w-8 h-8 text-spotify animate-spin" />
//             <span className="ml-3 text-lg">Loading your playlists...</span>
//           </div>
//         ) : playlists.length === 0 ? (
//           // Empty State
//           <div className="text-center py-20">
//             <Music className="w-16 h-16 text-gray-600 mx-auto mb-4" />
//             <h2 className="text-2xl font-semibold mb-2">No playlists found</h2>
//             <p className="text-gray-400">Create some playlists on Spotify first!</p>
//           </div>
//         ) : (
//           // Playlists Grid
//           <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//             {playlists.map((playlist) => (
//               <div
//                 key={playlist.id}
//                 className="bg-white/5 backdrop-blur-lg rounded-xl overflow-hidden border border-white/10 hover:border-white/20 transition-all hover:transform hover:scale-105"
//               >
//                 {/* Playlist Cover */}
//                 <div className="relative aspect-square">
//                   {playlist.images?.[0]?.url ? (
//                     <img
//                       src={playlist.images[0].url}
//                       alt={playlist.name}
//                       className="w-full h-full object-cover"
//                     />
//                   ) : (
//                     <div className="w-full h-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
//                       <Music className="w-16 h-16 text-white/50" />
//                     </div>
//                   )}
//                 </div>

//                 {/* Playlist Info */}
//                 <div className="p-4">
//                   <h3 className="font-semibold text-lg mb-1 truncate">
//                     {playlist.name}
//                   </h3>
//                   <p className="text-sm text-gray-400 mb-4">
//                     {playlist.tracks?.total || 0} songs
//                   </p>

//                   {/* Transfer Button */}
//                   <button
//                     onClick={() => handleTransfer(playlist.id, playlist.name)}
//                     disabled={transferringId === playlist.id}
//                     className="w-full flex items-center justify-center space-x-2 bg-red-600 hover:bg-red-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white py-2 rounded-lg transition-all"
//                   >
//                     {transferringId === playlist.id ? (
//                       <>
//                         <Loader2 className="w-4 h-4 animate-spin" />
//                         <span>Transferring...</span>
//                       </>
//                     ) : (
//                       <>
//                         <Youtube className="w-4 h-4" />
//                         <span>Transfer to YouTube</span>
//                       </>
//                     )}
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Dashboard;


import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { youtubeAPI } from '../utils/api';
import toast from 'react-hot-toast';
import { Music, LogOut, Loader2, Youtube, CheckCircle, AlertCircle } from 'lucide-react';

const Dashboard = () => {
  const { user, loading, playlists, fetchPlaylists, logout } = useUser();
  const [loadingPlaylists, setLoadingPlaylists] = useState(false);
  const [transferringId, setTransferringId] = useState(null);
  const [youtubeConnected, setYoutubeConnected] = useState(false);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    // Check if YouTube was just connected
    if (searchParams.get('youtube') === 'connected') {
      setYoutubeConnected(true);
      toast.success('YouTube Music connected successfully!');
      // Remove the query parameter
      navigate('/dashboard', { replace: true });
    }

    // If not logged in, redirect to home
    if (!loading && !user) {
      navigate('/');
      return;
    }

    // Fetch playlists when component mounts
    if (user && playlists.length === 0) {
      loadPlaylists();
    }
  }, [user, loading, searchParams]);

  const loadPlaylists = async () => {
    setLoadingPlaylists(true);
    try {
      await fetchPlaylists();
      toast.success('Playlists loaded successfully!');
    } catch (error) {
      toast.error('Failed to load playlists');
      console.error(error);
    } finally {
      setLoadingPlaylists(false);
    }
  };

  const handleYouTubeConnect = () => {
    window.location.href = 'http://127.0.0.1:5000/api/youtube/login';
  };

  const handleTransfer = async (playlistId, playlistName) => {
    // Check if YouTube is connected first
    if (!youtubeConnected) {
      toast.error('Please connect YouTube Music first!');
      return;
    }

    setTransferringId(playlistId);
    
    try {
      const response = await youtubeAPI.transferPlaylist(playlistId);
      
      if (response.success) {
        toast.success('Transfer completed successfully!');
        
        // Navigate to success page with actual data
        navigate(`/success?playlist=${encodeURIComponent(playlistName)}&youtubeUrl=${encodeURIComponent(response.youtubePlaylistUrl)}&stats=${encodeURIComponent(JSON.stringify(response.stats))}`);
      } else {
        throw new Error(response.error || 'Transfer failed');
      }
    } catch (error) {
      console.error('Transfer error:', error);
      
      if (error.response?.data?.needsAuth) {
        toast.error('YouTube Music connection expired. Please reconnect.');
        setYoutubeConnected(false);
      } else {
        toast.error(error.response?.data?.error || 'Transfer failed. Please try again.');
      }
    } finally {
      setTransferringId(null);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
    toast.success('Logged out successfully');
  };

  // Show loading spinner while checking auth
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-white animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 text-white">
      {/* Navigation Bar */}
      <nav className="bg-black/20 backdrop-blur-md border-b border-white/10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Music className="w-8 h-8 text-spotify" />
              <span className="text-2xl font-bold">PlaylistBridge</span>
            </div>
            
            <div className="flex items-center space-x-4">
              {user && (
                <div className="flex items-center space-x-3">
                  {user.images?.[0]?.url && (
                    <img 
                      src={user.images[0].url} 
                      alt={user.display_name}
                      className="w-10 h-10 rounded-full border-2 border-spotify"
                    />
                  )}
                  <span className="font-medium">{user.display_name}</span>
                </div>
              )}
              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-full transition-all"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-12">
        {/* YouTube Connection Banner */}
        <div className="mb-8">
          {youtubeConnected ? (
            <div className="bg-green-500/20 border border-green-500/50 rounded-lg p-4 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-6 h-6 text-green-400" />
                <div>
                  <h3 className="font-semibold">YouTube Music Connected</h3>
                  <p className="text-sm text-gray-300">You can now transfer playlists</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-red-500/20 border border-red-500/50 rounded-lg p-4 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <AlertCircle className="w-6 h-6 text-red-400" />
                <div>
                  <h3 className="font-semibold">YouTube Music Not Connected</h3>
                  <p className="text-sm text-gray-300">Connect YouTube Music to transfer playlists</p>
                </div>
              </div>
              <button
                onClick={handleYouTubeConnect}
                className="flex items-center space-x-2 bg-red-600 hover:bg-red-700 px-6 py-2 rounded-lg transition-all"
              >
                <Youtube className="w-5 h-5" />
                <span>Connect YouTube Music</span>
              </button>
            </div>
          )}
        </div>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Your Playlists</h1>
          <p className="text-gray-400">
            {youtubeConnected 
              ? 'Select a playlist to transfer to YouTube Music' 
              : 'Connect YouTube Music first to enable transfers'}
          </p>
        </div>

        {/* Loading State */}
        {loadingPlaylists ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 text-spotify animate-spin" />
            <span className="ml-3 text-lg">Loading your playlists...</span>
          </div>
        ) : playlists.length === 0 ? (
          // Empty State
          <div className="text-center py-20">
            <Music className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h2 className="text-2xl font-semibold mb-2">No playlists found</h2>
            <p className="text-gray-400">Create some playlists on Spotify first!</p>
          </div>
        ) : (
          // Playlists Grid
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {playlists.map((playlist) => (
              <div
                key={playlist.id}
                className="bg-white/5 backdrop-blur-lg rounded-xl overflow-hidden border border-white/10 hover:border-white/20 transition-all hover:transform hover:scale-105"
              >
                {/* Playlist Cover */}
                <div className="relative aspect-square">
                  {playlist.images?.[0]?.url ? (
                    <img
                      src={playlist.images[0].url}
                      alt={playlist.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                      <Music className="w-16 h-16 text-white/50" />
                    </div>
                  )}
                </div>

                {/* Playlist Info */}
                <div className="p-4">
                  <h3 className="font-semibold text-lg mb-1 truncate">
                    {playlist.name}
                  </h3>
                  <p className="text-sm text-gray-400 mb-4">
                    {playlist.tracks?.total || 0} songs
                  </p>

                  {/* Transfer Button */}
                  <button
                    onClick={() => handleTransfer(playlist.id, playlist.name)}
                    disabled={transferringId === playlist.id || !youtubeConnected}
                    className={`w-full flex items-center justify-center space-x-2 py-2 rounded-lg transition-all ${
                      youtubeConnected
                        ? 'bg-red-600 hover:bg-red-700 disabled:bg-gray-600'
                        : 'bg-gray-700 cursor-not-allowed'
                    } disabled:cursor-not-allowed text-white`}
                    title={!youtubeConnected ? 'Connect YouTube Music first' : ''}
                  >
                    {transferringId === playlist.id ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Transferring...</span>
                      </>
                    ) : (
                      <>
                        <Youtube className="w-4 h-4" />
                        <span>Transfer to YouTube</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;