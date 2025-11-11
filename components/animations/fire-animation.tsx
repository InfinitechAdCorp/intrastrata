"use client"

export default function FireAnimation() {
  return (
    <div className="w-full h-full overflow-hidden">
      <svg viewBox="0 0 1200 300" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <style>{`
            @keyframes flameRise {
              0% { transform: translateY(0) scale(1, 1); opacity: 0.9; }
              50% { transform: translateY(-25px) scale(1.1, 1.15); opacity: 0.7; }
              100% { transform: translateY(-50px) scale(0.8, 1.3); opacity: 0; }
            }
            @keyframes flameSway {
              0%, 100% { transform: translateX(0) skewX(0deg); }
              25% { transform: translateX(-5px) skewX(-3deg); }
              75% { transform: translateX(5px) skewX(3deg); }
            }
            @keyframes flicker {
              0%, 100% { opacity: 0.8; }
              50% { opacity: 1; }
            }
            @keyframes smoke {
              0% { transform: translateY(0) scale(0.5); opacity: 0.5; }
              100% { transform: translateY(-80px) scale(1.8); opacity: 0; }
            }
            @keyframes sparkLeft {
              0% { transform: translateY(0) translateX(0); opacity: 1; }
              100% { transform: translateY(-60px) translateX(-15px); opacity: 0; }
            }
            @keyframes sparkRight {
              0% { transform: translateY(0) translateX(0); opacity: 1; }
              100% { transform: translateY(-60px) translateX(15px); opacity: 0; }
            }
            @keyframes sparkCenter {
              0% { transform: translateY(0) translateX(0); opacity: 1; }
              100% { transform: translateY(-70px) translateX(10px); opacity: 0; }
            }
            @keyframes ember {
              0% { transform: translateY(0) scale(1); opacity: 0.8; }
              100% { transform: translateY(-40px) scale(0.3); opacity: 0; }
            }
            .flame1 { 
              animation: flameRise 1.5s ease-out infinite, flameSway 1.8s ease-in-out infinite;
              transform-origin: bottom center;
            }
            .flame2 { 
              animation: flameRise 1.8s ease-out 0.3s infinite, flameSway 2s ease-in-out infinite;
              transform-origin: bottom center;
            }
            .flame3 { 
              animation: flameRise 1.3s ease-out 0.5s infinite, flameSway 1.5s ease-in-out infinite;
              transform-origin: bottom center;
            }
            .flame4 { 
              animation: flameRise 1.9s ease-out 0.2s infinite, flameSway 2.2s ease-in-out infinite;
              transform-origin: bottom center;
            }
            .flame5 { 
              animation: flameRise 1.6s ease-out 0.4s infinite, flameSway 1.9s ease-in-out infinite;
              transform-origin: bottom center;
            }
            .glow { animation: flicker 0.15s ease-in-out infinite; }
            .smoke { animation: smoke 3.5s ease-out infinite; }
            .smoke2 { animation: smoke 4s ease-out 0.8s infinite; }
            .smoke3 { animation: smoke 3.8s ease-out 1.5s infinite; }
            .sparkLeft { animation: sparkLeft 1.8s ease-out infinite; }
            .sparkRight { animation: sparkRight 1.8s ease-out infinite; }
            .sparkCenter { animation: sparkCenter 1.8s ease-out infinite; }
            .ember { animation: ember 2.5s ease-out infinite; }
          `}</style>
          
          <filter id="blur">
            <feGaussianBlur in="SourceGraphic" stdDeviation="2" />
          </filter>
          
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>

          <linearGradient id="skyGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0f0f1e" stopOpacity="1"/>
            <stop offset="70%" stopColor="#1a1a2e" stopOpacity="1"/>
            <stop offset="100%" stopColor="#2a1810" stopOpacity="1"/>
          </linearGradient>
          
          <radialGradient id="fireGlow">
            <stop offset="0%" stopColor="#ff6b00" stopOpacity="0.6"/>
            <stop offset="100%" stopColor="#ff0000" stopOpacity="0"/>
          </radialGradient>
        </defs>

        {/* Background */}
        <rect x="0" y="0" width="1200" height="300" fill="url(#skyGradient)"/>
        
        {/* Fire glow on ground */}
        <ellipse cx="600" cy="280" rx="400" ry="80" fill="url(#fireGlow)" opacity="0.5" className="glow"/>

        {/* Ground */}
        <rect x="0" y="260" width="1200" height="40" fill="#1a1a1a"/>
        <rect x="0" y="260" width="1200" height="8" fill="#2a2a2a"/>

        {/* House structure - wider, flatter for landscape format */}
        <rect x="250" y="120" width="700" height="140" fill="#4a3020" stroke="#2a1810" strokeWidth="3"/>
        
        {/* Roof */}
        <path d="M 240 120 L 600 60 L 960 120 Z" fill="#6a4030" stroke="#3a2010" strokeWidth="3"/>
        
        {/* Damaged roof sections */}
        <path d="M 240 120 L 340 90 L 340 120 Z" fill="#2a1810" opacity="0.7"/>
        <path d="M 860 120 L 960 120 L 910 90 Z" fill="#2a1810" opacity="0.7"/>
        
        {/* Multiple windows across the building */}
        <rect x="300" y="150" width="90" height="80" fill="#1a1a1a" stroke="#3a2010" strokeWidth="2"/>
        <rect x="430" y="150" width="90" height="80" fill="#1a1a1a" stroke="#3a2010" strokeWidth="2"/>
        <rect x="560" y="150" width="90" height="80" fill="#1a1a1a" stroke="#3a2010" strokeWidth="2"/>
        <rect x="690" y="150" width="90" height="80" fill="#1a1a1a" stroke="#3a2010" strokeWidth="2"/>
        <rect x="820" y="150" width="90" height="80" fill="#1a1a1a" stroke="#3a2010" strokeWidth="2"/>
        
        {/* Window frames with fire glow */}
        <line x1="345" y1="150" x2="345" y2="230" stroke="#ff4500" strokeWidth="2" opacity="0.6" className="glow"/>
        <line x1="300" y1="190" x2="390" y2="190" stroke="#ff4500" strokeWidth="2" opacity="0.6" className="glow"/>
        <line x1="475" y1="150" x2="475" y2="230" stroke="#ff6600" strokeWidth="2" opacity="0.8" className="glow"/>
        <line x1="430" y1="190" x2="520" y2="190" stroke="#ff6600" strokeWidth="2" opacity="0.8" className="glow"/>
        <line x1="605" y1="150" x2="605" y2="230" stroke="#ff5500" strokeWidth="2" opacity="0.9" className="glow"/>
        <line x1="560" y1="190" x2="650" y2="190" stroke="#ff5500" strokeWidth="2" opacity="0.9" className="glow"/>
        <line x1="735" y1="150" x2="735" y2="230" stroke="#ff6600" strokeWidth="2" opacity="0.8" className="glow"/>
        <line x1="690" y1="190" x2="780" y2="190" stroke="#ff6600" strokeWidth="2" opacity="0.8" className="glow"/>
        <line x1="865" y1="150" x2="865" y2="230" stroke="#ff4500" strokeWidth="2" opacity="0.6" className="glow"/>
        <line x1="820" y1="190" x2="910" y2="190" stroke="#ff4500" strokeWidth="2" opacity="0.6" className="glow"/>

        {/* Door */}
        <rect x="540" y="200" width="120" height="60" fill="#2a1810" stroke="#1a0a00" strokeWidth="2"/>
        <circle cx="640" cy="230" r="4" fill="#3a2010"/>

        {/* Smoke clouds - spread across */}
        <ellipse cx="350" cy="80" rx="45" ry="30" fill="#3a3a3a" opacity="0.5" filter="url(#blur)" className="smoke"/>
        <ellipse cx="500" cy="60" rx="50" ry="35" fill="#4a4a4a" opacity="0.4" filter="url(#blur)" className="smoke2"/>
        <ellipse cx="650" cy="50" rx="55" ry="40" fill="#3a3a3a" opacity="0.5" filter="url(#blur)" className="smoke3"/>
        <ellipse cx="800" cy="70" rx="48" ry="32" fill="#2a2a2a" opacity="0.4" filter="url(#blur)" className="smoke"/>
        <ellipse cx="420" cy="45" rx="42" ry="28" fill="#2a2a2a" opacity="0.4" filter="url(#blur)" className="smoke2"/>

        {/* Flames from windows - spread across all windows */}
        {/* Window 1 */}
        <g transform="translate(345, 230)">
          <path className="flame1" d="M 0 0 Q -10 -20 -8 -40 Q -4 -55 0 -70 Q 4 -55 8 -40 Q 10 -20 0 0 Z" fill="#ff4500" opacity="0.9" filter="url(#glow)"/>
          <path className="flame3" d="M 0 0 Q -6 -15 -4 -30 Q 0 -40 0 -50 Q 4 -30 5 -20 Q 6 -12 0 0 Z" fill="#ffaa00" opacity="0.85"/>
        </g>

        {/* Window 2 */}
        <g transform="translate(475, 230)">
          <path className="flame2" d="M 0 0 Q -12 -25 -10 -50 Q -5 -70 0 -90 Q 5 -70 10 -50 Q 12 -25 0 0 Z" fill="#ff5500" opacity="0.95" filter="url(#glow)"/>
          <path className="flame4" d="M 0 0 Q -8 -20 -6 -40 Q -2 -55 0 -70 Q 2 -55 6 -40 Q 8 -20 0 0 Z" fill="#ff7700" opacity="0.9"/>
          <path className="flame1" d="M 0 0 Q -5 -15 -3 -30 Q 0 -42 0 -55 Q 3 -30 5 -20 Q 6 -12 0 0 Z" fill="#ffaa00" opacity="0.9"/>
        </g>

        {/* Window 3 - Center, largest flames */}
        <g transform="translate(605, 230)">
          <path className="flame1" d="M 0 0 Q -15 -30 -12 -60 Q -6 -85 0 -110 Q 6 -85 12 -60 Q 15 -30 0 0 Z" fill="#ff3300" opacity="0.98" filter="url(#glow)"/>
          <path className="flame2" d="M 0 0 Q -12 -25 -9 -55 Q -4 -75 0 -95 Q 4 -75 9 -55 Q 12 -25 0 0 Z" fill="#ff5500" opacity="0.95"/>
          <path className="flame4" d="M 0 0 Q -9 -22 -7 -45 Q -3 -62 0 -80 Q 3 -62 7 -45 Q 9 -22 0 0 Z" fill="#ff7700" opacity="0.9"/>
          <path className="flame3" d="M 0 0 Q -6 -18 -4 -38 Q 0 -50 0 -65 Q 4 -38 6 -25 Q 7 -15 0 0 Z" fill="#ffaa00" opacity="0.95"/>
        </g>

        {/* Window 4 */}
        <g transform="translate(735, 230)">
          <path className="flame5" d="M 0 0 Q -12 -25 -9 -50 Q -5 -68 0 -85 Q 5 -68 9 -50 Q 12 -25 0 0 Z" fill="#ff4500" opacity="0.92" filter="url(#glow)"/>
          <path className="flame2" d="M 0 0 Q -8 -18 -5 -38 Q 0 -52 0 -65 Q 5 -38 7 -25 Q 9 -15 0 0 Z" fill="#ff6600" opacity="0.88"/>
          <path className="flame4" d="M 0 0 Q -4 -12 0 -28 Q 2 -38 0 -48 Q 4 -28 5 -18 Q 5 -10 0 0 Z" fill="#ffaa00" opacity="0.9"/>
        </g>

        {/* Window 5 */}
        <g transform="translate(865, 230)">
          <path className="flame3" d="M 0 0 Q -10 -20 -7 -42 Q -4 -58 0 -72 Q 4 -58 7 -42 Q 10 -20 0 0 Z" fill="#ff4500" opacity="0.9" filter="url(#glow)"/>
          <path className="flame1" d="M 0 0 Q -6 -15 -3 -32 Q 0 -44 0 -55 Q 3 -32 5 -22 Q 7 -13 0 0 Z" fill="#ff8800" opacity="0.85"/>
        </g>

        {/* Roof flames */}
        <g transform="translate(370, 120)">
          <path className="flame2" d="M 0 0 Q -9 -18 -7 -35 Q -3 -50 0 -62 Q 3 -50 7 -35 Q 9 -18 0 0 Z" fill="#ff5500" opacity="0.8" filter="url(#glow)"/>
          <path className="flame5" d="M 0 0 Q -5 -12 -3 -25 Q 0 -35 0 -45 Q 3 -25 4 -16 Q 5 -9 0 0 Z" fill="#ff8800" opacity="0.8"/>
        </g>

        <g transform="translate(830, 120)">
          <path className="flame4" d="M 0 0 Q -8 -16 -5 -32 Q -2 -45 0 -56 Q 2 -45 5 -32 Q 8 -16 0 0 Z" fill="#ff5500" opacity="0.8" filter="url(#glow)"/>
          <path className="flame1" d="M 0 0 Q -4 -11 -2 -23 Q 0 -32 0 -40 Q 2 -23 3 -15 Q 4 -8 0 0 Z" fill="#ff8800" opacity="0.8"/>
        </g>

        {/* Sparks and embers spread across */}
        <circle className="sparkLeft" cx="350" cy="140" r="2" fill="#ffcc00"/>
        <circle className="sparkCenter" cx="480" cy="130" r="2.5" fill="#ff8800"/>
        <circle className="sparkRight" cx="605" cy="125" r="3" fill="#ffaa00"/>
        <circle className="sparkLeft" cx="730" cy="135" r="2" fill="#ff6600"/>
        <circle className="sparkCenter" cx="860" cy="145" r="2.5" fill="#ffcc00"/>
        
        <circle className="ember" cx="380" cy="230" r="2.5" fill="#ff4500" opacity="0.8"/>
        <circle className="ember" cx="510" cy="225" r="2" fill="#ff6600" opacity="0.7"/>
        <circle className="ember" cx="640" cy="228" r="3" fill="#ff5500" opacity="0.8"/>
        <circle className="ember" cx="760" cy="232" r="2" fill="#ff7700" opacity="0.7"/>
        <circle className="ember" cx="890" cy="235" r="2.5" fill="#ff8800" opacity="0.75"/>

        {/* Ground fire reflection */}
        <ellipse cx="600" cy="263" rx="250" ry="5" fill="#ff4500" opacity="0.3" className="glow"/>
      </svg>
    </div>
  )
}