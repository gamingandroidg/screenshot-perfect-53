import { Heart, Sparkle } from "lucide-react";

export function FloatingHearts() {
  return <div className="floating-decoration" aria-hidden="true">
    {Array.from({ length: 8 }, (_, i) => <Heart key={`heart-${i}`} className={`floating-heart floating-heart-${i}`} />)}
    {Array.from({ length: 6 }, (_, i) => <Sparkle key={`sparkle-${i}`} className={`floating-sparkle floating-sparkle-${i}`} />)}
    {Array.from({ length: 10 }, (_, i) => <div className={`bunny-doodle bunny-doodle-${i}`} key={`bunny-${i}`}><i /><i /><span>·ᴗ·</span></div>)}
  </div>;
}