"use client"

export default function FloodAnimation() {
  return (
    <div className="w-full h-full overflow-hidden">
      <svg viewBox="0 0 1200 300" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <style>{`
            @keyframes wave {
              0%, 100% { transform: translateX(0); }
              50% { transform: translateX(-50px); }
            }
            @keyframes waveAlt {
              0%, 100% { transform: translateX(0); }
              50% { transform: translateX(50px); }
            }
            @keyframes rise {
              0% { transform: translateY(30px); opacity: 0.5; }
              100% { transform: translateY(0); opacity: 0.8; }
            }
            @keyframes float {
              0%, 100% { transform: translate(0, 0) rotate(0deg); }
              25% { transform: translate(-15px, -8px) rotate(-3deg); }
              50% { transform: translate(-5px, 5px) rotate(2deg); }
              75% { transform: translate(15px, -5px) rotate(-2deg); }
            }
            @keyframes flow {
              0% { transform: translateX(-100%); }
              100% { transform: translateX(100%); }
            }
            @keyframes rain {
              0% { transform: translateY(-20px); opacity: 0.7; }
              100% { transform: translateY(300px); opacity: 0; }
            }
            @keyframes ripple {
              0% { r: 5; opacity: 0.6; }
              100% { r: 30; opacity: 0; }
            }
            .wave1 { animation: wave 3s ease-in-out infinite; }
            .wave2 { animation: waveAlt 2.5s ease-in-out infinite; }
            .wave3 { animation: wave 2.8s ease-in-out infinite; }
            .rising { animation: rise 4s ease-out infinite; }
            .floating { animation: float 3s ease-in-out infinite; }
            .current { animation: flow 4s linear infinite; }
            .raindrop { animation: rain 1.5s linear infinite; }
          `}</style>
          
          <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#778899" stopOpacity="1"/>
            <stop offset="100%" stopColor="#A9A9A9" stopOpacity="1"/>
          </linearGradient>
          
          <linearGradient id="waterGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#4682B4" stopOpacity="0.7"/>
            <stop offset="100%" stopColor="#1E4D7B" stopOpacity="0.9"/>
          </linearGradient>
          
          <filter id="blur">
            <feGaussianBlur in="SourceGraphic" stdDeviation="1" />
          </filter>
        </defs>

        {/* Stormy sky */}
        <rect x="0" y="0" width="1200" height="300" fill="url(#skyGrad)"/>

        {/* Dark rain clouds */}
        <ellipse cx="200" cy="40" rx="120" ry="35" fill="#696969" opacity="0.6"/>
        <ellipse cx="350" cy="50" rx="100" ry="30" fill="#696969" opacity="0.5"/>
        <ellipse cx="600" cy="35" rx="140" ry="40" fill="#555555" opacity="0.6"/>
        <ellipse cx="800" cy="45" rx="110" ry="32" fill="#696969" opacity="0.5"/>
        <ellipse cx="1000" cy="38" rx="130" ry="38" fill="#696969" opacity="0.6"/>

        {/* Heavy rain */}
        <g className="raindrop">
          <line x1="150" y1="0" x2="145" y2="40" stroke="#B0C4DE" strokeWidth="2" opacity="0.5"/>
          <line x1="250" y1="0" x2="245" y2="35" stroke="#B0C4DE" strokeWidth="2" opacity="0.5"/>
          <line x1="350" y1="0" x2="345" y2="42" stroke="#B0C4DE" strokeWidth="2" opacity="0.5"/>
          <line x1="450" y1="0" x2="445" y2="38" stroke="#B0C4DE" strokeWidth="2" opacity="0.5"/>
          <line x1="550" y1="0" x2="545" y2="40" stroke="#B0C4DE" strokeWidth="2" opacity="0.5"/>
          <line x1="650" y1="0" x2="645" y2="36" stroke="#B0C4DE" strokeWidth="2" opacity="0.5"/>
          <line x1="750" y1="0" x2="745" y2="41" stroke="#B0C4DE" strokeWidth="2" opacity="0.5"/>
          <line x1="850" y1="0" x2="845" y2="37" stroke="#B0C4DE" strokeWidth="2" opacity="0.5"/>
          <line x1="950" y1="0" x2="945" y2="39" stroke="#B0C4DE" strokeWidth="2" opacity="0.5"/>
          <line x1="1050" y1="0" x2="1045" y2="40" stroke="#B0C4DE" strokeWidth="2" opacity="0.5"/>
        </g>
        <g className="raindrop" style={{animationDelay: "0.3s"}}>
          <line x1="200" y1="0" x2="195" y2="38" stroke="#B0C4DE" strokeWidth="2" opacity="0.4"/>
          <line x1="300" y1="0" x2="295" y2="40" stroke="#B0C4DE" strokeWidth="2" opacity="0.4"/>
          <line x1="400" y1="0" x2="395" y2="36" stroke="#B0C4DE" strokeWidth="2" opacity="0.4"/>
          <line x1="500" y1="0" x2="495" y2="41" stroke="#B0C4DE" strokeWidth="2" opacity="0.4"/>
          <line x1="600" y1="0" x2="595" y2="37" stroke="#B0C4DE" strokeWidth="2" opacity="0.4"/>
          <line x1="700" y1="0" x2="695" y2="39" stroke="#B0C4DE" strokeWidth="2" opacity="0.4"/>
          <line x1="800" y1="0" x2="795" y2="38" stroke="#B0C4DE" strokeWidth="2" opacity="0.4"/>
          <line x1="900" y1="0" x2="895" y2="40" stroke="#B0C4DE" strokeWidth="2" opacity="0.4"/>
          <line x1="1000" y1="0" x2="995" y2="36" stroke="#B0C4DE" strokeWidth="2" opacity="0.4"/>
          <line x1="1100" y1="0" x2="1095" y2="39" stroke="#B0C4DE" strokeWidth="2" opacity="0.4"/>
        </g>

        {/* Partially submerged buildings - left to right */}
        {/* Building 1 */}
        <rect x="120" y="160" width="100" height="140" fill="#8B7D6B" stroke="#5C4F3F" strokeWidth="2" opacity="0.8"/>
        <rect x="135" y="175" width="15" height="15" fill="#4A4A4A" opacity="0.5"/>
        <rect x="160" y="175" width="15" height="15" fill="#4A4A4A" opacity="0.5"/>
        <rect x="185" y="175" width="15" height="15" fill="#4A4A4A" opacity="0.5"/>
        
        {/* Building 2 */}
        <rect x="280" y="140" width="120" height="160" fill="#A9A9A9" stroke="#6E6E6E" strokeWidth="2" opacity="0.8"/>
        <rect x="300" y="155" width="18" height="18" fill="#4A4A4A" opacity="0.5"/>
        <rect x="330" y="155" width="18" height="18" fill="#4A4A4A" opacity="0.5"/>
        <rect x="360" y="155" width="18" height="18" fill="#4A4A4A" opacity="0.5"/>
        <rect x="300" y="185" width="18" height="18" fill="#4A4A4A" opacity="0.5"/>
        <rect x="330" y="185" width="18" height="18" fill="#4A4A4A" opacity="0.5"/>
        <rect x="360" y="185" width="18" height="18" fill="#4A4A4A" opacity="0.5"/>
        
        {/* Building 3 - tallest, partially visible */}
        <rect x="480" y="100" width="140" height="200" fill="#808080" stroke="#5A5A5A" strokeWidth="2" opacity="0.8"/>
        <rect x="505" y="115" width="20" height="20" fill="#4A4A4A" opacity="0.5"/>
        <rect x="540" y="115" width="20" height="20" fill="#4A4A4A" opacity="0.5"/>
        <rect x="575" y="115" width="20" height="20" fill="#4A4A4A" opacity="0.5"/>
        <rect x="505" y="150" width="20" height="20" fill="#4A4A4A" opacity="0.5"/>
        <rect x="540" y="150" width="20" height="20" fill="#4A4A4A" opacity="0.5"/>
        <rect x="575" y="150" width="20" height="20" fill="#4A4A4A" opacity="0.5"/>
        <rect x="505" y="185" width="20" height="20" fill="#4A4A4A" opacity="0.5"/>
        <rect x="540" y="185" width="20" height="20" fill="#4A4A4A" opacity="0.5"/>
        <rect x="575" y="185" width="20" height="20" fill="#4A4A4A" opacity="0.5"/>
        
        {/* Building 4 */}
        <rect x="700" y="150" width="110" height="150" fill="#9C9C9C" stroke="#666666" strokeWidth="2" opacity="0.8"/>
        <rect x="720" y="165" width="16" height="16" fill="#4A4A4A" opacity="0.5"/>
        <rect x="750" y="165" width="16" height="16" fill="#4A4A4A" opacity="0.5"/>
        <rect x="780" y="165" width="16" height="16" fill="#4A4A4A" opacity="0.5"/>
        
        {/* Building 5 */}
        <rect x="880" y="170" width="100" height="130" fill="#8B7D6B" stroke="#5C4F3F" strokeWidth="2" opacity="0.8"/>
        <rect x="895" y="185" width="15" height="15" fill="#4A4A4A" opacity="0.5"/>
        <rect x="920" y="185" width="15" height="15" fill="#4A4A4A" opacity="0.5"/>
        <rect x="945" y="185" width="15" height="15" fill="#4A4A4A" opacity="0.5"/>
        
        {/* Building 6 */}
        <rect x="1040" y="155" width="120" height="145" fill="#A9A9A9" stroke="#6E6E6E" strokeWidth="2" opacity="0.8"/>
        <rect x="1060" y="170" width="18" height="18" fill="#4A4A4A" opacity="0.5"/>
        <rect x="1090" y="170" width="18" height="18" fill="#4A4A4A" opacity="0.5"/>
        <rect x="1120" y="170" width="18" height="18" fill="#4A4A4A" opacity="0.5"/>

        {/* Rising flood water - multiple layers */}
        <rect className="rising" x="0" y="200" width="1200" height="100" fill="url(#waterGrad)" opacity="0.6"/>
        <rect className="rising" x="0" y="210" width="1200" height="90" fill="#1E4D7B" opacity="0.5" style={{animationDelay: "0.5s"}}/>

        {/* Animated wave layers */}
        <g className="wave1">
          <path d="M 0 200 Q 100 195 200 200 T 400 200 T 600 200 T 800 200 T 1000 200 T 1200 200 L 1200 300 L 0 300 Z" 
                fill="#4682B4" opacity="0.6"/>
        </g>
        <g className="wave2">
          <path d="M 0 210 Q 100 205 200 210 T 400 210 T 600 210 T 800 210 T 1000 210 T 1200 210 L 1200 300 L 0 300 Z" 
                fill="#5F9EA0" opacity="0.5"/>
        </g>
        <g className="wave3">
          <path d="M 0 220 Q 100 215 200 220 T 400 220 T 600 220 T 800 220 T 1000 220 T 1200 220 L 1200 300 L 0 300 Z" 
                fill="#4169E1" opacity="0.4"/>
        </g>

        {/* Water current lines */}
        <g className="current">
          <path d="M 0 215 Q 150 213 300 215" stroke="#B0E0E6" strokeWidth="2" opacity="0.3" fill="none"/>
          <path d="M 0 225 Q 150 223 300 225" stroke="#B0E0E6" strokeWidth="2" opacity="0.3" fill="none"/>
        </g>
        <g className="current" style={{animationDelay: "2s"}}>
          <path d="M 0 235 Q 150 233 300 235" stroke="#B0E0E6" strokeWidth="2" opacity="0.3" fill="none"/>
        </g>

        {/* Floating debris */}
        <rect className="floating" x="250" y="195" width="25" height="15" fill="#8B4513" rx="2"/>
        <rect className="floating" x="500" y="198" width="30" height="12" fill="#A0522D" rx="2" style={{animationDelay: "0.5s"}}/>
        <rect className="floating" x="750" y="202" width="20" height="18" fill="#D2691E" rx="2" style={{animationDelay: "1s"}}/>
        <circle className="floating" cx="900" cy="205" r="8" fill="#CD853F" style={{animationDelay: "1.5s"}}/>
        <rect className="floating" x="1050" y="200" width="22" height="14" fill="#8B4513" rx="2" style={{animationDelay: "2s"}}/>
        <polygon className="floating" points="420,197 440,197 430,212" fill="#A0522D" style={{animationDelay: "0.8s"}}/>
        <ellipse className="floating" cx="650" cy="207" rx="15" ry="10" fill="#D2691E" style={{animationDelay: "1.3s"}}/>

        {/* Water ripples */}
        <circle cx="300" cy="210" r="15" fill="none" stroke="#B0E0E6" strokeWidth="1" opacity="0.3">
          <animate attributeName="r" from="5" to="25" dur="2s" repeatCount="indefinite"/>
          <animate attributeName="opacity" from="0.5" to="0" dur="2s" repeatCount="indefinite"/>
        </circle>
        <circle cx="700" cy="215" r="12" fill="none" stroke="#B0E0E6" strokeWidth="1" opacity="0.3">
          <animate attributeName="r" from="5" to="22" dur="2.2s" repeatCount="indefinite"/>
          <animate attributeName="opacity" from="0.5" to="0" dur="2.2s" repeatCount="indefinite"/>
        </circle>
        <circle cx="1000" cy="212" r="10" fill="none" stroke="#B0E0E6" strokeWidth="1" opacity="0.3">
          <animate attributeName="r" from="5" to="20" dur="2.5s" repeatCount="indefinite"/>
          <animate attributeName="opacity" from="0.5" to="0" dur="2.5s" repeatCount="indefinite"/>
        </circle>

        {/* Splashes at building edges */}
        <g opacity="0.4">
          <path d="M 220 200 L 225 190 L 230 200" stroke="#B0E0E6" strokeWidth="2" fill="none"/>
          <path d="M 400 205 L 405 195 L 410 205" stroke="#B0E0E6" strokeWidth="2" fill="none"/>
          <path d="M 620 200 L 625 190 L 630 200" stroke="#B0E0E6" strokeWidth="2" fill="none"/>
          <path d="M 810 205 L 815 195 L 820 205" stroke="#B0E0E6" strokeWidth="2" fill="none"/>
          <path d="M 980 203 L 985 193 L 990 203" stroke="#B0E0E6" strokeWidth="2" fill="none"/>
        </g>
      </svg>
    </div>
  )
}