import { useState, useEffect, useCallback, useRef } from "react";
import "@/types/speech-recognition.d.ts";
import { Mic, MicOff, Volume2, VolumeX, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";

interface VoiceReaderProps {
  onWordsRecognized: (words: string[]) => void;
  onCurrentLineChange: (lineIndex: number) => void;
  memoryText: string;
}

const VoiceReader = ({ onWordsRecognized, onCurrentLineChange, memoryText }: VoiceReaderProps) => {
  const [isListening, setIsListening] = useState(false);
  const [isSupported, setIsSupported] = useState(true);
  const [autoReadMode, setAutoReadMode] = useState(false);
  const [sensitivity, setSensitivity] = useState([0.7]);
  const [showSettings, setShowSettings] = useState(false);
  const recognitionRef = useRef<InstanceType<typeof window.SpeechRecognition> | null>(null);
  const autoReadIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const currentAutoLineRef = useRef(0);
  const isListeningRef = useRef(isListening);

  // Keep ref in sync with state
  useEffect(() => {
    isListeningRef.current = isListening;
  }, [isListening]);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setIsSupported(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    recognition.onresult = (event) => {
      const results = Array.from(event.results);
      const words: string[] = [];
      
      results.forEach(result => {
        const transcript = result[0].transcript;
        words.push(...transcript.split(/\s+/).filter(w => w.length > 0));
      });
      
      onWordsRecognized(words);
      
      // Estimate current line based on word count
      const lines = memoryText.split('\n').filter(l => l.trim());
      let wordCount = 0;
      let currentLine = 0;
      
      for (let i = 0; i < lines.length; i++) {
        const lineWords = lines[i].split(/\s+/).length;
        wordCount += lineWords;
        if (words.length <= wordCount) {
          currentLine = i;
          break;
        }
      }
      
      onCurrentLineChange(currentLine);
    };

    recognition.onerror = (event) => {
      console.error('Speech recognition error:', event.error);
      if (event.error === 'not-allowed') {
        setIsListening(false);
      }
    };

    recognition.onend = () => {
      if (isListeningRef.current) {
        recognition.start();
      }
    };

    recognitionRef.current = recognition;

    return () => {
      recognition.stop();
    };
  }, [memoryText, onWordsRecognized, onCurrentLineChange]);

  const toggleListening = useCallback(() => {
    if (!recognitionRef.current) return;

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
      onWordsRecognized([]);
      onCurrentLineChange(-1);
    } else {
      recognitionRef.current.start();
      setIsListening(true);
      setAutoReadMode(false);
      if (autoReadIntervalRef.current) {
        clearInterval(autoReadIntervalRef.current);
      }
    }
  }, [isListening, onWordsRecognized, onCurrentLineChange]);

  const toggleAutoRead = useCallback(() => {
    if (autoReadMode) {
      setAutoReadMode(false);
      if (autoReadIntervalRef.current) {
        clearInterval(autoReadIntervalRef.current);
      }
      onWordsRecognized([]);
      onCurrentLineChange(-1);
      currentAutoLineRef.current = 0;
    } else {
      setAutoReadMode(true);
      setIsListening(false);
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      
      const lines = memoryText.split('\n').filter(l => l.trim());
      currentAutoLineRef.current = 0;
      
      autoReadIntervalRef.current = setInterval(() => {
        if (currentAutoLineRef.current < lines.length) {
          const currentLine = lines[currentAutoLineRef.current];
          const words = currentLine.split(/\s+/);
          onWordsRecognized(words);
          onCurrentLineChange(currentAutoLineRef.current);
          currentAutoLineRef.current++;
        } else {
          currentAutoLineRef.current = 0;
        }
      }, 3000);
    }
  }, [autoReadMode, memoryText, onWordsRecognized, onCurrentLineChange]);

  useEffect(() => {
    return () => {
      if (autoReadIntervalRef.current) {
        clearInterval(autoReadIntervalRef.current);
      }
    };
  }, []);

  // Reset auto-read when memory changes
  useEffect(() => {
    if (autoReadMode) {
      currentAutoLineRef.current = 0;
      onCurrentLineChange(0);
    }
  }, [memoryText, autoReadMode, onCurrentLineChange]);

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 flex items-center gap-3">
      <div className="bg-card/90 backdrop-blur-lg rounded-full p-2 shadow-card flex items-center gap-2">
        {isSupported ? (
          <Button
            onClick={toggleListening}
            className={`mic-button ${isListening ? 'listening' : ''}`}
            size="icon"
            variant="ghost"
            aria-label={isListening ? "Stop listening" : "Start voice reading"}
          >
            {isListening ? (
              <Mic className="h-5 w-5 text-primary-foreground" />
            ) : (
              <MicOff className="h-5 w-5 text-muted-foreground" />
            )}
          </Button>
        ) : null}
        
        <Button
          onClick={toggleAutoRead}
          className={`p-3 rounded-full transition-all duration-300 ${
            autoReadMode 
              ? 'bg-primary text-primary-foreground' 
              : 'bg-muted text-muted-foreground hover:bg-accent'
          }`}
          size="icon"
          variant="ghost"
          aria-label={autoReadMode ? "Stop auto-read" : "Start auto-read mode"}
        >
          {autoReadMode ? (
            <Volume2 className="h-5 w-5" />
          ) : (
            <VolumeX className="h-5 w-5" />
          )}
        </Button>

        <Button
          onClick={() => setShowSettings(!showSettings)}
          className="p-3 rounded-full"
          size="icon"
          variant="ghost"
          aria-label="Voice settings"
        >
          <Settings className="h-5 w-5 text-muted-foreground" />
        </Button>
      </div>

      {showSettings && (
        <div className="absolute bottom-full mb-3 bg-card rounded-2xl p-4 shadow-card min-w-[200px]">
          <p className="text-sm font-body text-muted-foreground mb-2">Sensitivity</p>
          <Slider
            value={sensitivity}
            onValueChange={setSensitivity}
            min={0.1}
            max={1}
            step={0.1}
            className="w-full"
          />
          <p className="text-xs text-muted-foreground mt-2">
            {isSupported ? "Mic supported ✓" : "Mic not supported - use auto-read"}
          </p>
        </div>
      )}
    </div>
  );
};

export default VoiceReader;
