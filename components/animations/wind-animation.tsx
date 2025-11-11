"use client"

export default function WindAnimation() {
  return (
    <svg viewBox="0 0 800 400" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="skyGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#4a5568" />
          <stop offset="50%" stopColor="#718096" />
          <stop offset="100%" stopColor="#a0aec0" />
        </linearGradient>
        <linearGradient id="groundGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#8b7d6b" />
          <stop offset="100%" stopColor="#5d5346" />
        </linearGradient>
        <filter id="motionBlur">
          <feGaussianBlur in="SourceGraphic" stdDeviation="8,0" />
        </filter>
        <filter id="softBlur">
          <feGaussianBlur in="SourceGraphic" stdDeviation="1.5" />
        </filter>
        <clipPath id="dustClip">
          <rect x="0" y="0" width="800" height="400" />
        </clipPath>
        <style>{`
          @keyframes windFlow {
            0% { transform: translateX(-150px); opacity: 0; }
            10% { opacity: 0.15; }
            90% { opacity: 0.15; }
            100% { transform: translateX(950px); opacity: 0; }
          }
          @keyframes dustDrift {
            0% { transform: translateX(0) translateY(0) rotate(0deg); opacity: 0; }
            5% { opacity: 0.6; }
            95% { opacity: 0.4; }
            100% { transform: translateX(600px) translateY(-30px) rotate(180deg); opacity: 0; }
          }
          @keyframes particleFloat {
            0% { transform: translate(0, 0); opacity: 0; }
            10% { opacity: 0.8; }
            90% { opacity: 0.6; }
            100% { transform: translate(800px, -50px); opacity: 0; }
          }
          @keyframes grassSway {
            0%, 100% { transform: skewX(0deg); }
            33% { transform: skewX(25deg); }
            66% { transform: skewX(-5deg); }
          }
          @keyframes treeBend {
            0%, 100% { transform: rotate(0deg); }
            30% { transform: rotate(12deg); }
            60% { transform: rotate(-3deg); }
          }
          @keyframes leafScatter {
            0% { transform: translate(0, 0) rotate(0deg) scale(1); opacity: 0; }
            5% { opacity: 1; }
            95% { opacity: 0.7; }
            100% { transform: translate(700px, -100px) rotate(1440deg) scale(0.3); opacity: 0; }
          }
          
          .wind-stream { animation: windFlow 3s linear infinite; }
          .dust-particle { animation: dustDrift 4s ease-out infinite; }
          .air-particle { animation: particleFloat 3.5s linear infinite; }
          .grass { animation: grassSway 0.9s ease-in-out infinite; }
          .tree { animation: treeBend 1.8s ease-in-out infinite; }
          .leaf { animation: leafScatter 3s ease-out infinite; }
        `}</style>
      </defs>

      {/* Realistic sky */}
      <rect x="0" y="0" width="800" height="280" fill="url(#skyGradient)" />
      
      {/* Atmospheric haze layers */}
      <rect x="0" y="200" width="800" height="80" fill="#9ca3af" opacity="0.15" />
      <rect x="0" y="240" width="800" height="40" fill="#6b7280" opacity="0.1" />

      {/* Realistic ground */}
      <rect x="0" y="280" width="800" height="120" fill="url(#groundGradient)" />
      
      {/* Ground texture lines */}
      <g opacity="0.2">
        <line x1="0" y1="290" x2="800" y2="290" stroke="#4a4034" strokeWidth="0.5" />
        <line x1="0" y1="310" x2="800" y2="310" stroke="#4a4034" strokeWidth="0.5" />
        <line x1="0" y1="340" x2="800" y2="340" stroke="#4a4034" strokeWidth="0.5" />
      </g>

      {/* Distant trees (background) */}
      <g opacity="0.3">
        <rect x="50" y="240" width="3" height="40" fill="#3d3d3d" />
        <rect x="150" y="235" width="3" height="45" fill="#3d3d3d" />
        <rect x="250" y="238" width="3" height="42" fill="#3d3d3d" />
        <rect x="650" y="242" width="3" height="38" fill="#3d3d3d" />
        <rect x="720" y="237" width="3" height="43" fill="#3d3d3d" />
      </g>

      {/* Main trees with realistic bending */}
      <g className="tree" style={{ transformOrigin: "180px 280px" }}>
        <rect x="177" y="220" width="6" height="60" fill="#3e2723" />
        <ellipse cx="180" cy="218" rx="18" ry="22" fill="#4a5a3a" opacity="0.8" />
        <ellipse cx="180" cy="210" rx="14" ry="18" fill="#556b46" opacity="0.7" />
      </g>

      <g className="tree" style={{ transformOrigin: "420px 280px", animationDelay: '0.4s' }}>
        <rect x="417" y="210" width="6" height="70" fill="#3e2723" />
        <ellipse cx="420" cy="205" rx="20" ry="25" fill="#4a5a3a" opacity="0.8" />
        <ellipse cx="420" cy="196" rx="16" ry="20" fill="#556b46" opacity="0.7" />
      </g>

      <g className="tree" style={{ transformOrigin: "620px 280px", animationDelay: '0.8s' }}>
        <rect x="617" y="215" width="6" height="65" fill="#3e2723" />
        <ellipse cx="620" cy="212" rx="19" ry="24" fill="#4a5a3a" opacity="0.8" />
        <ellipse cx="620" cy="203" rx="15" ry="19" fill="#556b46" opacity="0.7" />
      </g>

      {/* Grass clumps swaying */}
      <g>
        <line className="grass" x1="100" y1="280" x2="100" y2="295" stroke="#6b7d4a" strokeWidth="1.5" style={{transformOrigin: '100px 280px'}} />
        <line className="grass" x1="105" y1="280" x2="105" y2="292" stroke="#7a8c5a" strokeWidth="1.5" style={{transformOrigin: '105px 280px', animationDelay: '0.1s'}} />
        <line className="grass" x1="110" y1="280" x2="110" y2="297" stroke="#6b7d4a" strokeWidth="1.5" style={{transformOrigin: '110px 280px', animationDelay: '0.2s'}} />
        
        <line className="grass" x1="300" y1="280" x2="300" y2="293" stroke="#7a8c5a" strokeWidth="1.5" style={{transformOrigin: '300px 280px', animationDelay: '0.3s'}} />
        <line className="grass" x1="305" y1="280" x2="305" y2="296" stroke="#6b7d4a" strokeWidth="1.5" style={{transformOrigin: '305px 280px', animationDelay: '0.4s'}} />
        <line className="grass" x1="310" y1="280" x2="310" y2="291" stroke="#7a8c5a" strokeWidth="1.5" style={{transformOrigin: '310px 280px', animationDelay: '0.5s'}} />
        
        <line className="grass" x1="500" y1="280" x2="500" y2="294" stroke="#6b7d4a" strokeWidth="1.5" style={{transformOrigin: '500px 280px', animationDelay: '0.6s'}} />
        <line className="grass" x1="505" y1="280" x2="505" y2="298" stroke="#7a8c5a" strokeWidth="1.5" style={{transformOrigin: '505px 280px', animationDelay: '0.7s'}} />
        
        <line className="grass" x1="700" y1="280" x2="700" y2="292" stroke="#7a8c5a" strokeWidth="1.5" style={{transformOrigin: '700px 280px', animationDelay: '0.8s'}} />
        <line className="grass" x1="705" y1="280" x2="705" y2="295" stroke="#6b7d4a" strokeWidth="1.5" style={{transformOrigin: '705px 280px', animationDelay: '0.9s'}} />
      </g>

      {/* Flying leaves */}
      <ellipse className="leaf" cx="150" cy="200" rx="4" ry="2" fill="#6b8e4a" style={{animationDelay: '0s'}} />
      <ellipse className="leaf" cx="320" cy="180" rx="3.5" ry="2" fill="#7a9d5a" style={{animationDelay: '0.8s'}} />
      <ellipse className="leaf" cx="480" cy="220" rx="4" ry="2" fill="#6b8e4a" style={{animationDelay: '1.6s'}} />
      <ellipse className="leaf" cx="580" cy="190" rx="3.5" ry="2" fill="#7a9d5a" style={{animationDelay: '2.4s'}} />

      {/* Dust particles from ground */}
      <g clipPath="url(#dustClip)">
        <ellipse className="dust-particle" cx="80" cy="278" rx="12" ry="4" fill="#a89b8d" opacity="0.4" style={{animationDelay: '0s'}} />
        <ellipse className="dust-particle" cx="220" cy="279" rx="15" ry="5" fill="#b5a89a" opacity="0.35" style={{animationDelay: '1s'}} />
        <ellipse className="dust-particle" cx="380" cy="277" rx="13" ry="4" fill="#a89b8d" opacity="0.4" style={{animationDelay: '2s'}} />
        <ellipse className="dust-particle" cx="550" cy="278" rx="14" ry="5" fill="#b5a89a" opacity="0.35" style={{animationDelay: '3s'}} />
        <ellipse className="dust-particle" cx="680" cy="279" rx="12" ry="4" fill="#a89b8d" opacity="0.4" style={{animationDelay: '0.5s'}} />
      </g>

      {/* Air particles (dust in atmosphere) */}
      <circle className="air-particle" cx="120" cy="150" r="1.5" fill="#d1d5db" opacity="0.6" style={{animationDelay: '0s'}} />
      <circle className="air-particle" cx="280" cy="180" r="1" fill="#e5e7eb" opacity="0.5" style={{animationDelay: '0.6s'}} />
      <circle className="air-particle" cx="420" cy="140" r="1.5" fill="#d1d5db" opacity="0.6" style={{animationDelay: '1.2s'}} />
      <circle className="air-particle" cx="560" cy="170" r="1" fill="#e5e7eb" opacity="0.5" style={{animationDelay: '1.8s'}} />
      <circle className="air-particle" cx="680" cy="160" r="1.5" fill="#d1d5db" opacity="0.6" style={{animationDelay: '2.4s'}} />
      <circle className="air-particle" cx="200" cy="200" r="1" fill="#e5e7eb" opacity="0.5" style={{animationDelay: '3s'}} />

      {/* Subtle wind flow lines (motion blur effect) */}
      <g filter="url(#motionBlur)">
        <line className="wind-stream" x1="0" y1="120" x2="120" y2="120" stroke="#f0f4f8" strokeWidth="0.5" opacity="0.3" style={{animationDelay: '0s'}} />
        <line className="wind-stream" x1="0" y1="160" x2="100" y2="160" stroke="#f0f4f8" strokeWidth="0.5" opacity="0.25" style={{animationDelay: '0.5s'}} />
        <line className="wind-stream" x1="0" y1="200" x2="110" y2="200" stroke="#f0f4f8" strokeWidth="0.5" opacity="0.3" style={{animationDelay: '1s'}} />
        <line className="wind-stream" x1="0" y1="240" x2="90" y2="240" stroke="#f0f4f8" strokeWidth="0.5" opacity="0.25" style={{animationDelay: '1.5s'}} />
      </g>

      {/* Small debris */}
      <rect className="air-particle" x="180" y="190" width="3" height="2" fill="#8b7d6b" opacity="0.7" style={{animationDelay: '0.4s'}} />
      <rect className="air-particle" x="350" y="170" width="2.5" height="1.5" fill="#9d8e7c" opacity="0.6" style={{animationDelay: '1.2s'}} />
      <rect className="air-particle" x="520" y="210" width="3" height="2" fill="#8b7d6b" opacity="0.7" style={{animationDelay: '2s'}} />
    </svg>
  )
}