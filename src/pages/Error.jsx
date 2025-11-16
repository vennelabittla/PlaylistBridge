import { useNavigate, useSearchParams } from 'react-router-dom';
import { AlertCircle, Home, RefreshCw } from 'lucide-react';

const Error = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const errorType = searchParams.get('error');

  const errorMessages = {
    no_code: 'Authorization code was not received from Spotify.',
    auth_failed: 'Failed to authenticate with Spotify. Please try again.',
    token_expired: 'Your session has expired. Please login again.',
    not_authenticated: 'You need to login first.',
  };

  const errorMessage = errorMessages[errorType] || 'Something went wrong. Please try again.';

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 text-white flex items-center justify-center px-6">
      <div className="max-w-md w-full">
        {/* Error Icon */}
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 bg-red-500/20 rounded-full flex items-center justify-center">
            <AlertCircle className="w-10 h-10 text-red-500" />
          </div>
        </div>

        {/* Error Message */}
        <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10 text-center">
          <h1 className="text-3xl font-bold mb-4">Oops! Something went wrong</h1>
          <p className="text-gray-300 mb-8">{errorMessage}</p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => navigate('/')}
              className="flex-1 flex items-center justify-center space-x-2 bg-spotify hover:bg-green-500 text-white py-3 rounded-lg transition-all"
            >
              <Home className="w-5 h-5" />
              <span>Go Home</span>
            </button>
            <button
              onClick={() => window.location.reload()}
              className="flex-1 flex items-center justify-center space-x-2 bg-white/10 hover:bg-white/20 text-white py-3 rounded-lg transition-all"
            >
              <RefreshCw className="w-5 h-5" />
              <span>Try Again</span>
            </button>
          </div>
        </div>

        {/* Help Text */}
        <p className="text-center text-gray-400 text-sm mt-6">
          If the problem persists, please check your internet connection or try again later.
        </p>
      </div>
    </div>
  );
};

export default Error;