"use client"

export default function TsunamiAnimation() {
  return (
    <svg viewBox="0 0 800 400" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="skyDark" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#4a5a6a" />
          <stop offset="100%" stopColor="#6a7a8a" />
        </linearGradient>
        <linearGradient id="tsunamiWater" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#3a5a6a" />
          <stop offset="50%" stopColor="#2a4a5a" />
          <stop offset="100%" stopColor="#1a3a4a" />
        </linearGradient>
        <linearGradient id="murkySurge" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#4a6070" />
          <stop offset="100%" stopColor="#2a4050" />
        </linearGradient>
        <radialGradient id="foamDebris">
          <stop offset="0%" stopColor="#d0d8e0" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#a0b0c0" stopOpacity="0" />
        </radialGradient>
        <filter id="waterBlur">
          <feGaussianBlur stdDeviation="1" />
        </filter>
        <style>{`
          @keyframes floodSurge {
            0% { transform: translateX(-600px); }
            100% { transform: translateX(1000px); }
          }
          @keyframes waterRise {
            0% { transform: translateY(100px); opacity: 0.7; }
            100% { transform: translateY(-150px); opacity: 1; }
          }
          @keyframes debrisSweep {
            0% { transform: translate(0, 0) rotate(0deg); opacity: 0; }
            10% { opacity: 1; }
            100% { transform: translate(800px, -80px) rotate(720deg); opacity: 0; }
          }
          @keyframes buildingImpact {
            0%, 100% { transform: translateX(0) rotate(0deg); }
            25% { transform: translateX(-2px) rotate(-0.5deg); }
            75% { transform: translateX(2px) rotate(0.5deg); }
          }
          @keyframes foamChurn {
            0% { transform: translate(0, 0) scale(1); opacity: 0.6; }
            100% { transform: translate(300px, -40px) scale(2.5); opacity: 0; }
          }
          @keyframes carSweep {
            0% { transform: translate(0, 0) rotate(0deg); }
            100% { transform: translate(700px, -60px) rotate(540deg); }
          }
          
          .tsunami-wall { animation: floodSurge 15s linear infinite; }
          .water-level { animation: waterRise 20s ease-out infinite; }
          .debris { animation: debrisSweep 8s ease-out infinite; }
          .building { animation: buildingImpact 0.4s ease-in-out infinite; }
          .foam { animation: foamChurn 6s ease-out infinite; }
          .vehicle { animation: carSweep 10s ease-out infinite; }
        `}</style>
      </defs>

      {/* Stormy sky */}
      <rect width="800" height="400" fill="url(#skyDark)" />

      {/* City skyline in background */}
      <g opacity="0.6">
        <rect x="50" y="120" width="60" height="180" fill="#3a3a3a" />
        <rect x="130" y="100" width="50" height="200" fill="#4a4a4a" />
        <rect x="200" y="130" width="55" height="170" fill="#3a3a3a" />
        <rect x="280" y="110" width="45" height="190" fill="#4a4a4a" />
        <rect x="350" y="140" width="50" height="160" fill="#3a3a3a" />
        <rect x="420" y="105" width="60" height="195" fill="#4a4a4a" />
        <rect x="500" y="125" width="55" height="175" fill="#3a3a3a" />
        <rect x="580" y="115" width="50" height="185" fill="#4a4a4a" />
        <rect x="650" y="135" width="45" height="165" fill="#3a3a3a" />
        
        {/* Windows */}
        {[...Array(100)].map((_, i) => {
          const bldg = Math.floor(i / 12);
          const positions = [50, 130, 200, 280, 350, 420, 500, 580, 650];
          const x = positions[bldg % 9] + 5 + (i % 4) * 12;
          const y = 130 + Math.floor((i % 12) / 4) * 20;
          return <rect key={`win${i}`} x={x} y={y} width="8" height="10" fill="#6a6a4a" opacity="0.5" />;
        })}
      </g>

      {/* Coastal buildings - closer */}
      <g className="building">
        <rect x="100" y="220" width="50" height="80" fill="#5a5a5a" />
        <rect x="105" y="230" width="12" height="15" fill="#3a3a3a" />
        <rect x="125" y="230" width="12" height="15" fill="#3a3a3a" />
        <rect x="105" y="255" width="12" height="15" fill="#3a3a3a" />
        <rect x="125" y="255" width="12" height="15" fill="#3a3a3a" />
        <rect x="105" y="280" width="12" height="15" fill="#3a3a3a" />
      </g>

      <g className="building" style={{animationDelay: '0.1s'}}>
        <rect x="200" y="230" width="45" height="70" fill="#6a6a6a" />
        <rect x="205" y="240" width="10" height="12" fill="#3a3a3a" />
        <rect x="220" y="240" width="10" height="12" fill="#3a3a3a" />
        <rect x="205" y="260" width="10" height="12" fill="#3a3a3a" />
        <rect x="220" y="260" width="10" height="12" fill="#3a3a3a" />
      </g>

      <g className="building" style={{animationDelay: '0.2s'}}>
        <rect x="300" y="235" width="55" height="65" fill="#5a5a5a" />
        <rect x="305" y="245" width="12" height="14" fill="#3a3a3a" />
        <rect x="325" y="245" width="12" height="14" fill="#3a3a3a" />
        <rect x="305" y="268" width="12" height="14" fill="#3a3a3a" />
        <rect x="325" y="268" width="12" height="14" fill="#3a3a3a" />
      </g>

      {/* Massive tsunami wall approaching */}
      <g className="tsunami-wall">
        <path 
          d="M -600 250 L -500 180 L -400 150 Q -200 140 0 155 L 0 400 L -600 400 Z"
          fill="url(#tsunamiWater)"
          opacity="0.9"
        />
        <path 
          d="M -550 260 L -450 200 L -350 170 Q -200 160 0 175 L 0 400 L -550 400 Z"
          fill="#2a4a5a"
          opacity="0.7"
        />
        
        {/* Churning foam at front */}
        <ellipse cx="-200" cy="150" rx="60" ry="20" fill="#c0c8d0" opacity="0.8" filter="url(#waterBlur)" />
        <ellipse cx="-280" cy="165" rx="50" ry="18" fill="#d0d8e0" opacity="0.7" filter="url(#waterBlur)" />
        <ellipse cx="-350" cy="180" rx="55" ry="22" fill="#c0c8d0" opacity="0.8" filter="url(#waterBlur)" />
      </g>

      {/* Rising water level flooding the city */}
      <rect className="water-level" y="280" width="800" height="120" fill="url(#murkySurge)" opacity="0.85" />

      {/* Turbulent foam and debris */}
      {[...Array(15)].map((_, i) => {
        const delay = i * 0.4;
        return (
          <ellipse
            key={`foam${i}`}
            className="foam"
            cx={100 + i * 50}
            cy="270"
            rx={20 + Math.random() * 15}
            ry={12 + Math.random() * 8}
            fill="url(#foamDebris)"
            filter="url(#waterBlur)"
            style={{animationDelay: `${delay}s`}}
          />
        );
      })}

      {/* Debris - cars, trees, objects */}
      <g className="vehicle" style={{animationDelay: '0s'}}>
        <rect x="150" y="265" width="30" height="15" fill="#8a4a3a" rx="2" />
        <rect x="155" y="260" width="20" height="8" fill="#6a3a2a" />
        <circle cx="160" cy="280" r="4" fill="#2a2a2a" />
        <circle cx="175" cy="280" r="4" fill="#2a2a2a" />
      </g>

      <g className="vehicle" style={{animationDelay: '2s'}}>
        <rect x="80" y="275" width="28" height="14" fill="#5a6a7a" rx="2" />
        <rect x="85" y="270" width="18" height="8" fill="#4a5a6a" />
        <circle cx="90" cy="289" r="4" fill="#2a2a2a" />
        <circle cx="103" cy="289" r="4" fill="#2a2a2a" />
      </g>

      {/* Wood debris, signs, trees */}
      {[
        { x: 120, y: 260, delay: 1 },
        { x: 220, y: 268, delay: 2.5 },
        { x: 180, y: 272, delay: 1.8 },
        { x: 280, y: 265, delay: 3.2 },
        { x: 90, y: 270, delay: 0.7 }
      ].map((d, i) => (
        <rect
          key={`debris${i}`}
          className="debris"
          x={d.x}
          y={d.y}
          width={15 + Math.random() * 10}
          height={8 + Math.random() * 6}
          fill="#6a5a4a"
          opacity="0.9"
          style={{animationDelay: `${d.delay}s`}}
        />
      ))}

      {/* Tree being swept */}
      <g className="debris" style={{animationDelay: '1.5s'}}>
        <rect x="250" y="265" width="5" height="25" fill="#4a3a2a" />
        <ellipse cx="252.5" cy="262" rx="8" ry="10" fill="#5a6a4a" opacity="0.8" />
      </g>

      {/* People/figures (small silhouettes) */}
      <g opacity="0.7">
        <ellipse cx="130" cy="218" rx="3" ry="4" fill="#2a2a2a" />
        <rect x="128" y="222" width="4" height="8" fill="#2a2a2a" />
        
        <ellipse cx="210" cy="228" rx="3" ry="4" fill="#2a2a2a" />
        <rect x="208" y="232" width="4" height="8" fill="#2a2a2a" />
      </g>

      {/* Spray and mist */}
      {[...Array(30)].map((_, i) => {
        const x = -300 + Math.random() * 400;
        const y = 140 + Math.random() * 60;
        const delay = Math.random() * 6;
        return (
          <circle
            key={`spray${i}`}
            className="foam"
            cx={x}
            cy={y}
            r={Math.random() * 2 + 0.5}
            fill="#b0b8c0"
            opacity="0.6"
            style={{animationDelay: `${delay}s`}}
          />
        );
      })}
    </svg>
  )
}