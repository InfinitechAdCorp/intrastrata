"use client"

export default function VolcanicEruption() {
  return (
    <svg viewBox="0 0 800 400" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="skyEruption" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#3d4a5c" />
          <stop offset="50%" stopColor="#5a6778" />
          <stop offset="100%" stopColor="#7a8898" />
        </linearGradient>
        <linearGradient id="volcanoSlope" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#4a4a4a" />
          <stop offset="50%" stopColor="#3a3a3a" />
          <stop offset="100%" stopColor="#2a2a2a" />
        </linearGradient>
        <radialGradient id="lavaGlow" cx="50%" cy="50%">
          <stop offset="0%" stopColor="#ff5a00" stopOpacity="1" />
          <stop offset="60%" stopColor="#cc3300" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#8a2000" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="ashCloud" cx="50%" cy="50%">
          <stop offset="0%" stopColor="#6a6560" stopOpacity="0.8" />
          <stop offset="50%" stopColor="#4a4540" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#3a3530" stopOpacity="0" />
        </radialGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <filter id="softBlur">
          <feGaussianBlur stdDeviation="1.5" />
        </filter>
        <style>{`
          @keyframes ashRise {
            0% { transform: translateY(0) scale(1); opacity: 0; }
            15% { opacity: 0.7; }
            100% { transform: translateY(-320px) scale(3.5); opacity: 0; }
          }
          @keyframes plumeExpand {
            0% { transform: translateY(0) scale(0.8); opacity: 0; }
            20% { opacity: 0.8; }
            100% { transform: translateY(-280px) scale(4); opacity: 0; }
          }
          @keyframes lavaSpurt {
            0% { transform: translateY(0) scale(1); opacity: 1; }
            100% { transform: translateY(-80px) scale(0.5); opacity: 0; }
          }
          @keyframes rockFall {
            0% { transform: translate(0, 0) rotate(0deg); opacity: 0; }
            10% { opacity: 1; }
            100% { transform: translate(var(--fall-x), var(--fall-y)) rotate(540deg); opacity: 0; }
          }
          @keyframes emberRise {
            0% { transform: translate(0, 0); opacity: 1; }
            100% { transform: translate(var(--drift-x), -180px); opacity: 0; }
          }
          @keyframes craterGlow {
            0%, 100% { opacity: 0.8; }
            50% { opacity: 1; }
          }
          @keyframes ashDrift1 {
            0% { transform: translate(0, 0) scale(1); opacity: 0; }
            20% { opacity: 0.6; }
            100% { transform: translate(180px, -240px) scale(3.2); opacity: 0; }
          }
          @keyframes ashDrift2 {
            0% { transform: translate(0, 0) scale(1); opacity: 0; }
            20% { opacity: 0.6; }
            100% { transform: translate(-200px, -260px) scale(3); opacity: 0; }
          }
          
          .ash-plume { animation: ashRise 10s ease-out infinite; }
          .plume-main { animation: plumeExpand 12s ease-out infinite; }
          .lava-drop { animation: lavaSpurt 1.8s ease-out infinite; }
          .rock-particle { animation: rockFall 2.5s ease-in infinite; }
          .ember-particle { animation: emberRise 5s ease-out infinite; }
          .crater-light { animation: craterGlow 1.5s ease-in-out infinite; }
          .ash-drift-r { animation: ashDrift1 11s ease-out infinite; }
          .ash-drift-l { animation: ashDrift2 11s ease-out infinite; }
        `}</style>
      </defs>

      {/* Sky during eruption */}
      <rect x="0" y="0" width="800" height="400" fill="url(#skyEruption)" />
      
      {/* Atmospheric haze from ash */}
      <rect x="0" y="0" width="800" height="150" fill="#4a4540" opacity="0.25" />

      {/* Perfect cone shape - Mayon's signature */}
      <path d="M 150 400 L 380 150 L 400 130 L 420 150 L 650 400 Z" fill="url(#volcanoSlope)" />
      
      {/* Summit crater detail */}
      <ellipse cx="400" cy="140" rx="18" ry="8" fill="#1a1a1a" />
      
      {/* Volcanic slope texture */}
      <g opacity="0.15">
        {[...Array(50)].map((_, i) => {
          const x = 200 + Math.random() * 400;
          const y = 180 + Math.random() * 210;
          return <ellipse key={i} cx={x} cy={y} rx={Math.random() * 2 + 0.5} ry={Math.random() * 1 + 0.3} fill="#1a1a1a" />;
        })}
      </g>

      {/* Lava glow at crater */}
      <ellipse className="crater-light" cx="400" cy="140" rx="14" ry="6" fill="#ff4500" opacity="0.9" filter="url(#glow)" />
      <ellipse className="crater-light" cx="400" cy="140" rx="10" ry="4" fill="#ff6a00" filter="url(#glow)" />

      {/* Main eruption plume - towering vertical column */}
      <ellipse className="plume-main" cx="400" cy="135" rx="45" ry="70" fill="url(#ashCloud)" filter="url(#softBlur)" style={{animationDelay: '0s'}} />
      <ellipse className="plume-main" cx="400" cy="135" rx="40" ry="65" fill="#5a5550" opacity="0.6" filter="url(#softBlur)" style={{animationDelay: '0.8s'}} />
      <ellipse className="plume-main" cx="400" cy="135" rx="42" ry="68" fill="url(#ashCloud)" filter="url(#softBlur)" style={{animationDelay: '1.6s'}} />

      {/* Ash clouds billowing outward */}
      <ellipse className="ash-drift-r" cx="400" cy="140" rx="55" ry="40" fill="url(#ashCloud)" filter="url(#softBlur)" style={{animationDelay: '0.5s'}} />
      <ellipse className="ash-drift-l" cx="400" cy="140" rx="50" ry="38" fill="#4a4540" opacity="0.6" filter="url(#softBlur)" style={{animationDelay: '1.5s'}} />
      <ellipse className="ash-drift-r" cx="400" cy="140" rx="52" ry="42" fill="url(#ashCloud)" filter="url(#softBlur)" style={{animationDelay: '2.5s'}} />

      {/* Rising ash plumes */}
      {[0, 1.2, 2.4, 3.6, 4.8, 6, 7.2].map((delay, i) => {
        const xOffset = (i % 2 === 0 ? 1 : -1) * (Math.random() * 15);
        return (
          <ellipse
            key={i}
            className="ash-plume"
            cx={400 + xOffset}
            cy="138"
            rx={Math.random() * 15 + 35}
            ry={Math.random() * 15 + 45}
            fill="url(#ashCloud)"
            filter="url(#softBlur)"
            style={{animationDelay: `${delay}s`}}
          />
        );
      })}

      {/* Lava fountaining from crater */}
      {[...Array(12)].map((_, i) => {
        const angle = -90 + (i - 6) * 8;
        const delay = Math.random() * 1.8;
        const angleRad = (angle * Math.PI) / 180;
        return (
          <circle
            key={`lava-${i}`}
            className="lava-drop"
            cx={400 + Math.sin(angleRad) * 3}
            cy={140 + Math.cos(angleRad) * 3}
            r={Math.random() * 2 + 1.5}
            fill={i % 2 === 0 ? "#ff5a00" : "#ff7a20"}
            filter="url(#glow)"
            style={{animationDelay: `${delay}s`}}
          />
        );
      })}

      {/* Ejected volcanic rocks */}
      {[
        { x: -60, y: -90, delay: 0 },
        { x: 70, y: -95, delay: 0.4 },
        { x: -45, y: -85, delay: 0.8 },
        { x: 55, y: -100, delay: 1.2 },
        { x: -70, y: -80, delay: 1.6 },
        { x: 65, y: -88, delay: 2.0 }
      ].map((rock, i) => (
        <ellipse
          key={`rock-${i}`}
          className="rock-particle"
          cx="400"
          cy="140"
          rx={Math.random() * 3 + 2}
          ry={Math.random() * 2 + 1.5}
          fill="#2a2a2a"
          style={{
            animationDelay: `${rock.delay}s`,
            ['--fall-x' as any]: `${rock.x}px`,
            ['--fall-y' as any]: `${rock.y}px`
          }}
        />
      ))}

      {/* Glowing embers and ash particles */}
      {[...Array(30)].map((_, i) => {
        const x = 380 + Math.random() * 40;
        const y = 145 + Math.random() * 50;
        const delay = Math.random() * 5;
        const drift = (Math.random() - 0.5) * 60;
        return (
          <circle
            key={`ember-${i}`}
            className="ember-particle"
            cx={x}
            cy={y}
            r={Math.random() * 1 + 0.4}
            fill={i % 4 === 0 ? "#ff6a00" : i % 4 === 1 ? "#ff8a30" : i % 4 === 2 ? "#6a6560" : "#8a8580"}
            opacity={i % 4 < 2 ? 0.9 : 0.6}
            filter={i % 4 < 2 ? "url(#glow)" : undefined}
            style={{
              animationDelay: `${delay}s`,
              ['--drift-x' as any]: `${drift}px`
            }}
          />
        );
      })}

      {/* Foreground landscape */}
      <rect x="0" y="370" width="800" height="30" fill="#3a3530" opacity="0.8" />
      
      {/* Vegetation silhouettes */}
      <g opacity="0.4">
        <rect x="50" y="355" width="2" height="15" fill="#2a2a2a" />
        <rect x="120" y="360" width="2" height="12" fill="#2a2a2a" />
        <rect x="180" y="358" width="2" height="14" fill="#2a2a2a" />
        <rect x="620" y="357" width="2" height="13" fill="#2a2a2a" />
        <rect x="680" y="360" width="2" height="11" fill="#2a2a2a" />
        <rect x="740" y="356" width="2" height="15" fill="#2a2a2a" />
      </g>

      {/* Ash fallout on ground */}
      <g opacity="0.25">
        {[...Array(60)].map((_, i) => {
          const x = i * 13 + Math.random() * 10;
          const y = 372 + Math.random() * 25;
          return <circle key={`ash-ground-${i}`} cx={x} cy={y} r={Math.random() * 0.8 + 0.3} fill="#5a5550" />;
        })}
      </g>
    </svg>
  )
}