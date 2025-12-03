import { useState, useEffect } from "react";
import { Palette } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ThemeToggleProps {
  onThemeChange: (theme: 'blue' | 'pink') => void;
}

const ThemeToggle = ({ onThemeChange }: ThemeToggleProps) => {
  const [theme, setTheme] = useState<'blue' | 'pink'>('blue');

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'pink') {
      root.classList.add('theme-pink');
    } else {
      root.classList.remove('theme-pink');
    }
    onThemeChange(theme);
  }, [theme, onThemeChange]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'blue' ? 'pink' : 'blue');
  };

  return (
    <Button
      onClick={toggleTheme}
      className="theme-toggle group"
      size="icon"
      variant="ghost"
      aria-label={`Switch to ${theme === 'blue' ? 'pink' : 'blue'} theme`}
    >
      <Palette className="h-5 w-5 text-primary-foreground transition-transform group-hover:rotate-180 duration-500" />
      <span className="sr-only">
        Current theme: {theme}. Click to switch.
      </span>
    </Button>
  );
};

export default ThemeToggle;
