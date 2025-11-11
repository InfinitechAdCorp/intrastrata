"use client"

export default function LightningAnimation() {
  return (
    <div className="w-full h-full overflow-hidden">
      <svg viewBox="0 0 1200 300" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <style>{`
            @keyframes strike {
              0%, 90%, 100% { opacity: 0; }
              91%, 93%, 95% { opacity: 1; }
              92%, 94% { opacity: 0.3; }
            }
            @keyframes flash {
              0%, 90%, 100% { opacity: 0; }
              91%, 93%, 95% { opacity: 0.4; }
              92%, 94% { opacity: 0.1; }
            }
            @keyframes glow {
              0%, 90%, 100% { opacity: 0; filter: blur(0px); }
              91%, 93%, 95% { opacity: 0.8; filter: blur(8px); }
              92%, 94% { opacity: 0.3; filter: blur(4px); }
            }
            @keyframes cloudDrift {
              0%, 100% { transform: translateX(0); }
              50% { transform: translateX(15px); }
            }
            @keyframes rain {
              0% { transform: translateY(-30px); opacity: 0.6; }
              100% { transform: translateY(300px); opacity: 0; }
            }
            @keyframes impact {
              0%, 90%, 100% { r: 10; opacity: 0; }
              91% { r: 10; opacity: 0.8; }
              95% { r: 60; opacity: 0; }
            }
            .bolt1 { animation: strike 4s ease-in-out infinite; }
            .bolt2 { animation: strike 4s ease-in-out 1.5s infinite; }
            .bolt3 { animation: strike 4s ease-in-out 2.8s infinite; }
            .glow1 { animation: glow 4s ease-in-out infinite; }
            .glow2 { animation: glow 4s ease-in-out 1.5s infinite; }
            .glow3 { animation: glow 4s ease-in-out 2.8s infinite; }
            .flash { animation: flash 4s ease-in-out infinite; }
            .flash2 { animation: flash 4s ease-in-out 1.5s infinite; }
            .flash3 { animation: flash 4s ease-in-out 2.8s infinite; }
            .cloud { animation: cloudDrift 5s ease-in-out infinite; }
            .raindrop { animation: rain 1.2s linear infinite; }
            .impact1 { animation: impact 4s ease-out infinite; }
            .impact2 { animation: impact 4s ease-out 1.5s infinite; }
            .impact3 { animation: impact 4s ease-out 2.8s infinite; }
          `}</style>
          
          <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1a1a2e" stopOpacity="1"/>
            <stop offset="100%" stopColor="#2C3E50" stopOpacity="1"/>
          </linearGradient>
          
          <filter id="lightning-glow">
            <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Dark stormy sky */}
        <rect x="0" y="0" width="1200" height="300" fill="url(#skyGrad)"/>

        {/* Sky flash overlays */}
        <rect className="flash" x="0" y="0" width="1200" height="300" fill="#FFFFFF"/>
        <rect className="flash2" x="0" y="0" width="1200" height="300" fill="#FFFFFF"/>
        <rect className="flash3" x="0" y="0" width="1200" height="300" fill="#FFFFFF"/>

        {/* Storm clouds - layered */}
        <ellipse className="cloud" cx="150" cy="50" rx="100" ry="45" fill="#2C3E50" opacity="0.9"/>
        <ellipse className="cloud" cx="250" cy="60" rx="90" ry="40" fill="#34495E" opacity="0.85" style={{animationDelay: "0.5s"}}/>
        <ellipse className="cloud" cx="400" cy="45" rx="120" ry="50" fill="#2C3E50" opacity="0.9" style={{animationDelay: "1s"}}/>
        <ellipse className="cloud" cx="550" cy="55" rx="95" ry="42" fill="#34495E" opacity="0.85" style={{animationDelay: "1.5s"}}/>
        <ellipse className="cloud" cx="700" cy="50" rx="110" ry="48" fill="#2C3E50" opacity="0.9" style={{animationDelay: "2s"}}/>
        <ellipse className="cloud" cx="850" cy="58" rx="100" ry="45" fill="#34495E" opacity="0.85" style={{animationDelay: "2.5s"}}/>
        <ellipse className="cloud" cx="1000" cy="48" rx="115" ry="50" fill="#2C3E50" opacity="0.9" style={{animationDelay: "3s"}}/>

        {/* Main lightning bolt 1 - left side */}
        <g className="glow1">
          <path d="M 280 60 L 260 110 L 280 120 L 250 170 L 270 190 L 240 240 L 255 260" 
                stroke="#FFFF00" strokeWidth="8" fill="none" strokeLinecap="round" 
                filter="url(#lightning-glow)" opacity="0.6"/>
        </g>
        <path className="bolt1" d="M 280 60 L 260 110 L 280 120 L 250 170 L 270 190 L 240 240 L 255 260" 
              stroke="#FFFFFF" strokeWidth="4" fill="none" strokeLinecap="round"/>
        <path className="bolt1" d="M 280 60 L 260 110 L 280 120 L 250 170 L 270 190 L 240 240 L 255 260" 
              stroke="#FFD700" strokeWidth="2" fill="none" strokeLinecap="round"/>
        
        {/* Branch bolts from main bolt 1 */}
        <path className="bolt1" d="M 260 110 L 230 130 L 245 145" 
              stroke="#FFFFFF" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.8"/>
        <path className="bolt1" d="M 250 170 L 220 185" 
              stroke="#FFD700" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.7"/>

        {/* Main lightning bolt 2 - center */}
        <g className="glow2">
          <path d="M 600 55 L 580 100 L 595 115 L 570 160 L 590 180 L 565 230 L 580 260" 
                stroke="#FFFF00" strokeWidth="10" fill="none" strokeLinecap="round" 
                filter="url(#lightning-glow)" opacity="0.7"/>
        </g>
        <path className="bolt2" d="M 600 55 L 580 100 L 595 115 L 570 160 L 590 180 L 565 230 L 580 260" 
              stroke="#FFFFFF" strokeWidth="5" fill="none" strokeLinecap="round"/>
        <path className="bolt2" d="M 600 55 L 580 100 L 595 115 L 570 160 L 590 180 L 565 230 L 580 260" 
              stroke="#FFD700" strokeWidth="3" fill="none" strokeLinecap="round"/>
        
        {/* Branch bolts from main bolt 2 */}
        <path className="bolt2" d="M 580 100 L 610 125 L 595 140" 
              stroke="#FFFFFF" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.8"/>
        <path className="bolt2" d="M 570 160 L 545 180 L 560 195" 
              stroke="#FFD700" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.7"/>
        <path className="bolt2" d="M 590 180 L 615 195" 
              stroke="#FFFFFF" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.6"/>

        {/* Main lightning bolt 3 - right side */}
        <g className="glow3">
          <path d="M 950 52 L 935 105 L 950 120 L 925 165 L 940 185 L 920 235 L 930 260" 
                stroke="#FFFF00" strokeWidth="8" fill="none" strokeLinecap="round" 
                filter="url(#lightning-glow)" opacity="0.6"/>
        </g>
        <path className="bolt3" d="M 950 52 L 935 105 L 950 120 L 925 165 L 940 185 L 920 235 L 930 260" 
              stroke="#FFFFFF" strokeWidth="4" fill="none" strokeLinecap="round"/>
        <path className="bolt3" d="M 950 52 L 935 105 L 950 120 L 925 165 L 940 185 L 920 235 L 930 260" 
              stroke="#FFD700" strokeWidth="2" fill="none" strokeLinecap="round"/>
        
        {/* Branch bolts from main bolt 3 */}
        <path className="bolt3" d="M 935 105 L 960 120 L 945 135" 
              stroke="#FFFFFF" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.8"/>
        <path className="bolt3" d="M 925 165 L 895 180" 
              stroke="#FFD700" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.7"/>

        {/* Ground */}
        <rect x="0" y="260" width="1200" height="40" fill="#2a2a1a"/>
        <rect x="0" y="260" width="1200" height="8" fill="#3a3a2a"/>

        {/* Impact glows at ground */}
        <circle className="impact1" cx="255" cy="260" r="10" fill="#FFD700" opacity="0"/>
        <circle className="impact1" cx="255" cy="260" r="10" fill="none" stroke="#FFFF00" strokeWidth="2" opacity="0"/>
        
        <circle className="impact2" cx="580" cy="260" r="10" fill="#FFD700" opacity="0"/>
        <circle className="impact2" cx="580" cy="260" r="10" fill="none" stroke="#FFFF00" strokeWidth="2" opacity="0"/>
        
        <circle className="impact3" cx="930" cy="260" r="10" fill="#FFD700" opacity="0"/>
        <circle className="impact3" cx="930" cy="260" r="10" fill="none" stroke="#FFFF00" strokeWidth="2" opacity="0"/>

        {/* Heavy rain */}
        <g>
          {[...Array(40)].map((_, i) => (
            <line 
              key={i}
              className="raindrop"
              x1={i * 30 + 20} 
              y1="-20" 
              x2={i * 30 + 15} 
              y2="30"
              stroke="#87CEEB" 
              strokeWidth="1.5" 
              opacity="0.4"
              style={{animationDelay: `${(i * 0.03)}s`}}
            />
          ))}
        </g>

        {/* Silhouettes at ground for scale */}
        <rect x="100" y="220" width="60" height="40" fill="#000000" opacity="0.3"/>
        <polygon points="130,220 100,190 160,190" fill="#000000" opacity="0.3"/>
        
        <rect x="450" y="230" width="50" height="30" fill="#000000" opacity="0.3"/>
        <polygon points="475,230 450,205 500,205" fill="#000000" opacity="0.3"/>
        
        <rect x="800" y="225" width="55" height="35" fill="#000000" opacity="0.3"/>
        <polygon points="827.5,225 800,198 855,198" fill="#000000" opacity="0.3"/>
      </svg>
    </div>
  )
}