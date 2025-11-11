"use client"

export default function IntraLoader() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black">
      <div className="relative w-64 h-64">
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <defs>
            <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFD700" />
              <stop offset="50%" stopColor="#FFA500" />
              <stop offset="100%" stopColor="#B8860B" />
            </linearGradient>
            
            <linearGradient id="goldShine" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#B8860B" stopOpacity="0.3" />
              <stop offset="50%" stopColor="#FFD700" stopOpacity="1" />
              <stop offset="100%" stopColor="#B8860B" stopOpacity="0.3" />
            </linearGradient>

            <radialGradient id="goldGlow" cx="50%" cy="50%">
              <stop offset="0%" stopColor="#FFD700" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#FFA500" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#B8860B" stopOpacity="0" />
            </radialGradient>

            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>

            <filter id="softGlow">
              <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>

            <style>{`
              @keyframes rotateLayer1 {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
              }
              
              @keyframes rotateLayer2 {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(-360deg); }
              }
              
              @keyframes rotateLayer3 {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
              }

              @keyframes pulseCore {
                0%, 100% { transform: scale(1); opacity: 1; }
                50% { transform: scale(1.15); opacity: 0.8; }
              }

              @keyframes orbitalPulse {
                0%, 100% { opacity: 0.6; transform: scale(1); }
                50% { opacity: 1; transform: scale(1.1); }
              }

              @keyframes shineMove {
                0% { transform: translateX(-200px); opacity: 0; }
                50% { opacity: 1; }
                100% { transform: translateX(200px); opacity: 0; }
              }

              @keyframes strataPulse {
                0%, 100% { stroke-dashoffset: 0; opacity: 0.8; }
                50% { stroke-dashoffset: -50; opacity: 1; }
              }

              @keyframes fadeInOut {
                0%, 100% { opacity: 0.4; }
                50% { opacity: 1; }
              }

              @keyframes expandRing {
                0% { transform: scale(0.8); opacity: 0; }
                50% { opacity: 0.6; }
                100% { transform: scale(1.5); opacity: 0; }
              }

              .layer1 { animation: rotateLayer1 4s linear infinite; transform-origin: center; }
              .layer2 { animation: rotateLayer2 3s linear infinite; transform-origin: center; }
              .layer3 { animation: rotateLayer3 5s linear infinite; transform-origin: center; }
              .core { animation: pulseCore 2s ease-in-out infinite; transform-origin: center; }
              .orbital { animation: orbitalPulse 2s ease-in-out infinite; }
              .shine { animation: shineMove 3s ease-in-out infinite; }
              .strata { animation: strataPulse 3s ease-in-out infinite; }
              .letter { animation: fadeInOut 2s ease-in-out infinite; }
              .ring { animation: expandRing 3s ease-out infinite; }
            `}</style>
          </defs>

          {/* Expanding rings */}
          <circle className="ring" cx="100" cy="100" r="60" fill="none" stroke="url(#goldGradient)" strokeWidth="1" opacity="0.3" style={{animationDelay: '0s'}} />
          <circle className="ring" cx="100" cy="100" r="60" fill="none" stroke="url(#goldGradient)" strokeWidth="1" opacity="0.3" style={{animationDelay: '1s'}} />
          <circle className="ring" cx="100" cy="100" r="60" fill="none" stroke="url(#goldGradient)" strokeWidth="1" opacity="0.3" style={{animationDelay: '2s'}} />

          {/* Ambient glow */}
          <circle cx="100" cy="100" r="80" fill="url(#goldGlow)" opacity="0.3" />

          {/* Outer rotating layer - geometric strata */}
          <g className="layer1">
            <path className="strata" d="M 100 30 L 140 60 L 140 90 L 100 120" 
                  fill="none" stroke="url(#goldGradient)" strokeWidth="2" 
                  strokeDasharray="10,5" filter="url(#softGlow)" />
            <path className="strata" d="M 100 30 L 60 60 L 60 90 L 100 120" 
                  fill="none" stroke="url(#goldGradient)" strokeWidth="2" 
                  strokeDasharray="10,5" filter="url(#softGlow)" style={{animationDelay: '0.5s'}} />
            <path className="strata" d="M 100 120 L 140 150 L 100 170" 
                  fill="none" stroke="url(#goldGradient)" strokeWidth="2" 
                  strokeDasharray="10,5" filter="url(#softGlow)" style={{animationDelay: '1s'}} />
            <path className="strata" d="M 100 120 L 60 150 L 100 170" 
                  fill="none" stroke="url(#goldGradient)" strokeWidth="2" 
                  strokeDasharray="10,5" filter="url(#softGlow)" style={{animationDelay: '1.5s'}} />
          </g>

          {/* Middle rotating layer - hexagonal structure */}
          <g className="layer2">
            <path d="M 100 45 L 130 65 L 130 95 L 100 115 L 70 95 L 70 65 Z" 
                  fill="none" stroke="url(#goldGradient)" strokeWidth="2.5" 
                  opacity="0.8" filter="url(#softGlow)" />
            <circle className="orbital" cx="100" cy="45" r="4" fill="url(#goldGradient)" filter="url(#glow)" />
            <circle className="orbital" cx="130" cy="65" r="4" fill="url(#goldGradient)" filter="url(#glow)" style={{animationDelay: '0.3s'}} />
            <circle className="orbital" cx="130" cy="95" r="4" fill="url(#goldGradient)" filter="url(#glow)" style={{animationDelay: '0.6s'}} />
            <circle className="orbital" cx="100" cy="115" r="4" fill="url(#goldGradient)" filter="url(#glow)" style={{animationDelay: '0.9s'}} />
            <circle className="orbital" cx="70" cy="95" r="4" fill="url(#goldGradient)" filter="url(#glow)" style={{animationDelay: '1.2s'}} />
            <circle className="orbital" cx="70" cy="65" r="4" fill="url(#goldGradient)" filter="url(#glow)" style={{animationDelay: '1.5s'}} />
          </g>

          {/* Inner rotating layer - triangular core */}
          <g className="layer3">
            <path d="M 100 60 L 120 100 L 80 100 Z" 
                  fill="none" stroke="url(#goldGradient)" strokeWidth="3" 
                  opacity="0.9" filter="url(#glow)" />
            <line x1="100" y1="60" x2="100" y2="100" stroke="url(#goldGradient)" strokeWidth="2" opacity="0.7" />
            <line x1="80" y1="100" x2="120" y2="100" stroke="url(#goldGradient)" strokeWidth="2" opacity="0.7" />
          </g>

          {/* Central pulsing core with "I" monogram */}
          <g className="core">
            <circle cx="100" cy="100" r="20" fill="url(#goldGradient)" opacity="0.3" filter="url(#glow)" />
            <circle cx="100" cy="100" r="15" fill="none" stroke="url(#goldGradient)" strokeWidth="2" filter="url(#glow)" />
            
            {/* Stylized "I" for Intrastrata */}
            <rect x="96" y="90" width="8" height="20" fill="url(#goldGradient)" filter="url(#glow)" />
            <rect x="93" y="88" width="14" height="3" fill="url(#goldGradient)" />
            <rect x="93" y="109" width="14" height="3" fill="url(#goldGradient)" />
          </g>

          {/* Moving shine effect */}
          <rect className="shine" x="0" y="0" width="30" height="200" fill="url(#goldShine)" opacity="0.5" />
        </svg>

        {/* Company name with animated letters */}
        <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 w-full text-center">
          <div className="flex justify-center items-center space-x-1 mb-2">
            {['I','N','T','R','A','S','T','R','A','T','A'].map((letter, i) => (
              <span 
                key={i}
                className="letter text-2xl font-bold tracking-wider"
                style={{
                  background: 'linear-gradient(135deg, #FFD700, #FFA500, #B8860B)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  animationDelay: `${i * 0.1}s`,
                  fontFamily: 'serif'
                }}
              >
                {letter}
              </span>
            ))}
          </div>
          <div className="text-xs tracking-[0.3em] opacity-70" style={{color: '#FFD700'}}>
            ASSURANCE CORPORATION
          </div>
          
          {/* Loading dots */}
          <div className="flex justify-center items-center space-x-2 mt-4">
            {[0, 1, 2].map((i) => (
              <div 
                key={i}
                className="w-2 h-2 rounded-full"
                style={{
                  background: 'linear-gradient(135deg, #FFD700, #B8860B)',
                  animation: 'fadeInOut 1.5s ease-in-out infinite',
                  animationDelay: `${i * 0.3}s`
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}