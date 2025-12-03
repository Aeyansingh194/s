import { useMemo } from "react";

interface WaveTextProps {
  text: string;
  highlightedWords: string[];
  isCurrentLine: boolean;
  lineIndex: number;
}

const WaveText = ({ text, highlightedWords, isCurrentLine, lineIndex }: WaveTextProps) => {
  const words = useMemo(() => text.split(/\s+/), [text]);
  
  const normalizeWord = (word: string) => {
    return word.toLowerCase().replace(/[^a-zA-Z0-9]/g, '');
  };

  return (
    <span className={`inline ${isCurrentLine ? 'relative' : ''}`}>
      {isCurrentLine && (
        <span className="absolute inset-0 animate-shimmer rounded opacity-30" />
      )}
      {words.map((word, wordIndex) => {
        const normalizedWord = normalizeWord(word);
        const isHighlighted = highlightedWords.some(
          hw => normalizeWord(hw) === normalizedWord
        );
        
        return (
          <span
            key={`${lineIndex}-${wordIndex}`}
            className={`
              inline-block transition-all duration-200
              ${isHighlighted ? 'word-highlight scale-105' : ''}
              ${isCurrentLine ? 'wave-line' : ''}
            `}
            style={{
              animationDelay: isCurrentLine ? `${wordIndex * 50}ms` : '0ms',
            }}
          >
            {word}
            {wordIndex < words.length - 1 ? '\u00A0' : ''}
          </span>
        );
      })}
    </span>
  );
};

export default WaveText;
