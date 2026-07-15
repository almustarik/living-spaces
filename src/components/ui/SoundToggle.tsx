"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

/**
 * Optional ambient garden sound — synthesised in the browser with WebAudio
 * (filtered noise breathing slowly, like wind through leaves), so the page
 * ships zero audio assets. Off by default, never autoplays.
 */
export function SoundToggle() {
  const [on, setOn] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  useEffect(() => {
    return () => {
      ctxRef.current?.close().catch(() => {});
    };
  }, []);

  const toggle = () => {
    if (!on) {
      if (!ctxRef.current) {
        const ctx = new AudioContext();
        // two seconds of brown-ish noise, looped
        const buffer = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        let last = 0;
        for (let i = 0; i < data.length; i++) {
          const white = Math.random() * 2 - 1;
          last = (last + 0.02 * white) / 1.02;
          data[i] = last * 3.2;
        }
        const src = ctx.createBufferSource();
        src.buffer = buffer;
        src.loop = true;

        const filter = ctx.createBiquadFilter();
        filter.type = "bandpass";
        filter.frequency.value = 420;
        filter.Q.value = 0.6;

        // a slow LFO makes the wind swell and fade
        const lfo = ctx.createOscillator();
        lfo.frequency.value = 0.08;
        const lfoGain = ctx.createGain();
        lfoGain.gain.value = 0.025;

        const gain = ctx.createGain();
        gain.gain.value = 0;

        lfo.connect(lfoGain).connect(gain.gain);
        src.connect(filter).connect(gain).connect(ctx.destination);
        src.start();
        lfo.start();

        ctxRef.current = ctx;
        gainRef.current = gain;
      }
      ctxRef.current.resume();
      gainRef.current?.gain.setTargetAtTime(0.06, ctxRef.current.currentTime, 1.2);
      setOn(true);
    } else {
      const ctx = ctxRef.current;
      if (ctx && gainRef.current) {
        gainRef.current.gain.setTargetAtTime(0, ctx.currentTime, 0.4);
        window.setTimeout(() => ctx.suspend(), 900);
      }
      setOn(false);
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={on}
      className="label fixed bottom-5 right-5 z-50 flex min-h-11 items-center gap-2 rounded-full border border-current/30 bg-[color:var(--page-bg)]/70 px-4 py-2 !text-[0.6rem] backdrop-blur-md transition-opacity hover:opacity-100"
    >
      {on ? <Volume2 size={13} aria-hidden /> : <VolumeX size={13} aria-hidden />}
      {on ? "Sound Off" : "Sound On"}
    </button>
  );
}
