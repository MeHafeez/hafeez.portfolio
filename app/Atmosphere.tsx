"use client";
import { useEffect, useState, useRef } from "react";
import Film from "./Film"
import { Menu, X } from "lucide-react";

export function Navigation() {
  const [open, toggle] = useState(false);
  const [current, set] = useState("home");
  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>(
      "main > section[id], #home, #work",
    );
    function update() {
      for (const el of sections)
        if (el.getBoundingClientRect().top <= innerHeight * 0.4)
          set(el.id === "archive" ? "work" : el.id);
      document.body.classList.toggle(
        "past",
        scrollY >
          (document.getElementById("home")?.offsetHeight ?? innerHeight) -
            innerHeight * 0.48,
      );
    }
    update();
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") toggle(false);
    };
    addEventListener("scroll", update, { passive: true });
    addEventListener("keydown", escape);
    return () => {
      removeEventListener("scroll", update);
      removeEventListener("keydown", escape);
    };
  }, []);
  return (
    <header
      onClick={(e) => {
        if ((e.target as Element).closest("a")) toggle(false);
      }}
    >
      <a href="#home" aria-label="Hafeez Shaik home">
        <img width="82" src="/nocturne.webp" alt="" />
      </a>
      <Film/>
      <nav className={open ? "open" : ""}>
        {["Home", "Work", "Skills", "Experience", "Beyond Code"].map((t) => {
          const id = t.split(" ")[0].toLowerCase();
          return (
            <a
              key={id}
              aria-current={current === id ? "location" : undefined}
              href={"#" + id}
            >
              {t}
            </a>
          );
        })}
      </nav>
      <Sound/><a href="#contact" className="talk">
        Let’s talk
      </a>
      <button
        className="menu"
        aria-label="Toggle navigation"
        aria-expanded={open}
        onClick={() => toggle(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}

export function Sound() {
  const ctx = useRef<AudioContext | null>(null);
  const [on, set] = useState(false);
  useEffect(
    () => () => {
      ctx.current?.close();
    },
    [],
  );
  useEffect(()=>{
    if(!on)return
    const audio=ctx.current!
    let previous=0
    const resonate=(event:Event)=>{
      const now=audio.currentTime
      if(audio.state!=="running"||now-previous<.22)return
      previous=now
      const index=(event as CustomEvent<number>).detail
      const note=audio.createOscillator(),gain=audio.createGain()
      note.frequency.value=[220,261.63,329.63,392,440,523.25][index%6]
      gain.gain.setValueAtTime(0,now)
      gain.gain.linearRampToValueAtTime(.035,now+.026)
      gain.gain.exponentialRampToValueAtTime(.0001,now+1.22)
      note.connect(gain).connect(audio.destination)
      note.start(now);note.stop(now+1.24)
    }
    window.addEventListener("district",resonate)
    return ()=>window.removeEventListener("district",resonate)
  },[on])
  function play() {
    if (ctx.current) {
      ctx.current.close();
      ctx.current = null;
      set(false);
      return;
    }
    const ac = (ctx.current = new AudioContext());
    ac.resume();
    const master = ac.createGain();
    master.gain.value = 0;
    master.gain.linearRampToValueAtTime(0.19, ac.currentTime + 2);
    master.connect(ac.destination);
    const buf = ac.createBuffer(1, ac.sampleRate * 6, ac.sampleRate);
    const samples = buf.getChannelData(0);
    for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
    const rain = ac.createBufferSource(),
      filter = ac.createBiquadFilter();
    rain.buffer = buf;
    rain.loop = true;
    filter.frequency.value = 950;
    rain.connect(filter).connect(master);
    rain.start();
    [55, 82.41, 110.2, 164.81, 220].forEach((hz, i) => {
      const osc = ac.createOscillator(),
        gain = ac.createGain(),
        lfo = ac.createOscillator(),
        amp = ac.createGain();
      osc.frequency.value = hz;
      gain.gain.value = 0.22 / (i + 1);
      amp.gain.value = gain.gain.value * 0.92;
      lfo.frequency.value = 0.04 + i * 0.013;
      lfo.connect(amp).connect(gain.gain);
      osc.connect(gain).connect(master);
      osc.start();
      lfo.start();
    });
    set(true);
  }
  return (
    <button className="sound" aria-pressed={on} onClick={play}>
      <span>
        {[6, 13, 22, 11, 18, 9, 5].map((h) => (
          <i key={h} style={{ height: h, animationDelay: -h / 17 + "s" }} />
        ))}
      </span>
      Sound {on ? "on" : "off"}
    </button>
  );
}
