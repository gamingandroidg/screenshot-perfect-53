import { motion, useReducedMotion } from "framer-motion";
import { Heart } from "lucide-react";
import { birthdayConfig } from "@/data/birthdayConfig";

export function BirthdayMessage() {
  const reduced = useReducedMotion();
  return <motion.div className="birthday-message" initial={{ opacity: 0, y: reduced ? 0 : 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .4, duration: .7 }}><Heart className="message-heart" size={19} /><p>{birthdayConfig.birthdayMessage}</p><span>with all my love, always</span></motion.div>;
}