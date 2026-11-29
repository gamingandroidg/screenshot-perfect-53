import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Gift, Heart, ArrowRight, Sparkles } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { GiftBox } from "@/components/birthday/GiftBox";
import { Confetti } from "@/components/birthday/Confetti";
import { FloatingHearts } from "@/components/birthday/FloatingHearts";
import { PageTransition } from "@/components/birthday/PageTransition";
import { birthdayConfig } from "@/data/birthdayConfig";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: `A Little Surprise for ${birthdayConfig.name} · a little love.` },
    { name: "description", content: "A little birthday gift, wrapped with love. Open it to discover your surprise." },
    { property: "og:title", content: `A Little Surprise for ${birthdayConfig.name}` },
    { property: "og:description", content: "A birthday surprise made with all the love in the world." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

function Index() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reduced = useReducedMotion();
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  const openGift = () => {
    if (open) return;
    setOpen(true);
    timer.current = setTimeout(() => { void navigate({ to: "/birthday" }); }, reduced ? 450 : 2100);
  };
  return <PageTransition className="home-page"><FloatingHearts /><Confetti active={open} />
    <div className="home-content"><div className="occasion-label"><Sparkles size={13} /><span>A SPECIAL DAY. A SPECIAL YOU.</span></div>
      <h1>{birthdayConfig.giftHeading.split(" For ")[0]}<br /><span>For You <Heart className="heading-heart" /></span></h1>
      <p className="home-subtitle">Something sweet, made with a whole lot of love.</p>
      <div className="gift-area"><GiftBox open={open} onOpen={openGift} /><span className="gift-tiny-note">a little magic inside</span></div>
      <div className="gift-action"><p className="handwritten">{open ? "A little love is on its way…" : birthdayConfig.giftPrompt}</p><Button variant="gift" size="gift" onClick={openGift} disabled={open}><Gift size={17} />{open ? "Unwrapping your surprise…" : "Open My Surprise"}<ArrowRight size={16} /></Button><span className="gift-action-note"><Heart size={11} /> Wrapped with love, just for you</span></div>
    </div><footer className="experience-footer"><span>MADE WITH LOVE</span><Heart size={11} /><span>AND A LITTLE BIT OF MAGIC</span></footer>
  </PageTransition>;
}
