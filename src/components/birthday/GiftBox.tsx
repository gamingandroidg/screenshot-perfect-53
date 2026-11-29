import { lazy, Suspense } from "react";
import { ClientOnly } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
const GiftScene = lazy(() => import("./GiftScene"));

export function GiftBox({ open, onOpen }: { open: boolean; onOpen: () => void }) {
  return <Button variant="ghost" className="gift-scene" aria-label="Open your birthday gift" onClick={onOpen} disabled={open}>
    <ClientOnly fallback={<div className="gift-fallback">🎁</div>}><Suspense fallback={<div className="gift-fallback">🎁</div>}><GiftScene open={open} /></Suspense></ClientOnly>
  </Button>;
}