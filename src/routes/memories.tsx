import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart, RotateCcw, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PhotoCarousel } from "@/components/birthday/PhotoCarousel";
import { PageTransition } from "@/components/birthday/PageTransition";
import { birthdayConfig } from "@/data/birthdayConfig";

export const Route = createFileRoute("/memories")({
  head: () => ({ meta: [
    { title: `Our Beautiful Memories · ${birthdayConfig.name}’s Birthday` },
    { name: "description", content: "Little moments, beautiful memories. A collection of happiness and a wish for everything still to come." },
    { property: "og:title", content: "Little Moments, Beautiful Memories" },
    { property: "og:description", content: "Every picture holds a little piece of happiness. A birthday keepsake made with love." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }), component: MemoriesPage,
});

function MemoriesPage() {
  return <PageTransition className="memories-page"><div className="memories-heading"><div className="occasion-label"><Sparkles size={13} /><span>OUR VERY OWN LITTLE TIME CAPSULE</span></div><h1>Little Moments,<br /><em>Beautiful Memories</em> <Heart className="heading-heart" /></h1><p>Every picture holds a little piece of happiness.</p></div>
    <PhotoCarousel /><section className="final-wish"><Heart className="final-heart" size={22} /><span className="eyebrow">AND BEFORE YOU GO…</span><h2>Once Again, Happy Birthday! <Heart size={23} /></h2><p>{birthdayConfig.finalMessage}</p><Button asChild variant="soft" size="gift"><Link to="/"><RotateCcw size={16} />Start Again</Link></Button><span className="handwritten">here’s to you, and all the little moments.</span></section>
    <footer className="experience-footer"><span>THE MEMORIES CONTINUE</span><Heart size={11} /></footer>
  </PageTransition>;
}