import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-16 px-4 text-center bg-muted/30">
      <div className="max-w-2xl mx-auto">
        <div className="mb-6 flex justify-center gap-2">
          {['💙', '✨', '🚢', '✨', '💙'].map((emoji, i) => (
            <span 
              key={i} 
              className="text-2xl animate-float"
              style={{ animationDelay: `${i * 200}ms` }}
            >
              {emoji}
            </span>
          ))}
        </div>
        
        <h2 className="font-heading text-2xl md:text-3xl font-bold mb-4"
          style={{ 
            background: 'var(--gradient-hero)', 
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          The Journey Continues...
        </h2>
        
        <p className="font-body text-muted-foreground leading-relaxed mb-8">
          These memories are just the beginning.
          <br />
          Every moment with you becomes a story worth telling.
        </p>

        <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <span>Made with</span>
          <Heart className="w-4 h-4 text-primary fill-primary animate-pulse" />
          <span>for someone special</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
