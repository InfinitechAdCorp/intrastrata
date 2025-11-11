"use client"

export default function EarthquakeAnimation() {
  return (
    <div className="w-full h-full overflow-hidden">
      <svg viewBox="0 0 1200 300" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <style>{`
            @keyframes shake {
              0%, 100% { transform: translateX(0) translateY(0); }
              10% { transform: translateX(-4px) translateY(-3px); }
              20% { transform: translateX(4px) translateY(3px); }
              30% { transform: translateX(-3px) translateY(2px); }
              40% { transform: translateX(3px) translateY(-2px); }
              50% { transform: translateX(-5px) translateY(1px); }
              60% { transform: translateX(5px) translateY(-1px); }
              70% { transform: translateX(-2px) translateY(2px); }
              80% { transform: translateX(2px) translateY(-2px); }
              90% { transform: translateX(-3px) translateY(0px); }
            }
            @keyframes shakeHard {
              0%, 100% { transform: translateX(0) translateY(0) rotate(0deg); }
              10% { transform: translateX(-6px) translateY(-4px) rotate(-1deg); }
              20% { transform: translateX(6px) translateY(4px) rotate(1deg); }
              30% { transform: translateX(-5px) translateY(3px) rotate(-0.5deg); }
              40% { transform: translateX(5px) translateY(-3px) rotate(0.5deg); }
              50% { transform: translateX(-7px) translateY(2px) rotate(-1deg); }
              60% { transform: translateX(7px) translateY(-2px) rotate(1deg); }
              70% { transform: translateX(-4px) translateY(3px) rotate(-0.5deg); }
              80% { transform: translateX(4px) translateY(-3px) rotate(0.5deg); }
              90% { transform: translateX(-5px) translateY(1px) rotate(-0.5deg); }
            }
            @keyframes crack {
              0% { stroke-dashoffset: 200; opacity: 0; }
              20% { opacity: 1; }
              100% { opacity: 1; stroke-dashoffset: 0; }
            }
            @keyframes fall {
              0% { transform: translateY(0) rotate(0deg); opacity: 1; }
              100% { transform: translateY(150px) rotate(180deg); opacity: 0.3; }
            }
            @keyframes wave {
              0% { transform: scale(0.5); opacity: 0.8; }
              100% { transform: scale(2.5); opacity: 0; }
            }
            @keyframes groundShift {
              0%, 100% { transform: translateY(0); }
              50% { transform: translateY(-3px); }
            }
            @keyframes tilt {
              0%, 100% { transform: rotate(0deg); }
              25% { transform: rotate(-2deg); }
              75% { transform: rotate(2deg); }
            }
            .building1 { animation: shake 0.4s ease-in-out infinite; }
            .building2 { animation: shakeHard 0.5s ease-in-out infinite; }
            .building3 { animation: shake 0.45s ease-in-out infinite; }
            .building4 { animation: shakeHard 0.48s ease-in-out infinite; }
            .building5 { animation: shake 0.42s ease-in-out infinite; }
            .crack-line { 
              animation: crack 2s ease-out infinite;
              stroke-dasharray: 200;
            }
            .debris { animation: fall 3s ease-in infinite; }
            .wave-ring { animation: wave 2s ease-out infinite; }
            .ground { animation: groundShift 0.3s ease-in-out infinite; }
            .tilted { animation: tilt 0.6s ease-in-out infinite; }
          `}</style>
          
          <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#87CEEB" stopOpacity="1"/>
            <stop offset="100%" stopColor="#B0C4DE" stopOpacity="1"/>
          </linearGradient>
          
          <linearGradient id="groundGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#8B7355" stopOpacity="1"/>
            <stop offset="100%" stopColor="#654321" stopOpacity="1"/>
          </linearGradient>
        </defs>

        {/* Sky background */}
        <rect x="0" y="0" width="1200" height="300" fill="url(#skyGrad)"/>

        {/* Seismic wave epicenter */}
        <g transform="translate(600, 240)">
          <circle className="wave-ring" cx="0" cy="0" r="20" fill="none" stroke="#CC0000" strokeWidth="3" opacity="0.7"/>
          <circle className="wave-ring" cx="0" cy="0" r="20" fill="none" stroke="#FF4444" strokeWidth="2" opacity="0.6" style={{animationDelay: "0.4s"}}/>
          <circle className="wave-ring" cx="0" cy="0" r="20" fill="none" stroke="#FF6666" strokeWidth="2" opacity="0.5" style={{animationDelay: "0.8s"}}/>
          <circle className="wave-ring" cx="0" cy="0" r="20" fill="none" stroke="#FF8888" strokeWidth="1" opacity="0.4" style={{animationDelay: "1.2s"}}/>
        </g>

        {/* Ground with cracks */}
        <rect className="ground" x="0" y="240" width="1200" height="60" fill="url(#groundGrad)"/>
        <rect className="ground" x="0" y="240" width="1200" height="10" fill="#654321" opacity="0.5"/>

        {/* Ground cracks spreading from center */}
        <path className="crack-line" d="M 600 240 L 580 250 L 560 245 L 540 255 L 520 250 L 480 260" 
              stroke="#3a2010" strokeWidth="4" fill="none" opacity="0.8"/>
        <path className="crack-line" d="M 600 240 L 620 248 L 640 243 L 660 253 L 680 248 L 720 258" 
              stroke="#3a2010" strokeWidth="4" fill="none" opacity="0.8" style={{animationDelay: "0.3s"}}/>
        <path className="crack-line" d="M 590 245 L 570 260 L 550 270 L 530 275" 
              stroke="#3a2010" strokeWidth="3" fill="none" opacity="0.7" style={{animationDelay: "0.5s"}}/>
        <path className="crack-line" d="M 610 245 L 630 258 L 650 268 L 670 273" 
              stroke="#3a2010" strokeWidth="3" fill="none" opacity="0.7" style={{animationDelay: "0.7s"}}/>

        {/* Building 1 - Left side, small */}
        <g className="building1" style={{transformOrigin: "150px 240px"}}>
          <rect x="100" y="160" width="100" height="80" fill="#D3D3D3" stroke="#333" strokeWidth="2"/>
          <rect x="110" y="170" width="15" height="15" fill="#87CEEB" stroke="#555" strokeWidth="1"/>
          <rect x="130" y="170" width="15" height="15" fill="#87CEEB" stroke="#555" strokeWidth="1"/>
          <rect x="150" y="170" width="15" height="15" fill="#87CEEB" stroke="#555" strokeWidth="1"/>
          <rect x="110" y="195" width="15" height="15" fill="#87CEEB" stroke="#555" strokeWidth="1"/>
          <rect x="130" y="195" width="15" height="15" fill="#87CEEB" stroke="#555" strokeWidth="1"/>
          <rect x="150" y="195" width="15" height="15" fill="#87CEEB" stroke="#555" strokeWidth="1"/>
          <rect x="110" y="220" width="15" height="15" fill="#4a3020" stroke="#555" strokeWidth="1"/>
        </g>
        
        {/* Cracks on building 1 */}
        <path className="crack-line" d="M 150 180 L 155 200 L 150 220" 
              stroke="#CC0000" strokeWidth="3" fill="none" style={{animationDelay: "0.2s"}}/>

        {/* Building 2 - Left-center, medium tall */}
        <g className="building2" style={{transformOrigin: "320px 240px"}}>
          <rect x="260" y="120" width="120" height="120" fill="#A9A9A9" stroke="#333" strokeWidth="2"/>
          <rect x="275" y="135" width="18" height="18" fill="#87CEEB" stroke="#555" strokeWidth="1"/>
          <rect x="300" y="135" width="18" height="18" fill="#87CEEB" stroke="#555" strokeWidth="1"/>
          <rect x="325" y="135" width="18" height="18" fill="#87CEEB" stroke="#555" strokeWidth="1"/>
          <rect x="275" y="165" width="18" height="18" fill="#87CEEB" stroke="#555" strokeWidth="1"/>
          <rect x="300" y="165" width="18" height="18" fill="#87CEEB" stroke="#555" strokeWidth="1"/>
          <rect x="325" y="165" width="18" height="18" fill="#87CEEB" stroke="#555" strokeWidth="1"/>
          <rect x="275" y="195" width="18" height="18" fill="#87CEEB" stroke="#555" strokeWidth="1"/>
          <rect x="300" y="195" width="18" height="18" fill="#87CEEB" stroke="#555" strokeWidth="1"/>
          <rect x="325" y="195" width="18" height="18" fill="#87CEEB" stroke="#555" strokeWidth="1"/>
          <rect x="290" y="220" width="30" height="20" fill="#4a3020" stroke="#555" strokeWidth="1"/>
        </g>
        
        {/* Cracks on building 2 */}
        <path className="crack-line" d="M 310 140 L 315 170 L 310 200 L 318 220" 
              stroke="#CC0000" strokeWidth="3" fill="none" style={{animationDelay: "0.1s"}}/>
        <path className="crack-line" d="M 330 150 L 335 180 L 332 210" 
              stroke="#CC0000" strokeWidth="2" fill="none" style={{animationDelay: "0.4s"}}/>

        {/* Building 3 - Center, tallest - damaged and tilting */}
        <g className="building3 tilted" style={{transformOrigin: "520px 240px"}}>
          <rect x="450" y="80" width="140" height="160" fill="#808080" stroke="#333" strokeWidth="2"/>
          <rect x="470" y="95" width="20" height="20" fill="#87CEEB" stroke="#555" strokeWidth="1"/>
          <rect x="500" y="95" width="20" height="20" fill="#87CEEB" stroke="#555" strokeWidth="1"/>
          <rect x="530" y="95" width="20" height="20" fill="#87CEEB" stroke="#555" strokeWidth="1"/>
          <rect x="470" y="130" width="20" height="20" fill="#87CEEB" stroke="#555" strokeWidth="1"/>
          <rect x="500" y="130" width="20" height="20" fill="#87CEEB" stroke="#555" strokeWidth="1"/>
          <rect x="530" y="130" width="20" height="20" fill="#87CEEB" stroke="#555" strokeWidth="1"/>
          <rect x="470" y="165" width="20" height="20" fill="#87CEEB" stroke="#555" strokeWidth="1"/>
          <rect x="500" y="165" width="20" height="20" fill="#87CEEB" stroke="#555" strokeWidth="1"/>
          <rect x="530" y="165" width="20" height="20" fill="#87CEEB" stroke="#555" strokeWidth="1"/>
          <rect x="470" y="200" width="20" height="20" fill="#87CEEB" stroke="#555" strokeWidth="1"/>
          <rect x="500" y="200" width="20" height="20" fill="#87CEEB" stroke="#555" strokeWidth="1"/>
          <rect x="530" y="200" width="20" height="20" fill="#87CEEB" stroke="#555" strokeWidth="1"/>
          <rect x="490" y="220" width="40" height="20" fill="#4a3020" stroke="#555" strokeWidth="1"/>
        </g>
        
        {/* Major cracks on center building */}
        <path className="crack-line" d="M 520 100 L 525 140 L 518 180 L 523 220" 
              stroke="#990000" strokeWidth="4" fill="none"/>
        <path className="crack-line" d="M 480 110 L 485 150 L 480 190" 
              stroke="#CC0000" strokeWidth="3" fill="none" style={{animationDelay: "0.3s"}}/>
        <path className="crack-line" d="M 560 120 L 565 160 L 560 200" 
              stroke="#CC0000" strokeWidth="3" fill="none" style={{animationDelay: "0.5s"}}/>

        {/* Building 4 - Right-center, medium */}
        <g className="building4" style={{transformOrigin: "720px 240px"}}>
          <rect x="650" y="140" width="140" height="100" fill="#B0B0B0" stroke="#333" strokeWidth="2"/>
          <rect x="670" y="155" width="20" height="20" fill="#87CEEB" stroke="#555" strokeWidth="1"/>
          <rect x="700" y="155" width="20" height="20" fill="#87CEEB" stroke="#555" strokeWidth="1"/>
          <rect x="730" y="155" width="20" height="20" fill="#87CEEB" stroke="#555" strokeWidth="1"/>
          <rect x="670" y="190" width="20" height="20" fill="#87CEEB" stroke="#555" strokeWidth="1"/>
          <rect x="700" y="190" width="20" height="20" fill="#87CEEB" stroke="#555" strokeWidth="1"/>
          <rect x="730" y="190" width="20" height="20" fill="#87CEEB" stroke="#555" strokeWidth="1"/>
          <rect x="690" y="220" width="30" height="20" fill="#4a3020" stroke="#555" strokeWidth="1"/>
        </g>
        
        {/* Cracks on building 4 */}
        <path className="crack-line" d="M 710 160 L 715 190 L 710 220" 
              stroke="#CC0000" strokeWidth="3" fill="none" style={{animationDelay: "0.25s"}}/>

        {/* Building 5 - Right side, small */}
        <g className="building5" style={{transformOrigin: "950px 240px"}}>
          <rect x="900" y="170" width="100" height="70" fill="#C0C0C0" stroke="#333" strokeWidth="2"/>
          <rect x="915" y="185" width="15" height="15" fill="#87CEEB" stroke="#555" strokeWidth="1"/>
          <rect x="940" y="185" width="15" height="15" fill="#87CEEB" stroke="#555" strokeWidth="1"/>
          <rect x="915" y="210" width="15" height="15" fill="#87CEEB" stroke="#555" strokeWidth="1"/>
          <rect x="940" y="210" width="15" height="15" fill="#87CEEB" stroke="#555" strokeWidth="1"/>
          <rect x="965" y="185" width="15" height="15" fill="#87CEEB" stroke="#555" strokeWidth="1"/>
        </g>

        {/* Falling debris from various buildings */}
        <rect className="debris" x="180" y="120" width="12" height="12" fill="#8B4513" style={{animationDelay: "0s"}}/>
        <polygon className="debris" points="350,100 360,100 355,115" fill="#A0522D" style={{animationDelay: "0.3s"}}/>
        <circle className="debris" cx="520" cy="70" r="8" fill="#654321" style={{animationDelay: "0.6s"}}/>
        <rect className="debris" x="540" y="60" width="10" height="15" fill="#8B4513" style={{animationDelay: "0.9s"}}/>
        <circle className="debris" cx="750" cy="110" r="6" fill="#A0522D" style={{animationDelay: "1.2s"}}/>
        <polygon className="debris" points="970,140 980,140 975,155" fill="#654321" style={{animationDelay: "1.5s"}}/>
        <rect className="debris" x="320" y="90" width="8" height="10" fill="#8B4513" style={{animationDelay: "1.8s"}}/>
        <circle className="debris" cx="680" cy="120" r="5" fill="#A0522D" style={{animationDelay: "2.1s"}}/>

        {/* Dust clouds at base of buildings */}
        <ellipse cx="150" cy="240" rx="40" ry="15" fill="#D3D3D3" opacity="0.4" className="ground"/>
        <ellipse cx="320" cy="240" rx="50" ry="18" fill="#D3D3D3" opacity="0.5" className="ground"/>
        <ellipse cx="520" cy="240" rx="60" ry="20" fill="#D3D3D3" opacity="0.6" className="ground"/>
        <ellipse cx="720" cy="240" rx="55" ry="18" fill="#D3D3D3" opacity="0.5" className="ground"/>
        <ellipse cx="950" cy="240" rx="45" ry="16" fill="#D3D3D3" opacity="0.4" className="ground"/>
      </svg>
    </div>
  )
}