import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Heart, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageTransition } from "@/components/birthday/PageTransition";
import { FloatingHearts } from "@/components/birthday/FloatingHearts";
import { Confetti } from "@/components/birthday/Confetti";
import { BirthdayCharacter } from "@/components/birthday/BirthdayCharacter";
import { BirthdayMessage } from "@/components/birthday/BirthdayMessage";
import { birthdayConfig } from "@/data/birthdayConfig";

export const Route = createFileRoute("/birthday")({
  head: () => ({ meta: [
    { title: `Happy Birthday, ${birthdayConfig.name}! · a little love.` },
    { name: "description", content: `A heartfelt birthday wish for ${birthdayConfig.name}, with a little cake and a lot of love.` },
    { property: "og:title", content: `Happy Birthday, ${birthdayConfig.name}!` },
    { property: "og:description", content: "Wishing you beautiful memories, endless smiles, and everything your heart wishes for." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }), component: BirthdayPage,
});

function BirthdayPage() {
  return <PageTransition className="birthday-page"><FloatingHearts /><Confetti active />
    <div className="birthday-content"><div className="occasion-label"><Sparkles size={13} /><span>TODAY, THE WORLD IS A LITTLE SWEETER</span></div>
    <BirthdayCharacter /><div className="birthday-heading"><span className="handwritten">Make a wish, birthday girl</span><h1>Happy Birthday,<br /><em>{birthdayConfig.name}!</em> <Heart className="heading-heart" /></h1></div>
    <BirthdayMessage /><Button asChild variant="gift" size="gift"><Link to="/memories">Let’s See Our Memories <Heart size={16} /><ArrowRight size={16} /></Link></Button>
    <span className="birthday-bottom-note">The best things in life aren’t things. They’re moments with you.</span></div>
    <footer className="experience-footer"><span>A DAY AS BEAUTIFUL AS YOU</span><Heart size={11} /></footer>
  </PageTransition>;
}