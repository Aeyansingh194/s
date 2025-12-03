import { useEffect, useState } from "react";
import { Sparkles, Heart, Star } from "lucide-react";

interface LoaderProps {
  onComplete: () => void;
}

const Loader = ({ onComplete }: LoaderProps) => {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [textRevealed, setTextRevealed] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    
    // Reveal text after a short delay
    setTimeout(() => {
      setTextRevealed(true);
    }, 300);
    
    // Progress animation
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 1.5;
      });
    }, 40);

    // Complete after 4 seconds for better experience
    const completeTimer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(() => {
        onComplete();
      }, 600);
    }, 4000);

    return () => {
      clearInterval(progressInterval);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  // Floating hearts - more hearts for richer effect
  const hearts = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    size: Math.random() * 25 + 12,
    left: Math.random() * 100,
    delay: Math.random() * 4,
    duration: Math.random() * 5 + 4,
    opacity: Math.random() * 0.4 + 0.2,
  }));

  // Floating stars
  const stars = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    size: Math.random() * 8 + 4,
    left: Math.random() * 100,
    top: Math.random() * 100,
    delay: Math.random() * 3,
    duration: Math.random() * 3 + 2,
  }));

  return (
    <div 
      className={`fixed inset-0 z-[9999] flex items-center justify-center transition-opacity duration-700 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
      style={{
        background: `
          radial-gradient(ellipse at center, hsl(340 30% 6%) 0%, hsl(240 20% 4%) 100%),
          radial-gradient(circle at 20% 30%, hsl(330 70% 70% / 0.1) 0%, transparent 50%),
          radial-gradient(circle at 80% 70%, hsl(214 100% 60% / 0.08) 0%, transparent 50%)
        `,
      }}
    >
      {/* Animated background gradients with movement */}
      <div 
        className="absolute inset-0 pointer-events-none animate-gradient-shift"
        style={{
          background: `
            radial-gradient(ellipse 80% 50% at 50% 0%, hsl(330 70% 70% / 0.2) 0%, transparent 50%),
            radial-gradient(ellipse 60% 40% at 70% 100%, hsl(214 100% 60% / 0.15) 0%, transparent 50%),
            radial-gradient(ellipse 40% 30% at 20% 50%, hsl(330 70% 70% / 0.12) 0%, transparent 50%)
          `,
        }}
      />

      {/* Floating hearts with varying opacity */}
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute pointer-events-none"
          style={{
            left: `${heart.left}%`,
            top: '100%',
            animation: `float-up ${heart.duration}s ease-in-out infinite`,
            animationDelay: `${heart.delay}s`,
            opacity: heart.opacity,
          }}
        >
          <Heart 
            size={heart.size} 
            className="fill-current"
            style={{ 
              color: `hsl(${330 + Math.random() * 20} ${70 + Math.random() * 10}% ${70 + Math.random() * 10}%)`,
              filter: 'drop-shadow(0 0 8px currentColor)',
            }}
          />
        </div>
      ))}

      {/* Floating stars */}
      {stars.map((star) => (
        <div
          key={`star-${star.id}`}
          className="absolute pointer-events-none animate-twinkle"
          style={{
            left: `${star.left}%`,
            top: `${star.top}%`,
            animationDelay: `${star.delay}s`,
            animationDuration: `${star.duration}s`,
          }}
        >
          <Star 
            size={star.size} 
            className="fill-current"
            style={{ 
              color: 'hsl(214 100% 80%)',
              filter: 'drop-shadow(0 0 4px currentColor)',
            }}
          />
        </div>
      ))}

      {/* Main content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {/* Sparkles decoration - more sparkles */}
        <div className="absolute -top-12 -left-12 animate-sparkle">
          <Sparkles className="w-8 h-8" style={{ color: 'hsl(330 70% 70%)', filter: 'drop-shadow(0 0 10px currentColor)' }} />
        </div>
        <div className="absolute -top-6 -right-16 animate-sparkle delay-500">
          <Sparkles className="w-10 h-10" style={{ color: 'hsl(214 100% 60%)', filter: 'drop-shadow(0 0 12px currentColor)' }} />
        </div>
        <div className="absolute -bottom-12 left-16 animate-sparkle delay-300">
          <Sparkles className="w-7 h-7" style={{ color: 'hsl(330 70% 70%)', filter: 'drop-shadow(0 0 8px currentColor)' }} />
        </div>
        <div className="absolute -bottom-6 -right-12 animate-sparkle delay-700">
          <Sparkles className="w-9 h-9" style={{ color: 'hsl(214 100% 60%)', filter: 'drop-shadow(0 0 10px currentColor)' }} />
        </div>
        <div className="absolute top-1/2 -left-8 animate-sparkle delay-200">
          <Sparkles className="w-6 h-6" style={{ color: 'hsl(330 70% 70%)', filter: 'drop-shadow(0 0 8px currentColor)' }} />
        </div>
        <div className="absolute top-1/2 -right-8 animate-sparkle delay-600">
          <Sparkles className="w-6 h-6" style={{ color: 'hsl(214 100% 60%)', filter: 'drop-shadow(0 0 8px currentColor)' }} />
        </div>

        {/* Decorative heart border */}
        <div className="absolute inset-0 pointer-events-none opacity-20">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <Heart className="w-32 h-32 fill-current" style={{ color: 'hsl(330 70% 70%)' }} />
          </div>
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2">
            <Heart className="w-32 h-32 fill-current" style={{ color: 'hsl(214 100% 60%)' }} />
          </div>
        </div>

        {/* Main text with enhanced animations */}
        <div className="relative">
          <h1 
            className={`text-5xl md:text-7xl lg:text-9xl font-heading font-bold mb-6 leading-tight transition-all duration-1200 ${
              textRevealed ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-20 scale-95'
            }`}
            style={{
              background: 'linear-gradient(135deg, hsl(214 100% 60%) 0%, hsl(330 70% 70%) 30%, hsl(270 60% 60%) 60%, hsl(330 70% 70%) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              backgroundSize: '200% 200%',
              animation: textRevealed ? 'gradient-shift 3s ease infinite' : 'none',
              filter: 'drop-shadow(0 0 30px hsl(330 70% 70% / 0.5))',
              textShadow: '0 0 40px hsl(330 70% 70% / 0.3)',
            }}
          >
            Happy Birthday
          </h1>
          
          <h2 
            className={`text-4xl md:text-6xl lg:text-8xl font-heading font-bold mb-12 leading-tight transition-all duration-1200 delay-300 ${
              textRevealed ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-20 scale-95'
            }`}
            style={{
              background: 'linear-gradient(135deg, hsl(330 70% 70%) 0%, hsl(214 100% 60%) 30%, hsl(330 70% 70%) 60%, hsl(270 60% 60%) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              backgroundSize: '200% 200%',
              animation: textRevealed ? 'gradient-shift 3s ease infinite 0.5s' : 'none',
              filter: 'drop-shadow(0 0 30px hsl(214 100% 60% / 0.5))',
            }}
          >
            Princess
            <span className="inline-block ml-4 animate-bounce" style={{ animationDuration: '2s' }}>👑</span>
            <span className="inline-block ml-2 animate-pulse" style={{ animationDelay: '0.5s' }}>💕</span>
          </h2>
        </div>

        {/* Enhanced Progress bar */}
        <div className="w-72 md:w-96 mx-auto mt-16">
          <div 
            className="h-2 rounded-full overflow-hidden relative"
            style={{
              background: 'hsl(240 10% 20%)',
              boxShadow: 'inset 0 2px 4px hsl(0 0% 0% / 0.3)',
            }}
          >
            <div
              className="h-full rounded-full transition-all duration-300 ease-out relative overflow-hidden"
              style={{
                width: `${progress}%`,
                background: 'linear-gradient(90deg, hsl(214 100% 60%), hsl(330 70% 70%), hsl(270 60% 60%), hsl(330 70% 70%), hsl(214 100% 60%))',
                backgroundSize: '200% 100%',
                animation: 'gradient-shift 2s linear infinite',
                boxShadow: '0 0 20px hsl(330 70% 70% / 0.6), 0 0 40px hsl(214 100% 60% / 0.4)',
              }}
            >
              {/* Shimmer effect */}
              <div 
                className="absolute inset-0 animate-shimmer"
                style={{
                  background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
                  backgroundSize: '200% 100%',
                }}
              />
            </div>
          </div>
          <div className="flex justify-between mt-2 text-xs" style={{ color: 'hsl(240 10% 65%)' }}>
            <span>Loading...</span>
            <span>{Math.round(progress)}%</span>
          </div>
        </div>

        {/* Loading text with animation */}
        <p 
          className={`text-base md:text-lg mt-8 transition-all duration-1000 delay-500 ${
            textRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          style={{ 
            color: 'hsl(240 10% 75%)',
            textShadow: '0 0 10px hsl(330 70% 70% / 0.3)',
          }}
        >
          Preparing your magical journey...
          <span className="inline-block ml-2 animate-pulse">✨</span>
        </p>
      </div>

      {/* Enhanced CSS animations */}
      <style>{`
        @keyframes float-up {
          0% {
            transform: translateY(0) rotate(0deg) scale(0.8);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateY(-100vh) rotate(360deg) scale(1.2);
            opacity: 0;
          }
        }
        @keyframes sparkle {
          0%, 100% {
            opacity: 0;
            transform: scale(0) rotate(0deg);
          }
          50% {
            opacity: 1;
            transform: scale(1.2) rotate(180deg);
          }
        }
        @keyframes twinkle {
          0%, 100% {
            opacity: 0.3;
            transform: scale(0.8);
          }
          50% {
            opacity: 1;
            transform: scale(1.2);
          }
        }
        @keyframes gradient-shift {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }
        @keyframes shimmer {
          0% {
            background-position: -200% 0;
          }
          100% {
            background-position: 200% 0;
          }
        }
        .animate-sparkle {
          animation: sparkle 2.5s ease-in-out infinite;
        }
        .animate-twinkle {
          animation: twinkle 2s ease-in-out infinite;
        }
        .animate-gradient-shift {
          animation: gradient-shift 8s ease infinite;
        }
        .animate-shimmer {
          animation: shimmer 1.5s linear infinite;
        }
        .delay-200 { animation-delay: 200ms; }
        .delay-300 { animation-delay: 300ms; }
        .delay-500 { animation-delay: 500ms; }
        .delay-600 { animation-delay: 600ms; }
        .delay-700 { animation-delay: 700ms; }
      `}</style>
    </div>
  );
};

export default Loader;

