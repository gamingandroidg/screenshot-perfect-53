import { motion, useReducedMotion } from "framer-motion";

export function Confetti({ active }: { active: boolean }) {
  const reduced = useReducedMotion();
  if (!active || reduced) return null;
  return <div className="confetti-layer" aria-hidden="true">{Array.from({ length: 45 }, (_, i) => <motion.i className={`confetti confetti-tone-${i % 5}`} key={i} initial={{ x: 0, y: 0, opacity: 1, rotate: 0 }} animate={{ x: Math.sin(i * 2.4) * (180 + i * 10), y: [0, -180 - (i % 7) * 35, 700], rotate: i * 87, opacity: [1, 1, 0] }} transition={{ duration: 2.8 + i % 3 * .25, delay: i % 6 * .035, ease: "easeOut" }} />)}</div>;
}