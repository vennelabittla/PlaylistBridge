import { useNavigate, useSearchParams } from 'react-router-dom';
import { CheckCircle, Music, ArrowRight, ExternalLink, AlertTriangle } from 'lucide-react';

const Success = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const playlistName = searchParams.get('playlist') || 'Your Playlist';
  const youtubeUrl = searchParams.get('youtubeUrl');
  
  // Parse transfer stats if available
  let stats = null;
  try {
    const statsParam = searchParams.get('stats');
    if (statsParam) {
      stats = JSON.parse(statsParam);
    }
  } catch (e) {
    console.error('Failed to parse stats:', e);
  }

  const handleOpenYouTube = () => {
    if (youtubeUrl) {
      window.open(youtubeUrl, '_blank');
    } else {
      window.open('https://music.youtube.com/library/playlists', '_blank');
    }
  };

  const handleTransferAnother = () => {
    navigate('/dashboard');
  };

  const successRate = stats ? Math.round((stats.successful / stats.total) * 100) : 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 flex items-center justify-center p-6">
      <div className="max-w-2xl w-full bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 p-8 shadow-2xl">
        {/* Success Icon */}
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center">
            <CheckCircle className="w-12 h-12 text-green-400" />
          </div>
        </div>

        {/* Title */}
        <h1 className="text-3xl md:text-4xl font-bold text-center mb-3 text-white">
          Transfer Complete! 🎉
        </h1>

        {/* Playlist Name */}
        <p className="text-center text-xl mb-8">
          <span className="text-green-400 font-semibold">"{playlistName}"</span>
          <br />
          <span className="text-gray-300">has been successfully transferred to YouTube Music!</span>
        </p>

        {/* Stats Display */}
        {stats && (
          <div className="grid grid-cols-2 gap-4 mb-8">
            {/* Status */}
            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <div className="flex items-center justify-center mb-2">
                <Music className="w-8 h-8 text-green-400" />
              </div>
              <p className="text-sm text-gray-400 text-center">Status</p>
              <p className="text-xl font-bold text-center text-white">Completed</p>
            </div>

            {/* Success Rate */}
            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <div className="flex items-center justify-center mb-2">
                <CheckCircle className="w-8 h-8 text-green-400" />
              </div>
              <p className="text-sm text-gray-400 text-center">Success Rate</p>
              <p className="text-xl font-bold text-center text-white">{successRate}%</p>
            </div>

            {/* Total Songs */}
            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <p className="text-sm text-gray-400 text-center">Total Songs</p>
              <p className="text-2xl font-bold text-center text-white">{stats.total}</p>
            </div>

            {/* Successful */}
            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <p className="text-sm text-gray-400 text-center">Transferred</p>
              <p className="text-2xl font-bold text-center text-green-400">{stats.successful}</p>
            </div>
          </div>
        )}

        {/* Failed Songs Warning */}
        {stats && stats.failed > 0 && (
          <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4 mb-6">
            <div className="flex items-start space-x-3">
              <AlertTriangle className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-yellow-300 font-semibold mb-1">
                  {stats.failed} song{stats.failed > 1 ? 's' : ''} could not be transferred
                </p>
                <p className="text-sm text-gray-300">
                  Some songs might not be available on YouTube Music or couldn't be matched.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="space-y-3">
          <button
            onClick={handleTransferAnother}
            className="w-full flex items-center justify-center space-x-2 bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg transition-all font-semibold"
          >
            <span>Transfer Another Playlist</span>
            <ArrowRight className="w-5 h-5" />
          </button>

          <button
            onClick={handleOpenYouTube}
            className="w-full flex items-center justify-center space-x-2 bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg transition-all font-semibold"
          >
            <span>Open YouTube Music</span>
            <ExternalLink className="w-5 h-5" />
          </button>
        </div>

        {/* Info Text */}
        <p className="text-center text-sm text-gray-400 mt-6">
          Your playlist has been created as <strong>private</strong>. You can change this in YouTube Music settings.
        </p>
      </div>
    </div>
  );
};

export default Success;