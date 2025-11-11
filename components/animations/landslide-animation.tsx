"use client"

export default function LandslideAnimation() {
  return (
    <div className="w-full h-full overflow-hidden">
      <svg viewBox="0 0 1200 300" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <style>{`
            @keyframes slideDown {
              0% { transform: translate(0, 0) rotate(0deg); opacity: 1; }
              100% { transform: translate(150px, 200px) rotate(360deg); opacity: 0; }
            }
            @keyframes slideDownSlow {
              0% { transform: translate(0, 0) rotate(0deg); opacity: 1; }
              100% { transform: translate(120px, 180px) rotate(270deg); opacity: 0; }
            }
            @keyframes boulderFall {
              0% { transform: translate(0, 0) rotate(0deg); opacity: 1; }
              100% { transform: translate(180px, 220px) rotate(540deg); opacity: 0.3; }
            }
            @keyframes dustCloud {
              0% { transform: translateY(0) scale(0.5); opacity: 0; }
              20% { opacity: 0.6; }
              100% { transform: translateY(-100px) scale(2); opacity: 0; }
            }
            @keyframes crackGrow {
              0% { stroke-dashoffset: 100; opacity: 0; }
              20% { opacity: 0.8; }
              100% { stroke-dashoffset: 0; opacity: 0.5; }
            }
            @keyframes treeFall {
              0% { transform: rotate(0deg); transform-origin: bottom center; }
              100% { transform: rotate(90deg); transform-origin: bottom center; opacity: 0.3; }
            }
            @keyframes slopeShift {
              0%, 100% { transform: translateX(0) translateY(0); }
              50% { transform: translateX(5px) translateY(3px); }
            }
            .debris1 { animation: slideDown 3s ease-in infinite; }
            .debris2 { animation: slideDownSlow 3.2s ease-in infinite; }
            .debris3 { animation: slideDown 2.8s ease-in infinite; }
            .boulder { animation: boulderFall 3.5s ease-in infinite; }
            .dust { animation: dustCloud 3s ease-out infinite; }
            .crack { animation: crackGrow 2.5s ease-out infinite; }
            .falling-tree { animation: treeFall 2s ease-in infinite; }
            .unstable { animation: slopeShift 0.5s ease-in-out infinite; }
          `}</style>
          
          <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#87CEEB" stopOpacity="1"/>
            <stop offset="100%" stopColor="#B0C4DE" stopOpacity="1"/>
          </linearGradient>
          
          <linearGradient id="mountainGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#8B7355" stopOpacity="1"/>
            <stop offset="100%" stopColor="#654321" stopOpacity="1"/>
          </linearGradient>
        </defs>

        {/* Sky background */}
        <rect x="0" y="0" width="1200" height="300" fill="url(#skyGrad)"/>

        {/* Distant mountains */}
        <polygon points="800,150 950,80 1100,150" fill="#696969" opacity="0.3"/>
        <polygon points="900,160 1050,90 1200,160" fill="#778899" opacity="0.3"/>

        {/* Main mountain/hillside - stable left portion */}
        <polygon points="0,280 200,100 400,80 600,100 700,250 0,300" fill="#8B7355" opacity="0.9"/>
        
        {/* Unstable slope section - middle */}
        <g className="unstable">
          <polygon points="400,80 600,100 800,150 900,250 700,250 600,100" fill="#A0826D" opacity="0.85"/>
        </g>

        {/* Stable right portion */}
        <polygon points="800,150 900,250 1200,280 1200,300 900,250" fill="#8B7355" opacity="0.9"/>

        {/* Ground/valley floor */}
        <polygon points="0,250 1200,280 1200,300 0,300" fill="#654321" opacity="0.8"/>

        {/* Slope cracks - multiple indicating instability */}
        <path className="crack" d="M 450 120 L 470 160 L 460 200" 
              stroke="#CC0000" strokeWidth="4" fill="none" strokeDasharray="100" opacity="0.7"/>
        <path className="crack" d="M 520 110 L 530 150 L 525 190" 
              stroke="#990000" strokeWidth="3" fill="none" strokeDasharray="90" 
              style={{animationDelay: "0.3s"}} opacity="0.7"/>
        <path className="crack" d="M 600 115 L 615 155 L 610 195" 
              stroke="#CC0000" strokeWidth="4" fill="none" strokeDasharray="100" 
              style={{animationDelay: "0.6s"}} opacity="0.7"/>
        <path className="crack" d="M 700 160 L 720 200 L 715 235" 
              stroke="#990000" strokeWidth="3" fill="none" strokeDasharray="80" 
              style={{animationDelay: "0.4s"}} opacity="0.6"/>
        <path className="crack" d="M 550 125 L 565 165 L 560 200" 
              stroke="#AA0000" strokeWidth="3" fill="none" strokeDasharray="85" 
              style={{animationDelay: "0.8s"}} opacity="0.6"/>

        {/* Vegetation on stable slopes */}
        <g opacity="0.7">
          <polygon points="250,140 240,120 245,135" fill="#2D5016"/>
          <polygon points="280,150 270,130 275,145" fill="#228B22"/>
          <polygon points="320,130 310,110 315,125" fill="#2D5016"/>
          <polygon points="350,140 340,120 345,135" fill="#228B22"/>
          <polygon points="180,180 170,160 175,175" fill="#2D5016"/>
          <polygon points="220,170 210,150 215,165" fill="#228B22"/>
        </g>

        {/* Falling trees from unstable area */}
        <g className="falling-tree" style={{transformOrigin: "500px 150px", animationDelay: "0s"}}>
          <rect x="495" y="120" width="10" height="30" fill="#4a3020"/>
          <polygon points="500,120 485,110 500,100 515,110" fill="#2D5016"/>
        </g>
        <g className="falling-tree" style={{transformOrigin: "650px 180px", animationDelay: "0.5s"}}>
          <rect x="645" y="150" width="10" height="30" fill="#4a3020"/>
          <polygon points="650,150 635,140 650,130 665,140" fill="#228B22"/>
        </g>

        {/* Large boulders falling */}
        <circle className="boulder" cx="480" cy="100" r="20" fill="#5C4033" opacity="0.9" style={{animationDelay: "0s"}}/>
        <circle className="boulder" cx="580" cy="110" r="25" fill="#6B4423" opacity="0.9" style={{animationDelay: "0.4s"}}/>
        <circle className="boulder" cx="520" cy="120" r="18" fill="#5C4033" opacity="0.85" style={{animationDelay: "0.8s"}}/>
        <circle className="boulder" cx="640" cy="140" r="22" fill="#6B4423" opacity="0.9" style={{animationDelay: "1.2s"}}/>
        <circle className="boulder" cx="700" cy="165" r="20" fill="#5C4033" opacity="0.85" style={{animationDelay: "1.6s"}}/>

        {/* Medium rocks and debris */}
        <rect className="debris1" x="460" y="130" width="15" height="15" fill="#8B4513" opacity="0.8" style={{animationDelay: "0.2s"}}/>
        <polygon className="debris2" points="540,125 555,125 547.5,140" fill="#A0522D" opacity="0.7" style={{animationDelay: "0.5s"}}/>
        <rect className="debris1" x="610" y="135" width="18" height="18" fill="#8B4513" opacity="0.8" style={{animationDelay: "0.9s"}}/>
        <circle className="debris3" cx="670" cy="155" r="10" fill="#A0522D" opacity="0.75" style={{animationDelay: "1.1s"}}/>
        <polygon className="debris2" points="720,175 735,175 727.5,190" fill="#654321" opacity="0.7" style={{animationDelay: "1.4s"}}/>
        <rect className="debris3" x="560" y="145" width="12" height="12" fill="#8B4513" opacity="0.7" style={{animationDelay: "0.7s"}}/>
        <circle className="debris1" cx="620" cy="150" r="8" fill="#A0522D" opacity="0.75" style={{animationDelay: "1.3s"}}/>

        {/* Small debris particles */}
        <circle className="debris3" cx="500" cy="140" r="5" fill="#D2691E" opacity="0.6" style={{animationDelay: "0.3s"}}/>
        <circle className="debris1" cx="590" cy="130" r="6" fill="#CD853F" opacity="0.6" style={{animationDelay: "0.6s"}}/>
        <circle className="debris2" cx="650" cy="160" r="5" fill="#D2691E" opacity="0.6" style={{animationDelay: "1s"}}/>
        <circle className="debris3" cx="680" cy="170" r="6" fill="#CD853F" opacity="0.6" style={{animationDelay: "1.5s"}}/>

        {/* Dust clouds at impact zones */}
        <ellipse className="dust" cx="600" cy="250" rx="60" ry="40" fill="#D3D3D3" opacity="0.5" style={{animationDelay: "0s"}}/>
        <ellipse className="dust" cx="700" cy="255" rx="70" ry="45" fill="#C0C0C0" opacity="0.5" style={{animationDelay: "0.5s"}}/>
        <ellipse className="dust" cx="800" cy="260" rx="65" ry="42" fill="#D3D3D3" opacity="0.5" style={{animationDelay: "1s"}}/>
        <ellipse className="dust" cx="650" cy="253" rx="55" ry="38" fill="#C0C0C0" opacity="0.4" style={{animationDelay: "1.5s"}}/>
        <ellipse className="dust" cx="750" cy="257" rx="60" ry="40" fill="#D3D3D3" opacity="0.4" style={{animationDelay: "0.8s"}}/>

        {/* Debris accumulation at bottom */}
        <ellipse cx="650" cy="265" rx="80" ry="20" fill="#654321" opacity="0.6"/>
        <ellipse cx="750" cy="268" rx="90" ry="18" fill="#654321" opacity="0.6"/>
        <ellipse cx="700" cy="270" rx="100" ry="22" fill="#654321" opacity="0.5"/>

        {/* Impact scars on slope */}
        <path d="M 500 180 Q 550 200 600 190" stroke="#4a3020" strokeWidth="3" fill="none" opacity="0.4"/>
        <path d="M 620 200 Q 680 220 740 210" stroke="#4a3020" strokeWidth="3" fill="none" opacity="0.4"/>
        <path d="M 580 195 Q 640 215 700 205" stroke="#3a2010" strokeWidth="2" fill="none" opacity="0.3"/>
      </svg>
    </div>
  )
}