"use client"

export default function TornadoAnimation() {
  return (
    <svg viewBox="0 0 800 400" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="stormSky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#0a0a15" />
          <stop offset="30%" stopColor="#1a1a28" />
          <stop offset="70%" stopColor="#2a2a38" />
          <stop offset="100%" stopColor="#3a3a48" />
        </linearGradient>
        <linearGradient id="greenishTint" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1a1f1a" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#2a3528" stopOpacity="0.5" />
        </linearGradient>
        <linearGradient id="tornadoBody" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#6a6a70" stopOpacity="0.3" />
          <stop offset="20%" stopColor="#5a5a60" stopOpacity="0.5" />
          <stop offset="50%" stopColor="#4a4a50" stopOpacity="0.7" />
          <stop offset="80%" stopColor="#3a3a40" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#2a2520" stopOpacity="0.95" />
        </linearGradient>
        <linearGradient id="tornadoCondensation" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#e0e0e8" stopOpacity="0.8" />
          <stop offset="40%" stopColor="#c0c0d0" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#8a8a90" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="dustCloud" cx="50%" cy="50%">
          <stop offset="0%" stopColor="#8a7a6a" stopOpacity="0.9" />
          <stop offset="50%" stopColor="#6a5a4a" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#4a3a2a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="rainCurtain" cx="50%" cy="0%">
          <stop offset="0%" stopColor="#8a8a90" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#4a4a50" stopOpacity="0" />
        </radialGradient>
        <filter id="blur">
          <feGaussianBlur stdDeviation="2" />
        </filter>
        <filter id="strongBlur">
          <feGaussianBlur stdDeviation="4" />
        </filter>
        <filter id="glow">
          <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <filter id="noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" />
          <feColorMatrix type="saturate" values="0"/>
          <feBlend in="SourceGraphic" mode="multiply"/>
        </filter>
        <style>{`
          @keyframes spinClockwise {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          @keyframes spinCounter {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(-360deg); }
          }
          @keyframes violentSway {
            0% { transform: translate(-15px, 0) skewX(-3deg); }
            25% { transform: translate(18px, -5px) skewX(4deg); }
            50% { transform: translate(-12px, 2px) skewX(-3.5deg); }
            75% { transform: translate(16px, -3px) skewX(4.5deg); }
            100% { transform: translate(-15px, 0) skewX(-3deg); }
          }
          @keyframes debrisSwirl {
            0% { transform: translate(0, 0) rotate(0deg) scale(0.4); opacity: 0; }
            10% { opacity: 1; }
            90% { opacity: 0.6; }
            100% { transform: translate(var(--tx), var(--ty)) rotate(var(--rot)) scale(1.2); opacity: 0; }
          }
          @keyframes lightningStrike {
            0%, 90%, 100% { opacity: 0; }
            91%, 92.5%, 94% { opacity: 1; }
          }
          @keyframes dustBillowUp {
            0% { transform: translate(0, 0) scale(1) rotate(0deg); opacity: 0.8; }
            100% { transform: translate(var(--dx), -200px) scale(4) rotate(var(--drot)); opacity: 0; }
          }
          @keyframes groundShake {
            0%, 100% { transform: translateY(0) translateX(0); }
            20% { transform: translateY(-0.5px) translateX(0.5px); }
            40% { transform: translateY(0.5px) translateX(-0.5px); }
            60% { transform: translateY(-0.5px) translateX(0.3px); }
            80% { transform: translateY(0.5px) translateX(-0.3px); }
          }
          @keyframes rainFall {
            0% { transform: translateY(0) translateX(0); opacity: 0.6; }
            100% { transform: translateY(400px) translateX(var(--wind)); opacity: 0; }
          }
          @keyframes cloudDrift {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50px); }
          }
          @keyframes wallOfCloud {
            0%, 100% { transform: translateX(0) scaleX(1); }
            50% { transform: translateX(-30px) scaleX(1.1); }
          }
          
          .tornado-layer1 { animation: spinCounter 1.8s linear infinite, violentSway 4.5s ease-in-out infinite; }
          .tornado-layer2 { animation: spinClockwise 1.4s linear infinite, violentSway 4s ease-in-out infinite; }
          .tornado-layer3 { animation: spinCounter 1s linear infinite, violentSway 3.5s ease-in-out infinite; }
          .tornado-layer4 { animation: spinClockwise 0.7s linear infinite, violentSway 3s ease-in-out infinite; }
          .debris-item { animation: debrisSwirl 3.5s ease-out infinite; }
          .lightning { animation: lightningStrike 5s ease-in-out infinite; }
          .dust { animation: dustBillowUp 6s ease-out infinite; }
          .ground { animation: groundShake 0.4s ease-in-out infinite; }
          .rain { animation: rainFall linear infinite; }
          .cloud-layer { animation: cloudDrift 20s linear infinite; }
          .wall-cloud { animation: wallOfCloud 8s ease-in-out infinite; }
        `}</style>
      </defs>

      {/* Dark stormy sky with greenish tint */}
      <rect width="800" height="400" fill="url(#stormSky)" />
      <rect width="800" height="400" fill="url(#greenishTint)" />
      
      {/* Wall cloud formation */}
      <ellipse className="wall-cloud" cx="400" cy="40" rx="280" ry="60" fill="#1a1a25" opacity="0.85" filter="url(#strongBlur)" />
      <ellipse className="wall-cloud" cx="400" cy="50" rx="250" ry="50" fill="#2a2a35" opacity="0.7" filter="url(#blur)" style={{animationDelay: '2s'}} />

      {/* Heavy storm clouds - layered */}
      <g className="cloud-layer" style={{animationDelay: '0s'}}>
        <ellipse cx="150" cy="70" rx="160" ry="45" fill="#1a1a25" opacity="0.75" filter="url(#blur)" />
        <ellipse cx="200" cy="55" rx="140" ry="38" fill="#2a2a35" opacity="0.65" filter="url(#blur)" />
      </g>
      <g className="cloud-layer" style={{animationDelay: '10s'}}>
        <ellipse cx="550" cy="65" rx="170" ry="48" fill="#15151f" opacity="0.8" filter="url(#blur)" />
        <ellipse cx="600" cy="50" rx="145" ry="40" fill="#2a2a35" opacity="0.7" filter="url(#blur)" />
      </g>
      <g className="cloud-layer" style={{animationDelay: '5s'}}>
        <ellipse cx="700" cy="80" rx="130" ry="42" fill="#1a1a25" opacity="0.7" filter="url(#blur)" />
      </g>

      {/* Rain curtains */}
      <ellipse cx="200" cy="0" rx="120" ry="300" fill="url(#rainCurtain)" opacity="0.5" filter="url(#blur)" />
      <ellipse cx="500" cy="0" rx="140" ry="320" fill="url(#rainCurtain)" opacity="0.6" filter="url(#blur)" />
      <ellipse cx="650" cy="0" rx="100" ry="280" fill="url(#rainCurtain)" opacity="0.4" filter="url(#blur)" />

      {/* Rain streaks */}
      {[...Array(30)].map((_, i) => (
        <line
          key={`rain${i}`}
          className="rain"
          x1={50 + i * 25}
          y1="-20"
          x2={45 + i * 25}
          y2="20"
          stroke="#6a6a75"
          strokeWidth="0.5"
          opacity="0.4"
          style={{
            animationDuration: `${0.6 + Math.random() * 0.4}s`,
            animationDelay: `${Math.random() * 2}s`,
            ['--wind' as any]: `${-40 + Math.random() * 10}px`
          }}
        />
      ))}

      {/* Lightning bolts - more realistic jagged paths */}
      <path className="lightning" d="M 165 45 L 158 85 L 168 85 L 162 115 L 172 115 L 165 155 L 175 155 L 168 185" 
            stroke="#ffffff" strokeWidth="2.5" fill="none" filter="url(#glow)" style={{animationDelay: '0s'}} />
      <path className="lightning" d="M 165 45 L 158 85 L 168 85 L 162 115 L 172 115 L 165 155 L 175 155 L 168 185" 
            stroke="#e0e0ff" strokeWidth="5" fill="none" opacity="0.4" filter="url(#glow)" style={{animationDelay: '0s'}} />
      
      <path className="lightning" d="M 615 35 L 610 75 L 620 75 L 612 105 L 625 105 L 618 140" 
            stroke="#ffffff" strokeWidth="2" fill="none" filter="url(#glow)" style={{animationDelay: '2.5s'}} />
      <path className="lightning" d="M 615 35 L 610 75 L 620 75 L 612 105 L 625 105 L 618 140" 
            stroke="#d0d0ff" strokeWidth="4" fill="none" opacity="0.4" filter="url(#glow)" style={{animationDelay: '2.5s'}} />

      {/* Ground with shaking effect */}
      <g className="ground">
        <rect y="340" width="800" height="60" fill="#2a2318" opacity="0.9" />
        <ellipse cx="400" cy="340" rx="700" ry="40" fill="#1a1410" opacity="0.7" />
        <ellipse cx="400" cy="342" rx="650" ry="35" fill="#0a0a08" opacity="0.5" />
      </g>

      {/* Buildings being destroyed with more detail */}
      <g className="ground">
        {/* Left building */}
        <rect x="115" y="275" width="42" height="65" fill="#3a3a3a" opacity="0.8" />
        <rect x="118" y="278" width="8" height="9" fill="#5a5a3a" opacity="0.6" />
        <rect x="130" y="278" width="8" height="9" fill="#5a5a3a" opacity="0.6" />
        <rect x="142" y="278" width="8" height="9" fill="#5a5a3a" opacity="0.6" />
        <rect x="118" y="290" width="8" height="9" fill="#5a5a3a" opacity="0.6" />
        <rect x="130" y="290" width="8" height="9" fill="#5a5a3a" opacity="0.6" />
        <rect x="142" y="290" width="8" height="9" fill="#5a5a3a" opacity="0.6" />
        <polygon points="115,275 136,265 157,275" fill="#2a2a2a" opacity="0.7" />
        
        {/* Middle building */}
        <rect x="245" y="285" width="48" height="55" fill="#4a4a4a" opacity="0.8" />
        <rect x="250" y="290" width="9" height="10" fill="#6a6a4a" opacity="0.6" />
        <rect x="265" y="290" width="9" height="10" fill="#6a6a4a" opacity="0.6" />
        <rect x="280" y="290" width="9" height="10" fill="#6a6a4a" opacity="0.6" />
        <rect x="250" y="305" width="9" height="10" fill="#6a6a4a" opacity="0.6" />
        <rect x="265" y="305" width="9" height="10" fill="#6a6a4a" opacity="0.6" />
        <rect x="280" y="305" width="9" height="10" fill="#6a6a4a" opacity="0.6" />
        
        {/* Right building */}
        <rect x="595" y="280" width="45" height="60" fill="#3a3a3a" opacity="0.8" />
        <rect x="600" y="285" width="8" height="9" fill="#5a5a3a" opacity="0.6" />
        <rect x="613" y="285" width="8" height="9" fill="#5a5a3a" opacity="0.6" />
        <rect x="626" y="285" width="8" height="9" fill="#5a5a3a" opacity="0.6" />
        <rect x="600" y="298" width="8" height="9" fill="#5a5a3a" opacity="0.6" />
        <rect x="613" y="298" width="8" height="9" fill="#5a5a3a" opacity="0.6" />
        <rect x="626" y="298" width="8" height="9" fill="#5a5a3a" opacity="0.6" />
      </g>

      {/* Condensation funnel at top */}
      <ellipse cx="400" cy="65" rx="45" ry="25" fill="url(#tornadoCondensation)" opacity="0.9" filter="url(#blur)" />
      <ellipse cx="400" cy="72" rx="48" ry="22" fill="url(#tornadoCondensation)" opacity="0.7" filter="url(#blur)" />

      {/* Tornado funnel - multiple rotating layers with realistic taper */}
      <g className="tornado-layer1" style={{transformOrigin: '400px 240px'}}>
        <path d="M 365 65 Q 330 110 310 165 Q 295 220 305 275 Q 320 320 400 360 Q 480 320 495 275 Q 505 220 490 165 Q 470 110 435 65 Z"
              fill="url(#tornadoBody)" opacity="0.35" filter="url(#blur)" />
      </g>

      <g className="tornado-layer2" style={{transformOrigin: '400px 240px'}}>
        <path d="M 372 68 Q 340 115 322 168 Q 308 222 317 275 Q 330 318 400 356 Q 470 318 483 275 Q 492 222 478 168 Q 460 115 428 68 Z"
              fill="url(#tornadoBody)" opacity="0.5" filter="url(#blur)" />
      </g>

      <g className="tornado-layer3" style={{transformOrigin: '400px 240px'}}>
        <path d="M 378 72 Q 348 118 332 170 Q 320 223 328 275 Q 340 316 400 352 Q 460 316 472 275 Q 480 223 468 170 Q 452 118 422 72 Z"
              fill="url(#tornadoBody)" opacity="0.7" filter="url(#blur)" />
      </g>

      <g className="tornado-layer4" style={{transformOrigin: '400px 240px'}}>
        <path d="M 383 78 Q 355 122 340 172 Q 330 224 337 275 Q 348 314 400 348 Q 452 314 463 275 Q 470 224 460 172 Q 445 122 417 78 Z"
              fill="url(#tornadoBody)" opacity="0.88" filter="url(#blur)" />
      </g>

      {/* Dust debris cloud at base */}
      {[0, 1.5, 3, 4.5].map((delay, i) => {
        const offset = (i % 2 === 0 ? 1 : -1) * (25 + Math.random() * 35);
        const rotation = (i % 2 === 0 ? 45 : -45) + Math.random() * 30;
        return (
          <ellipse
            key={`dust${i}`}
            className="dust"
            cx="400"
            cy="340"
            rx={70 + Math.random() * 40}
            ry={30 + Math.random() * 20}
            fill="url(#dustCloud)"
            filter="url(#strongBlur)"
            style={{
              animationDelay: `${delay}s`,
              ['--dx' as any]: `${offset}px`,
              ['--drot' as any]: `${rotation}deg`
            }}
          />
        );
      })}

      {/* Flying debris - varied sizes and types */}
      {[
        { x: 65, y: -190, rot: 920, delay: 0, size: 14 },
        { x: -75, y: -230, rot: -1350, delay: 0.5, size: 18 },
        { x: 110, y: -170, rot: 760, delay: 1, size: 12 },
        { x: -55, y: -210, rot: -980, delay: 1.5, size: 15 },
        { x: 85, y: -195, rot: 1180, delay: 2, size: 13 },
        { x: -90, y: -175, rot: -1120, delay: 2.5, size: 16 },
        { x: 45, y: -220, rot: 850, delay: 3, size: 11 },
        { x: -65, y: -185, rot: -1050, delay: 0.8, size: 14 }
      ].map((d, i) => (
        <rect
          key={`debris${i}`}
          className="debris-item"
          x="392"
          y="310"
          width={d.size}
          height={d.size * 0.7}
          fill={i % 4 === 0 ? "#6a4a3a" : i % 4 === 1 ? "#8a6a5a" : i % 4 === 2 ? "#5a3a2a" : "#7a5a4a"}
          opacity="0.85"
          style={{
            animationDelay: `${d.delay}s`,
            ['--tx' as any]: `${d.x}px`,
            ['--ty' as any]: `${d.y}px`,
            ['--rot' as any]: `${d.rot}deg`
          }}
        />
      ))}

      {/* Vehicles being lifted */}
      <g className="debris-item" style={{animationDelay: '0.4s', ['--tx' as any]: '75px', ['--ty' as any]: '-215px', ['--rot' as any]: '940deg'}}>
        <rect x="383" y="315" width="34" height="16" fill="#6a4a3a" rx="2" />
        <rect x="388" y="309" width="24" height="9" fill="#4a3a2a" />
        <circle cx="392" cy="331" r="3" fill="#2a2a2a" />
        <circle cx="410" cy="331" r="3" fill="#2a2a2a" />
      </g>

      <g className="debris-item" style={{animationDelay: '1.6s', ['--tx' as any]: '-85px', ['--ty' as any]: '-205px', ['--rot' as any]: '-1280deg'}}>
        <rect x="393" y="318" width="30" height="15" fill="#5a5a6a" rx="2" />
        <rect x="396" y="312" width="24" height="9" fill="#4a4a5a" />
        <circle cx="399" cy="333" r="3" fill="#2a2a2a" />
        <circle cx="417" cy="333" r="3" fill="#2a2a2a" />
      </g>

      {/* Trees uprooted */}
      <g className="debris-item" style={{animationDelay: '0.9s', ['--tx' as any]: '-72px', ['--ty' as any]: '-192px', ['--rot' as any]: '-780deg'}}>
        <rect x="394" y="310" width="5" height="22" fill="#3a2a1a" />
        <ellipse cx="396.5" cy="306" rx="10" ry="12" fill="#4a5a3a" opacity="0.8" />
        <ellipse cx="396.5" cy="303" rx="8" ry="9" fill="#3a4a2a" opacity="0.7" />
      </g>

      <g className="debris-item" style={{animationDelay: '2.2s', ['--tx' as any]: '88px', ['--ty' as any]: '-208px', ['--rot' as any]: '1050deg'}}>
        <rect x="396" y="312" width="4" height="20" fill="#3a2a1a" />
        <ellipse cx="398" cy="308" rx="9" ry="11" fill="#5a6a4a" opacity="0.8" />
      </g>

      {/* Roof shingles */}
      <g className="debris-item" style={{animationDelay: '1.2s', ['--tx' as any]: '52px', ['--ty' as any]: '-180px', ['--rot' as any]: '680deg'}}>
        <rect x="392" y="315" width="18" height="8" fill="#8a5a4a" rx="1" />
      </g>

      <g className="debris-item" style={{animationDelay: '2.8s', ['--tx' as any]: '-48px', ['--ty' as any]: '-198px', ['--rot' as any]: '-920deg'}}>
        <rect x="395" y="318" width="16" height="7" fill="#7a4a3a" rx="1" />
      </g>

      {/* Subtle texture overlay on tornado */}
      <g opacity="0.15" filter="url(#noise)">
        <ellipse cx="400" cy="200" rx="80" ry="150" fill="#ffffff" />
      </g>

      {/* Rotating debris field visualization */}
      <g opacity="0.2">
        {[...Array(12)].map((_, i) => {
          const angle = (i * 30) * (Math.PI / 180);
          const radius = 60 + (i % 3) * 25;
          const x = 400 + Math.cos(angle) * radius;
          const y = 200 + Math.sin(angle) * radius * 1.5;
          return (
            <circle key={`swirl${i}`} cx={x} cy={y} r="2" fill="#9a8a7a" opacity="0.6" />
          );
        })}
      </g>
    </svg>
  )
}