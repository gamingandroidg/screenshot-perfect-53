import { useEffect, useRef, useState } from "react";
import { Music2, Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { birthdayConfig } from "@/data/birthdayConfig";

export function AudioControls() {
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(.35);
  const [error, setError] = useState("");
  const context = useRef<AudioContext | null>(null);
  const gain = useRef<GainNode | null>(null);
  const audio = useRef<HTMLAudioElement | null>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const note = useRef(0);
  const volumeRef = useRef(volume);
  volumeRef.current = volume;

  const stop = () => {
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
    audio.current?.pause();
    if (context.current) void context.current.suspend();
  };
  useEffect(() => () => { if (timer.current) clearInterval(timer.current); audio.current?.pause(); if (context.current) void context.current.close(); }, []);
  useEffect(() => { if (gain.current) gain.current.gain.value = volume * .25; if (audio.current) audio.current.volume = volume; }, [volume]);

  const toggle = async () => {
    if (playing) { stop(); setPlaying(false); return; }
    try {
      if (birthdayConfig.musicUrl) {
        if (!audio.current) { audio.current = new Audio(birthdayConfig.musicUrl); audio.current.loop = true; }
        audio.current.volume = volume;
        await audio.current.play();
      } else {
        if (!context.current) { context.current = new AudioContext(); gain.current = context.current.createGain(); gain.current.connect(context.current.destination); }
        await context.current.resume();
        if (gain.current) gain.current.gain.value = volumeRef.current * .25;
        const melody = [261.63, 329.63, 392, 523.25, 440, 392, 329.63, 293.66, 261.63, 349.23, 440, 523.25, 493.88, 392, 349.23, 293.66];
        const ring = () => {
          const ctx = context.current; const output = gain.current;
          if (!ctx || !output) return;
          const oscillator = ctx.createOscillator(); const envelope = ctx.createGain();
          oscillator.type = "sine"; oscillator.frequency.value = melody[note.current % melody.length] ?? 261.63;
          envelope.gain.setValueAtTime(0, ctx.currentTime); envelope.gain.linearRampToValueAtTime(.5, ctx.currentTime + .025); envelope.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + 1.5);
          oscillator.connect(envelope); envelope.connect(output); oscillator.start(); oscillator.stop(ctx.currentTime + 1.6); note.current++;
        };
        ring(); timer.current = setInterval(ring, 600);
      }
      setError(""); setPlaying(true);
    } catch { stop(); setPlaying(false); setError("Music couldn’t play. Try again."); }
  };
  return <div className="audio-controls"><Button variant="ghost" className="music-toggle" onClick={() => void toggle()} aria-label={playing ? "Pause music" : "Play music"} aria-pressed={playing}><span className={playing ? "music-symbol playing" : "music-symbol"}><Music2 size={16} /></span><span>Music {playing ? "on" : "off"}</span></Button><div className="volume-controls">{volume === 0 ? <VolumeX size={14} /> : <Volume2 size={14} />}<input aria-label="Music volume" type="range" min="0" max="1" step="0.05" value={volume} onChange={e => setVolume(Number(e.target.value))} /></div>{error && <span className="audio-error" role="status">{error}</span>}</div>;
}