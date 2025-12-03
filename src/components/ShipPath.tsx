import { useEffect, useState, useRef } from "react";

interface ShipPathProps {
  isVisible: boolean;
  memoryIndex: number;
}

const ShipPath = ({ isVisible, memoryIndex }: ShipPathProps) => {
  const [shipPosition, setShipPosition] = useState(0);
  const [sparkles, setSparkles] = useState<{ id: number; left: number; delay: number }[]>([]);
  const pathRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isVisible) {
      // Animate ship across the path
      const timer = setTimeout(() => {
        setShipPosition(100);
      }, 300);

      // Create sparkles
      const newSparkles = Array.from({ length: 8 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 2,
      }));
      setSparkles(newSparkles);

      return () => clearTimeout(timer);
    } else {
      setShipPosition(0);
    }
  }, [isVisible]);

  return (
    <div className="ship-path-container">
      {/* Glowing path */}
      <div className="ship-path" ref={pathRef}>
        {/* Sparkles along the path */}
        {sparkles.map((sparkle) => (
          <div
            key={sparkle.id}
            className="absolute w-2 h-2 rounded-full animate-sparkle"
            style={{
              left: `${sparkle.left}%`,
              top: '50%',
              transform: 'translateY(-50%)',
              background: 'hsl(var(--memory-pink))',
              boxShadow: '0 0 10px hsl(var(--memory-pink)), 0 0 20px hsl(var(--memory-accent))',
              animationDelay: `${sparkle.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Ship */}
      <div
        className="ship-wrapper animate-ship-bob"
        style={{ 
          left: `${shipPosition}%`,
          transition: `left ${0.8 + (memoryIndex * 0.4)}s cubic-bezier(0.4, 0, 0.2, 1)`
        }}
      >
        <svg
          width="80"
          height="60"
          viewBox="0 0 80 60"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-2xl"
          style={{ filter: 'drop-shadow(0 0 20px hsl(var(--memory-pink) / 0.5))' }}
        >
          {/* Ship glow */}
          <defs>
            <linearGradient id={`shipGradient-${memoryIndex}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(var(--primary))" />
              <stop offset="50%" stopColor="hsl(var(--memory-pink))" />
              <stop offset="100%" stopColor="hsl(var(--accent))" />
            </linearGradient>
            <filter id={`glow-${memoryIndex}`} x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="3" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          
          {/* Hull */}
          <path
            d="M10 40 L20 50 L60 50 L70 40 L65 40 L60 47 L20 47 L15 40 Z"
            fill={`url(#shipGradient-${memoryIndex})`}
            filter={`url(#glow-${memoryIndex})`}
          />
          
          {/* Deck */}
          <rect
            x="25"
            y="32"
            width="30"
            height="12"
            rx="3"
            fill="hsl(var(--card))"
            stroke="hsl(var(--memory-pink))"
            strokeWidth="1"
          />
          
          {/* Mast */}
          <rect 
            x="38" 
            y="10" 
            width="4" 
            height="25" 
            fill="hsl(var(--muted-foreground))"
            rx="2"
          />
          
          {/* Sail */}
          <path
            d="M42 12 L42 32 L62 26 Z"
            fill="hsl(var(--card))"
            stroke={`url(#shipGradient-${memoryIndex})`}
            strokeWidth="2"
          />
          
          {/* Flag */}
          <path
            d="M40 10 L40 18 L52 14 Z"
            fill="hsl(var(--memory-pink))"
            filter={`url(#glow-${memoryIndex})`}
          />
          
          {/* Windows */}
          <circle cx="35" cy="38" r="3" fill="hsl(var(--primary))" opacity="0.8" />
          <circle cx="45" cy="38" r="3" fill="hsl(var(--memory-pink))" opacity="0.8" />
          
          {/* Wave underneath */}
          <path
            d="M0 55 Q15 52 30 55 T60 55 T80 55"
            stroke="hsl(var(--memory-pink))"
            strokeWidth="2"
            fill="none"
            opacity="0.6"
            className="animate-shimmer"
          />
        </svg>
      </div>

      {/* Journey indicator */}
      <div className="absolute left-1/2 -translate-x-1/2 -bottom-2 flex items-center gap-2">
        <div 
          className="px-4 py-1.5 rounded-full text-xs font-medium"
          style={{
            background: 'var(--gradient-hero)',
            boxShadow: 'var(--shadow-soft)',
            color: 'hsl(var(--primary-foreground))',
          }}
        >
          Continue the Journey →
        </div>
      </div>
    </div>
  );
};

export default ShipPath;
