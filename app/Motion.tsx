"use client";
import { useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Motion() {
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const list = (s: string) => gsap.utils.toArray<HTMLElement>(s);
      function zip(el: HTMLElement, i: number) {
        gsap.fromTo(
          el,
          {
            xPercent: i % 2 ? 10 : -10,
            rotationY: i % 2 ? -17 : 17,
            y: 36,
            opacity: 0.12,
            clipPath: i % 2 ? "inset(0 0 0 93%)" : "inset(0 93% 0 0)",
          },
          {
            clipPath: "inset(0 0 0 0)",
            xPercent: 0,
            rotationY: 0,
            y: 0,
            opacity: 1,
            ease: "power3.out",
            duration: 0.48,
            scrollTrigger: {
              trigger: el,
              start: "top 98%",
              toggleActions: "play none none reverse",
            },
          },
        );
      }
      list(
        ".block:not(#moments) h2,.districts,.panel,.directory,.stories a,.study > p,.study .metrics > div,.study .gallery figure,.study details,.study footer,.study .tech",
      )
        .filter((el) => !el.matches("#contact h2"))
        .forEach(zip);
      list(".cityWrap").forEach((el) =>
        gsap.fromTo(
          el,
          { scale: 0.57, rotation: -14, opacity: 0.15 },
          {
            scale: 1,
            rotation: 0,
            opacity: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "center 69%",
              scrub: 0.3,
            },
          },
        ),
      );
      list(".identity").forEach(el=>{
 const sides=el.querySelectorAll<HTMLElement>(".side")
 const tl=gsap.timeline({scrollTrigger:{trigger:el,start:"top top",end:"bottom bottom",scrub:.24}})
 tl.to(el.querySelector(".smile"),{clipPath:"inset(0% 0% 0% 0%)",ease:"power2.inOut",duration:.56},.21)
 .fromTo(el.querySelector(".shutter"),{left:"0%"},{left:"100%",duration:.56,ease:"power2.inOut"},.21)
 .to(sides[0],{autoAlpha:0,y:-54,duration:.22,ease:"power2.in"},.23)
 .fromTo(sides[1],{autoAlpha:0,y:60},{autoAlpha:1,y:0,duration:.25,ease:"power2.out"},.46)
 .fromTo(el.querySelector(".portraits"),{scale:1.08},{scale:1,duration:1,ease:"none"},0)
 })
 list(".study").forEach((el) => {
        gsap.from(".study h1,.study > h3", {
          xPercent: -14,
          skewX: -8,
          stagger: 0.09,
          duration: 0.6,
          ease: "power4.out",
        });
        gsap.to(".study h1", {
          yPercent: -32,
          opacity: 0.14,
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "+=360",
            scrub: true,
          },
        });
        gsap.to(".caseBackdrop", {
          yPercent: -28,
          scale: 1.35,
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "+=800",
            scrub: 0.35,
          },
        });
        list(".study .cover").forEach((img) =>
          gsap.fromTo(
            img,
            { clipPath: "inset(8% 23%)" },
            {
              clipPath: "inset(0 0%)",
              scrollTrigger: {
                trigger: img,
                start: "top 92%",
                end: "top 28%",
                scrub: 0.24,
              },
            },
          ),
        );
      });
    });
    let lastHeight = 0;
    const watch = new ResizeObserver(([e]) => {
      if (Math.abs(e.contentRect.height - lastHeight) < 2) return;
      lastHeight = e.contentRect.height;
      ScrollTrigger.refresh();
    });
    watch.observe(document.querySelector("main")!);
    return () => {
      watch.disconnect();
      mm.revert();
    };
  }, []);
  return null;
}
