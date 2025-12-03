import { useEffect, useState } from "react";
import { ChevronDown, Heart, Sparkles } from "lucide-react";

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setIsVisible(true);
    
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollToFirstMemory = () => {
    const firstMemory = document.getElementById('memory-1');
    if (firstMemory) {
      firstMemory.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Floating hearts
  const hearts = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    size: Math.random() * 20 + 10,
    left: Math.random() * 100,
    delay: Math.random() * 5,
    duration: Math.random() * 3 + 4,
  }));

  return (
    <header className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden px-4">
      {/* Animated background gradients */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 80% 50% at 50% 0%, hsl(var(--memory-pink) / 0.15) 0%, transparent 50%),
            radial-gradient(ellipse 60% 40% at 70% 100%, hsl(var(--primary) / 0.1) 0%, transparent 50%),
            radial-gradient(ellipse 40% 30% at 20% 50%, hsl(var(--accent) / 0.08) 0%, transparent 50%)
          `,
        }}
      />

      {/* Floating hearts background */}
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute pointer-events-none opacity-20"
          style={{
            left: `${heart.left}%`,
            top: '100%',
            animation: `float-up ${heart.duration}s ease-in-out infinite`,
            animationDelay: `${heart.delay}s`,
          }}
        >
          <Heart 
            size={heart.size} 
            className="fill-current"
            style={{ color: 'hsl(var(--memory-pink))' }}
          />
        </div>
      ))}

      {/* Main content with parallax effect */}
      <div 
        className={`text-center relative z-10 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
        style={{
          transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`,
        }}
      >
        {/* Decorative sparkles */}
        <div className="absolute -top-8 -left-8 animate-sparkle">
          <Sparkles className="w-6 h-6" style={{ color: 'hsl(var(--memory-pink))' }} />
        </div>
        <div className="absolute -top-4 -right-12 animate-sparkle delay-500">
          <Sparkles className="w-8 h-8" style={{ color: 'hsl(var(--primary))' }} />
        </div>

        {/* Pre-title */}
        <p 
          className={`text-sm md:text-base tracking-[0.3em] uppercase mb-6 transition-all duration-700 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          style={{ color: 'hsl(var(--memory-pink))' }}
        >
          A Journey Through Time
        </p>

        {/* Main title */}
        <h1 
          className={`text-4xl md:text-7xl lg:text-8xl font-heading font-bold mb-6 leading-tight transition-all duration-700 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          style={{
            background: 'var(--gradient-hero)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          For You
        </h1>

        {/* Subtitle with emojis */}
        <p 
          className={`text-xl md:text-3xl font-body mb-4 transition-all duration-700 delay-400 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          style={{ color: 'hsl(var(--foreground) / 0.9)' }}
        >
          Some Memories <span className="inline-block animate-pulse">✨</span><span className="inline-block animate-pulse delay-200">💙</span>
        </p>

        {/* Description */}
        <p 
          className={`text-base md:text-lg max-w-md mx-auto mb-12 leading-relaxed transition-all duration-700 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          style={{ color: 'hsl(var(--muted-foreground))' }}
        >
          A collection of moments that changed everything.
          <br />
          <span style={{ color: 'hsl(var(--memory-pink))' }}>Read them aloud</span> and watch them come alive.
        </p>

        {/* CTA Button */}
        <button
          onClick={scrollToFirstMemory}
          className={`group relative px-8 py-4 rounded-full font-medium text-lg transition-all duration-500 delay-600 hover:scale-105 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          style={{
            background: 'var(--gradient-hero)',
            color: 'hsl(var(--primary-foreground))',
            boxShadow: 'var(--shadow-glow)',
          }}
          aria-label="Start reading memories"
        >
          <span className="relative z-10 flex items-center gap-2">
            Begin the Journey
            <Heart className="w-5 h-5 group-hover:scale-125 transition-transform" />
          </span>
          <div 
            className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{
              background: 'var(--gradient-hero)',
              filter: 'blur(20px)',
            }}
          />
        </button>
      </div>

      {/* Scroll indicator */}
      <div 
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 transition-all duration-700 delay-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        <span 
          className="text-xs tracking-widest uppercase"
          style={{ color: 'hsl(var(--muted-foreground))' }}
        >
          Scroll to explore
        </span>
        <ChevronDown 
          className="w-6 h-6 animate-bounce"
          style={{ color: 'hsl(var(--memory-pink))' }}
        />
      </div>

      {/* CSS for floating hearts */}
      <style>{`
        @keyframes float-up {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 0.2;
          }
          90% {
            opacity: 0.2;
          }
          100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
          }
        }
      `}</style>
    </header>
  );
};

export default HeroSection;
