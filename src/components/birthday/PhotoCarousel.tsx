import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Camera, ChevronLeft, ChevronRight, Heart, Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { birthdayConfig } from "@/data/birthdayConfig";
import { ImageLightbox } from "./ImageLightbox";

export function PhotoCarousel() {
  const memories = birthdayConfig.memories;
  const [active, setActive] = useState(2);
  const [viewer, setViewer] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const pauseUntil = useRef(0);
  const suppressClickUntil = useRef(0);
  const reduced = useReducedMotion();
  const move = (direction: number) => { pauseUntil.current = Date.now() + 8000; setActive(current => (current + direction + memories.length) % memories.length); };
  useEffect(() => {
    if (paused || viewer !== null || reduced || memories.length < 2) return;
    const timer = setInterval(() => { if (Date.now() > pauseUntil.current) setActive(current => (current + 1) % memories.length); }, 4500);
    return () => clearInterval(timer);
  }, [paused, viewer, reduced, memories.length]);
  const activeMemory = memories[active];
  return <section className="memories-gallery" aria-label="Our memories gallery">
    <motion.div className="carousel-stage" onPanStart={() => { suppressClickUntil.current = Date.now() + 60000; }} onPanEnd={(_, info) => { suppressClickUntil.current = Date.now() + 300; if (Math.abs(info.offset.x) > 35) move(info.offset.x > 0 ? -1 : 1); }}>
      {memories.map((memory, index) => {
        let offset = (index - active + memories.length) % memories.length;
        if (offset > memories.length / 2) offset -= memories.length;
        return <Button variant="ghost" className={`photo-card photo-position-${offset} memory-color-${memory.id % 5}`} key={memory.id} aria-label={`View memory ${index + 1}: ${memory.caption}`} tabIndex={offset === 0 ? 0 : -1} onClick={() => { if (Date.now() < suppressClickUntil.current) return; if (offset === 0) setViewer(index); else { setActive(index); pauseUntil.current = Date.now() + 8000; } }}>
          <div className="photo-inner">{memory.image ? <img src={memory.image} alt={memory.caption} draggable={false} /> : <div className="memory-placeholder"><Camera size={34} strokeWidth={1} /><span>Your photograph<br />here</span><Heart size={15} /></div>}</div><div className="polaroid-note"><span>{String(index + 1).padStart(2, "0")}</span><span>{memory.note}</span><Heart size={12} /></div>
        </Button>;
      })}
    </motion.div>
    <div className="carousel-caption" aria-live="polite"><span className="eyebrow">MEMORY {String(active + 1).padStart(2, "0")} / {String(memories.length).padStart(2, "0")}</span><h2>{activeMemory?.caption}</h2></div>
    <div className="carousel-controls"><Button variant="round" size="icon" aria-label="Previous memory" onClick={() => move(-1)}><ChevronLeft /></Button><div className="carousel-dots">{memories.map((memory, i) => <Button variant="ghost" className={`carousel-dot ${i === active ? "active" : ""}`} key={memory.id} aria-label={`Go to memory ${i + 1}`} aria-pressed={i === active} onClick={() => { setActive(i); pauseUntil.current = Date.now() + 8000; }}><span /></Button>)}</div><Button variant="round" size="icon" aria-label="Next memory" onClick={() => move(1)}><ChevronRight /></Button><Button variant="ghost" size="icon" aria-label={paused ? "Play automatic rotation" : "Pause automatic rotation"} aria-pressed={paused} onClick={() => setPaused(!paused)}>{paused ? <Play size={14} /> : <Pause size={14} />}</Button></div>
    <ImageLightbox memory={viewer === null ? null : memories[viewer] ?? null} onClose={() => setViewer(null)} onPrevious={() => setViewer(i => i === null ? null : (i - 1 + memories.length) % memories.length)} onNext={() => setViewer(i => i === null ? null : (i + 1) % memories.length)} />
  </section>;
}