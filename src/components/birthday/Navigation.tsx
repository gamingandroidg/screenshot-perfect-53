import { Link, useLocation } from "@tanstack/react-router";
import { Gift, CakeSlice, Images, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AudioControls } from "./AudioControls";

const links = [{ to: "/", label: "Home", icon: Gift }, { to: "/birthday", label: "Birthday", icon: CakeSlice }, { to: "/memories", label: "Memories", icon: Images }] as const;
export function Navigation() {
  const { pathname } = useLocation();
  return <><header className="experience-header"><Link to="/" className="gift-brand"><span className="brand-icon"><Heart size={19} /></span><span>a little <em>love.</em></span></Link><nav className="floating-nav" aria-label="Birthday pages">{links.map(({ to, label, icon: Icon }) => <Button asChild variant="ghost" className={pathname === to ? "nav-item active" : "nav-item"} key={to}><Link to={to} aria-current={pathname === to ? "page" : undefined}><Icon size={16} /><span>{label}</span></Link></Button>)}</nav><AudioControls /></header></>;
}