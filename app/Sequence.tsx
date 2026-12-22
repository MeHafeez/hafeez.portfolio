"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { flight } from "./flight";
import { Check, Layers, Code2, ScanLine } from "lucide-react";
import "./sequence.css";

function Device() {
  return (
    <div className="handset"><div className="model chassis">
      <div className="rearPlate"><span>SAMSUNG</span></div>
      <div className="rim leftEdge"/><div className="rim rightEdge"/>
      <div className="phone">
        <div className="lens"/>
        <div className="phoneText">Galaxy</div>
        <div className="scanGlow"/>
        <div className="glint"/>
      </div>
      </div><div className="glass">
        <div><ScanLine/>Page authoring</div>
        {["Content","Layout","Preview"].map(t=><div className="taskRow" key={t}><Check/>{t}</div>)}
      </div>
      <div className="complete"><Check/>Published</div>
    </div>
  );
}
function Pipeline() {
  return (
    <div className="model layers">
      {["Design tokens", "EDS blocks", "Page content"].map((name, i) => (
        <div className="tile" key={name}>
          <div className="tileArt">
            {
              [
                <div key="colors" className="chips">
                  <i />
                  <i />
                  <i />
                </div>,
                <Code2 key="code" />,
                <Layers key="stack" />,
              ][i]
            }
          </div>
          {name}
        </div>
      ))}
    </div>
  );
}
function Watch() {
  return (
    <div className="model timepiece" aria-hidden="true">
      <div className="steelEdge" />
      <img className="watchBody" src="/citizen.webp" width="1024" height="1536" alt="" />
      <div className="watchFace">
        <div className="clockwork">
          <div className="hourWheel"><i /></div>
          <div className="minuteWheel"><i /></div>
          <div className="secondWheel"><i /></div>
          <div className="pivot" />
        </div>
        <div className="sapphire"><div className="reflection" /></div>
      </div>
    </div>
  );
}
const work = [
  [
    "Samsung",
    "Publishing team",
    "I built extensions and automated repetitive authoring tasks for Samsung’s publishing team. I also handle frontend fixes on the pages we ship.",
    "Explore my role",
    "#experience",
  ],
  [
    "Figma to AEM",
    "AI engineering",
    "One Figma link feeds a four-stage pipeline. It builds styles, generates reusable blocks, assembles pages and moves content into Adobe Experience Manager.",
    "View case study",
    "/case-studies/figma-to-eds/",
  ],
  [
    "Citizen Watch",
    "Lead frontend developer",
    "I led frontend development for Citizen Watch’s global site, from building interfaces with the team to reviewing code and shipping features.",
    "View case study",
    "/case-studies/citizen-watch/",
  ],
];
export default function Sequence({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });
    const container = root.current!;
    const canvas = container.querySelector("canvas")!;
    const stage = flight(canvas);
    const mm = gsap.matchMedia();
    mm.add(
      {
        move: "(prefers-reduced-motion: no-preference)",
        still: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const reduced = !!context.conditions?.still;
        const state = { p: 0, signal:0, release:0 };
        if (reduced) {
          const resize = () => stage.render(0, 0, true, 0);
          resize();
          window.addEventListener("resize", resize);
          const frame = requestAnimationFrame(resize);
          return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener("resize", resize);
          };
        }
        const panels = gsap.utils.toArray<HTMLElement>(".chapter", container);
        const model = gsap.utils.toArray<HTMLElement>(".model", container);
        const hero = container.querySelector<HTMLElement>(".opening")!;
        const scenes = [hero, ...panels];
        const links = Array.from(
          container.querySelectorAll<HTMLAnchorElement>(".index a"),
        );
        let active = -1, indicator = -1;
        function sync() {
          const next = Math.min(3, Math.round(state.p));
          const step = next ? next+1 : state.signal>.51 ? 1 : 0;
          if(step!==indicator){
            indicator=step
            links.forEach((a,i)=>{
              a.classList.toggle("here",i===step)
              if(i===step)a.setAttribute("aria-current","step")
              else a.removeAttribute("aria-current")
            })
          }
          if (next !== active) {
            active = next;
            scenes.forEach((s, i) => {
              s.inert = next !== i;

            });
          }
        }
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: container,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.42,
            invalidateOnRefresh: true,
          },
        });
        tl.to(state, { p: 3.38, duration: 3.38, onUpdate: sync }, 0);
        tl.to(".skip", { autoAlpha: 1, duration: 0.2 }, 0.42)
          .to(
            ".lunar",
            { scale: 2.65, opacity: 0, duration: 0.98, ease: "power2.in" },
            0,
          )
          .to(
            ".opening .intro",
            {
              yPercent: -36,
              xPercent: -18,
              rotationY: 30,
              autoAlpha: 0,
              duration: 0.5,
              ease: "power2.in",
            },
            0,
          )
          .to(
            ".bar .scroll,.bar .social",
            { autoAlpha: 0, y: 32, duration: 0.32 },
            0,
          )
          .to(".halo", { opacity: 1, duration: 0.5 }, 0.42)
          .to(".halo", { xPercent: 2, scale: 0.92, duration: 1.85 }, 1);
        panels.forEach((panel, i) => {
          const at = i + 1;
          tl.fromTo(
            panel,
            { autoAlpha: 0 },
            { autoAlpha: 1, duration: 0.23 },
            at - 0.58,
          )
            .fromTo(
              panel.querySelectorAll(".caption > *"),
              { y: 72, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                stagger: 0.032,
                duration: 0.28,
                ease: "power3.out",
              },
              at - 0.54,
            );
          if(i===2){
            // Start tight on the dial, then reveal the bracelet and turn into the light.
            tl.fromTo(model[i],
              {rotationY:42,rotationX:18,rotationZ:-34,scale:2.25,yPercent:14,z:40},
              {rotationY:-13,rotationX:5,rotationZ:-11,scale:1,yPercent:0,z:0,duration:.56,ease:"power3.out"},2.43)
              .to(model[i],{rotationY:9,rotationX:-4,rotationZ:6,duration:.38,ease:"sine.inOut"},2.99)
            return
          }
          tl.fromTo(
              model[i],
              {
                rotationY: i===0 ? -202 : i===1 ? -88 : 116,
                xPercent:i===1?-95:0,
                rotationX: -24,
                rotationZ: 26,
                z: i===0 ? 100 : -850,
                scale: i===0 ? 1.35 : 0.3,
              },
              {
                xPercent:0,
                rotationY: i===0 ? -17 : -26,
                rotationX: 10,
                rotationZ: -9,
                z: 0,
                scale: 1,
                duration: i===0 ? .51 : 0.54,
                ease: i===0 ? "power3.inOut":"power3.out",
              },
              at - 0.57,
            )
            .to(
              model[i],
              { rotationY: 12, rotationX: -7, rotationZ: 4, duration: 0.28 },
              at + 0.02,
            );
          if (i < 2)
            tl.to(panel, { autoAlpha: 0, duration: 0.22 }, at + 0.34)
              .to(
                model[i],
                {
                  z: 480,
                  rotationY: -90,
                  rotationZ: -34,
                  duration: 0.33,
                  ease: "power2.in",
                },
                at + 0.31,
              )
              .to(
                panel.querySelector(".caption"),
                { y: -80, duration: 0.25 },
                at + 0.36,
              );
        });
        tl.fromTo(".glint",{xPercent:-110},{xPercent:115,duration:.34},.68)
          .fromTo(".scanGlow",{top:"8%"},{top:"97%",duration:.24},.75)
          .fromTo(".glass",{z:5,xPercent:35,autoAlpha:0,scale:.67},{z:85,xPercent:0,scale:1,autoAlpha:1,duration:.18,ease:"power2.out"},.75)
          .from(".taskRow",{x:30,opacity:0,duration:.085,stagger:.035},.80)
          .fromTo(
            ".complete",
            { z: 2, y: 55, opacity: 0 },
            { z: 122, y: 0, opacity: 1, duration: 0.115,ease:"back.out(1.4)" },
            0.89,
          )
          .to(".glass,.complete",{y:-36,autoAlpha:0,duration:.12},1.305)
          .fromTo(
            ".tile",
            { y: 0, z: 0 },
            {
              yPercent: (i) => (1 - i) * 110,
              z: (i) => i * 34,
              duration: 0.38,
              stagger: 0.03,
            },
            1.55,
          )
          .fromTo(".clockwork",{rotation:-88,z:65,opacity:0},
            {rotation:0,z:2,opacity:1,duration:.35,ease:"power3.out"},2.51)
          .fromTo(".reflection",{xPercent:-110},
            {xPercent:115,duration:.49,ease:"sine.inOut"},2.64)
        tl.from(".tileArt > *",{scale:.2,rotate:32,opacity:0,stagger:.05,duration:.25},1.61)
        tl.shiftChildren(.66)
        tl.to(state,{release:1,duration:.39,ease:"none"},0)
        tl.to(".opening .word:first-child",{xPercent:-8,duration:.35,ease:"power2.inOut"},.12)
          .to(".opening .word:last-child",{xPercent:8,duration:.35,ease:"power2.inOut"},.12)
          .fromTo(".pulseRing",{scale:.21,opacity:0},{scale:1,opacity:.75,duration:.18},.28)
          .to(".pulseRing",{scale:1.6,opacity:0,duration:.25},.46)
        tl.to(".portrait", {autoAlpha:0,filter:"blur(9px)",duration:.42,ease:"power2.inOut"},.02)
          .to(".portrait img", {scale:1.24,duration:.42,ease:"power2.inOut"},.02)
          .to(state,{signal:1,onUpdate:sync,duration:.38,ease:"power3.out"},.32)
          .to(".signalLink",{autoAlpha:0,duration:.18},.04)
        const portrait=container.querySelector<HTMLElement>(".portrait img")!
        const pan=gsap.quickTo(portrait,"xPercent",{duration:.65,ease:"power3.out"})
        const rise=gsap.quickTo(portrait,"yPercent",{duration:.65,ease:"power3.out"})
        function drift(e:PointerEvent){
          if(e.pointerType==="mouse"&&scrollY<innerHeight*.5){
            pan((e.clientX/innerWidth-.5)*3)
            rise((e.clientY/innerHeight-.5)*2)
          }
        }
        window.addEventListener("pointermove",drift)
        gsap.fromTo(
          ".intro h1 em",
          { yPercent: 112 },
          { yPercent: 0, duration: 1.05, ease: "expo.out", stagger: 0.1 },
        );
        gsap.fromTo(
          ".intro .kicker,.intro p,.intro .actions",
          { opacity: 0, y: 25 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.11,
            duration: 0.85,
            ease: "power3.out",
          },
        );
        sync();
        let last = -1;
        const draw = (t: number) => {
          if (
            document.hidden ||
            container.getBoundingClientRect().bottom < 0 ||
            t - last < 1 / 55
          )
            return;
          last = t;
          stage.render(t, state.p, false, state.signal, state.release);
        };
        gsap.ticker.add(draw);
        const viewers = gsap.utils.toArray<HTMLElement>(".object");
        const tiltX = viewers.map((v) =>
          gsap.quickTo(v, "rotationX", { duration: 0.7, ease: "power3.out" }),
        );
        const tiltY = viewers.map((v) =>
          gsap.quickTo(v, "rotationY", { duration: 0.7, ease: "power3.out" }),
        );
        function tilt(e: PointerEvent) {
          if (
            e.pointerType !== "mouse" ||
            active === 0 ||
            container.getBoundingClientRect().bottom < 0
          )
            return;
          tiltX[active - 1]((0.5 - e.clientY / innerHeight) * 18);
          tiltY[active - 1]((e.clientX / innerWidth - 0.5) * 24);
        }
        window.addEventListener("pointermove", tilt);
        gsap.utils
          .toArray<HTMLElement>(".stories figure img")
          .forEach((img) => {
            gsap.fromTo(
              img,
              { scale: 1.34, yPercent: -9 },
              {
                scale: 1.08,
                yPercent: 3,
                ease: "none",
                scrollTrigger: {
                  trigger: img.parentElement,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              },
            );
          });
        return () => {
          gsap.ticker.remove(draw);window.removeEventListener("pointermove",drift);
          window.removeEventListener("pointermove", tilt);
          scenes.forEach((s) => (s.inert = false));
        };
      },
    );
    return () => {
      mm.revert();
      stage.destroy();
    };
  }, []);
  return (
    <div className="journey" ref={root} id="home">
      <div className="anchors" aria-hidden="true">
        <i id="work" /><span id="signal"/>
        <i id="aem" />
        <i id="citizen" />
      </div>
      <div className="viewport">
        <div className="lunar" />
        <div className="halo" />
        <div className="pulseRing" aria-hidden="true"/>
        <div className="opening">
          <div className="portraitSlot"><div className="portrait"><img width="1122" height="1402" fetchPriority="high" src="/hafeez-night.webp" alt="Hafeez Shaik in a black coat and glasses" /></div></div>
          <div className="roost" aria-hidden="true" />
          <canvas aria-hidden="true" />
          {children}<a className="signalLink" aria-label="Reveal the signal" href="#signal"><img alt="" src="/nocturne.webp"/>Reveal the signal</a></div>
        {work.map(([name, role, copy, label, href], i) => (
          <section key={name} className="chapter">
            <div className="caption">
              <div className="kicker">{role}</div>
              <h2>
                {name}
                <span>.</span>
              </h2>
              <p>{copy}</p>
              <div className="kit">
                {
                  [
                    "Authoring · Extensions · Frontend",
                    "Claude Code · MCP · Node.js · AEM",
                    "React · Next.js · TypeScript · Cloudflare",
                  ][i]
                }
              </div>
              <a className="btn" href={href}>
                {label}
              </a>
            </div>
            <div className="object" aria-hidden="true">
              {
                [
                  <Device key="device" />,
                  <Pipeline key="pipeline" />,
                  <Watch key="watch" />,
                ][i]
              }
            </div>
          </section>
        ))}

        <div className="index">
          {["home", "signal", "work", "aem", "citizen"].map((id, i) => (
            <a
              key={id}
              href={"#" + id}
              aria-label={i>1 ? work[i-2][0] : i ? "Signal" : "Home"}
            >
              <span>0{i+1}</span>
            </a>
          ))}
        </div>
        <a className="skip" href="#archive">
          Project index
        </a>
      </div>
    </div>
  );
}
