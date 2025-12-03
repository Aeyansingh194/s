import { useState, useEffect, useCallback, useRef } from "react";
import confetti from "canvas-confetti";
import { memories } from "@/data/memories";
import HeroSection from "@/components/HeroSection";
import MemorySection from "@/components/MemorySection";
import VoiceReader from "@/components/VoiceReader";
import ThemeToggle from "@/components/ThemeToggle";
import Footer from "@/components/Footer";

const Index = () => {
  const [highlightedWords, setHighlightedWords] = useState<string[]>([]);
  const [currentLineIndex, setCurrentLineIndex] = useState(-1);
  const [activeMemoryIndex, setActiveMemoryIndex] = useState(0);
  const [theme, setTheme] = useState<'blue' | 'pink'>('blue');
  const hasConfettiFired = useRef(false);

  // Fire confetti on first load
  useEffect(() => {
    if (!hasConfettiFired.current) {
      hasConfettiFired.current = true;
      
      const duration = 3000;
      const animationEnd = Date.now() + duration;
      const colors = theme === 'blue' 
        ? ['#0F62FE', '#37B1F5', '#ffffff'] 
        : ['#EAA6B6', '#F4D6C2', '#ffffff'];

      const frame = () => {
        confetti({
          particleCount: 3,
          angle: 60,
          spread: 55,
          origin: { x: 0, y: 0.7 },
          colors: colors,
        });
        confetti({
          particleCount: 3,
          angle: 120,
          spread: 55,
          origin: { x: 1, y: 0.7 },
          colors: colors,
        });

        if (Date.now() < animationEnd) {
          requestAnimationFrame(frame);
        }
      };

      // Small delay for better UX
      setTimeout(frame, 500);
    }
  }, [theme]);

  // Track scroll position to determine current section
  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('[id^="memory-"]');
      const scrollPosition = window.scrollY + window.innerHeight / 2;

      sections.forEach((section, index) => {
        const element = section as HTMLElement;
        const top = element.offsetTop;
        const height = element.offsetHeight;

        if (scrollPosition >= top && scrollPosition < top + height) {
          setActiveMemoryIndex(index);
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleWordsRecognized = useCallback((words: string[]) => {
    setHighlightedWords(words);
  }, []);

  const handleCurrentLineChange = useCallback((lineIndex: number) => {
    setCurrentLineIndex(lineIndex);
  }, []);

  const handleThemeChange = useCallback((newTheme: 'blue' | 'pink') => {
    setTheme(newTheme);
  }, []);

  const currentMemoryText = memories[activeMemoryIndex]?.text || '';

  return (
    <main className="bg-background min-h-screen">
      {/* Theme Toggle */}
      <ThemeToggle onThemeChange={handleThemeChange} />

      {/* Hero Section */}
      <HeroSection />

      {/* Memory Sections */}
      {memories.map((memory, index) => (
        <MemorySection
          key={memory.id}
          memory={memory}
          index={index}
          isActive={activeMemoryIndex === index}
          highlightedWords={highlightedWords}
          currentLineIndex={currentLineIndex}
          isLast={index === memories.length - 1}
        />
      ))}

      {/* Voice Reader Controls */}
      <VoiceReader
        onWordsRecognized={handleWordsRecognized}
        onCurrentLineChange={handleCurrentLineChange}
        memoryText={currentMemoryText}
      />

      {/* Footer */}
      <Footer />
    </main>
  );
};

export default Index;
