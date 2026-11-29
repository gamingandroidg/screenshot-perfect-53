import bunny from "@/assets/birthday-bunny.png";

export function BirthdayCharacter() {
  return <div className="birthday-character"><div className="character-halo" /><img src={bunny} alt="A little bunny holding a pink birthday cake with a glowing candle" width={1024} height={1024} /><span className="candle-glimmer" aria-hidden="true" /></div>;
}