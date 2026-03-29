'use client';

const BlockingLoader = ({ text = 'Processing...' }) => {
  return (
    <div
      style={{ zIndex: 3000, backgroundColor: 'rgba(0, 0, 0, 0.6)' }}
      className="fixed inset-0 flex flex-col justify-center items-center gap-4"
    >
      <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl flex flex-col items-center shadow-2xl">
        {/* Animated Document Icon */}
        <div className="relative w-24 h-24 mb-1">
          {/* Document Base */}
          <div className="absolute inset-0 flex items-center justify-center">
            <svg
              className="w-20 h-20 text-blue-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
          </div>

          {/* Animated Pen/Signature */}
          <div className="absolute inset-0 flex items-center justify-center">
            <svg
              className="w-12 h-12 text-blue-300 animate-signature"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
              />
            </svg>
          </div>

          {/* Spinning Circle */}
          <svg className="absolute inset-0 w-24 h-24 animate-spin-slow" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="rgba(96, 165, 250, 0.3)"
              strokeWidth="2"
              strokeDasharray="70 200"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Loading Text */}
        {text && (
          <div className="text-center">
            <p className="text-white text-lg font-medium tracking-wide mb-4">{text}</p>
            <div className="flex justify-center items-center gap-1">
              <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce-delay-0"></span>
              <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce-delay-1"></span>
              <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce-delay-2"></span>
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes signature {
          0%,
          100% {
            transform: translate(0, 0) rotate(0deg);
            opacity: 0.4;
          }
          25% {
            transform: translate(-8px, 8px) rotate(-15deg);
            opacity: 1;
          }
          50% {
            transform: translate(0, 12px) rotate(0deg);
            opacity: 0.7;
          }
          75% {
            transform: translate(8px, 8px) rotate(15deg);
            opacity: 1;
          }
        }

        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes bounce-dot {
          0%,
          80%,
          100% {
            transform: translateY(0);
          }
          40% {
            transform: translateY(-8px);
          }
        }

        .animate-signature {
          animation: signature 2.5s ease-in-out infinite;
        }

        .animate-spin-slow {
          animation: spin-slow 3s linear infinite;
        }

        .animate-bounce-delay-0 {
          animation: bounce-dot 1.4s ease-in-out infinite;
        }

        .animate-bounce-delay-1 {
          animation: bounce-dot 1.4s ease-in-out 0.2s infinite;
        }

        .animate-bounce-delay-2 {
          animation: bounce-dot 1.4s ease-in-out 0.4s infinite;
        }
      `}</style>
    </div>
  );
};

export default BlockingLoader;
