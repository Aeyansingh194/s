import { useRef, useEffect, useState } from "react";
import { Memory } from "@/data/memories";
import WaveText from "./WaveText";
import ShipPath from "./ShipPath";

interface MemorySectionProps {
  memory: Memory;
  index: number;
  isActive: boolean;
  highlightedWords: string[];
  currentLineIndex: number;
  isLast: boolean;
}

const MemorySection = ({ 
  memory, 
  index, 
  isActive,
  highlightedWords,
  currentLineIndex,
  isLast
}: MemorySectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (!hasAnimated) {
            setHasAnimated(true);
          }
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  const lines = memory.text.split('\n').filter(line => line.trim());

  // Generate floating particles
  const particles = Array.from({ length: 6 }, (_, i) => ({
    id: i,
    size: Math.random() * 6 + 2,
    left: Math.random() * 100,
    top: Math.random() * 100,
    delay: Math.random() * 4,
  }));

  return (
    <>
      <section
        ref={sectionRef}
        id={`memory-${memory.id}`}
        className="memory-section relative"
        aria-label={`Memory ${memory.id}: ${memory.title}`}
      >
        {/* Ambient background effects */}
        <div 
          className="absolute inset-0 pointer-events-none overflow-hidden"
          aria-hidden="true"
        >
          {/* Main gradient orb */}
          <div 
            className="absolute top-1/3 left-1/4 w-[500px] h-[500px] rounded-full opacity-20 blur-3xl"
            style={{ 
              background: 'radial-gradient(circle, hsl(var(--memory-pink)) 0%, transparent 70%)',
            }}
          />
          {/* Secondary orb */}
          <div 
            className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full opacity-15 blur-3xl"
            style={{ 
              background: 'radial-gradient(circle, hsl(var(--primary)) 0%, transparent 70%)',
            }}
          />
          
          {/* Floating particles */}
          {particles.map((particle) => (
            <div
              key={particle.id}
              className="particle"
              style={{
                width: particle.size,
                height: particle.size,
                left: `${particle.left}%`,
                top: `${particle.top}%`,
                animationDelay: `${particle.delay}s`,
                opacity: 0.4,
              }}
            />
          ))}
        </div>

        <article 
          className={`memory-card card-entrance ${hasAnimated ? 'visible' : ''}`}
          style={{ animationDelay: `${index * 50}ms` }}
        >
          {/* Corner decorations */}
          <div className="absolute top-4 right-4 w-20 h-20 opacity-10">
            <svg viewBox="0 0 80 80" fill="none">
              <circle cx="40" cy="40" r="35" stroke="url(#corner-gradient)" strokeWidth="2" strokeDasharray="8 4" />
              <defs>
                <linearGradient id="corner-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="hsl(var(--primary))" />
                  <stop offset="100%" stopColor="hsl(var(--memory-pink))" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Title with emoji */}
          <h2 className="memory-title pr-16">
            {memory.title} {memory.emoji}
          </h2>

          {/* Memory text with wave animation */}
          <div className="memory-text space-y-5">
            {lines.map((line, lineIndex) => (
              <p 
                key={lineIndex} 
                className="leading-relaxed"
              >
                <WaveText
                  text={line}
                  highlightedWords={isActive ? highlightedWords : []}
                  isCurrentLine={isActive && currentLineIndex === lineIndex}
                  lineIndex={lineIndex}
                />
              </p>
            ))}
          </div>

          {/* Decorative bottom element */}
          <div className="mt-10 flex justify-center">
            <div className="flex gap-3 items-center">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="rounded-full transition-all duration-300"
                  style={{
                    width: i === 2 ? '12px' : '8px',
                    height: i === 2 ? '12px' : '8px',
                    background: i === 2 ? 'var(--gradient-hero)' : 'hsl(var(--memory-pink) / 0.3)',
                    boxShadow: i === 2 ? 'var(--shadow-soft)' : 'none',
                  }}
                />
              ))}
            </div>
          </div>
        </article>
      </section>

      {/* Ship path between memories */}
      {!isLast && (
        <div className="px-4 md:px-8 max-w-2xl mx-auto">
          <ShipPath isVisible={isVisible} memoryIndex={index} />
        </div>
      )}
    </>
  );
};

export default MemorySection;
