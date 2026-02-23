import Link from 'next/link';

/**
 * 404 Not Found Page
 * 
 * Beautiful error page with gradient background
 * Features: animated illustration, helpful message, link back to home
 */
export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-gray-950 via-indigo-950 to-purple-950">
      {/* Animated gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-600/30 rounded-full blur-3xl animate-pulse" />

      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/30 rounded-full blur-3xl animate-pulse" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-lg">
        {/* Animated 404 */}
        <div className="mb-8 scale-100">
          <div className="w-32 h-32 mx-auto bg-gradient-to-br from-violet-600 via-indigo-500 to-blue-600 rounded-3xl flex items-center justify-center shadow-2xl">
            <span className="text-6xl font-bold text-white">404</span>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-4xl font-bold gradient-text mb-4 opacity-100">
          Page Not Found
        </h1>

        {/* Message */}
        <p className="text-gray-300 mb-8 opacity-100">
          Oops! The page you&apos;re looking for seems to have wandered off into the digital void.
        </p>

        {/* Illustration */}
        <div className="mb-8 opacity-100 scale-100">
          <svg
            className="w-24 h-24 mx-auto text-violet-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>

        {/* Back to home button */}
        <div className="opacity-100">
          <Link href="/">
            <div className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-violet-600 via-indigo-500 to-blue-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 active:scale-95">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              Back to Home
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
