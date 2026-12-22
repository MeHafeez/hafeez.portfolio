"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  allSkills,
  domains,
  districtNames,
  projectNames,
  tierByLevel,
} from "./data/skills";
import { createCity } from "./city";
import { Rotate3d, Plus } from "lucide-react";

export default function Skills() {
  const [id, set] = useState(0),
    canvas = useRef<HTMLCanvasElement>(null),
    city = useRef<ReturnType<typeof createCity> | null>(null);
  const skill = allSkills[id],
    domain = domains[skill.domain],
    level = tierByLevel[skill.level];
  const tour=useRef<HTMLDivElement>(null)
  const select=useRef<(n:number)=>void>(()=>{})
  useEffect(()=>{
    gsap.registerPlugin(ScrollTrigger)
    const host=tour.current!
    const stage=host.firstElementChild as HTMLElement
    const guided=matchMedia("(prefers-reduced-motion:no-preference) and (min-height:620px)")
    const initial=location.hash
    let last=-1,alive=true
    const geometry=()=>({start:host.getBoundingClientRect().top+scrollY-72,length:host.offsetHeight-stage.offsetHeight})
    const refresh=()=>{
      if(!guided.matches)return
      const {start,length}=geometry()
      if(length<=0)return
      const p=Math.min(1,Math.max(0,(scrollY-start)/length))
      const d=Math.min(domains.length-1,Math.floor(p*domains.length))
      stage.style.setProperty("--tour",(p*100)+"%")
      if(d!==last){last=d;set(allSkills.findIndex(s=>s.domain===d))}
    }
    select.current=(n)=>{
      const domain=allSkills[n].domain
      const {start,length}=geometry()
      if(guided.matches&&length>0){
        if(last!==domain||scrollY<start-5||scrollY>start+length+5)
          window.scrollTo({top:start+(domain+.5)*length/domains.length,behavior:"instant"})
      }else if(host.getBoundingClientRect().bottom<180||host.getBoundingClientRect().top>innerHeight){
        host.scrollIntoView({behavior:"instant"})
      }
      last=domain;set(n);city.current?.focus(n)
    }
    city.current=createCity(canvas.current!,n=>select.current(n))
    const route=()=>{
      const n=Number(location.hash.split("skill-")[1])
      if(Number.isInteger(n)&&allSkills[n])select.current(n)
    }
    refresh();route()
    const y=scrollY
    document.fonts.ready.then(()=>{
      if(!alive||location.hash!==initial||Math.abs(scrollY-y)>300)return
      if(initial==="#skills")host.scrollIntoView({behavior:"instant"})
      else route()
    })
    window.addEventListener("hashchange",route)
    window.addEventListener("scroll",refresh,{passive:true})
    window.addEventListener("resize",refresh)
    return ()=>{alive=false;city.current?.dispose();window.removeEventListener("hashchange",route);window.removeEventListener("resize",refresh);window.removeEventListener("scroll",refresh)}
  },[])
  useEffect(() => {
    city.current?.focus(id);
    const bounds=tour.current!.getBoundingClientRect()
    if(bounds.top<innerHeight*.5&&bounds.bottom>innerHeight*.5){
      window.dispatchEvent(new CustomEvent("district",{detail:allSkills[id].domain}))
    }
    const grid=tour.current!.querySelector<HTMLElement>(".skillButtons")
    const active=grid?.querySelector<HTMLElement>('[aria-pressed="true"]')
    if(grid&&active&&grid.scrollHeight>grid.clientHeight){
      const dy=active.getBoundingClientRect().top-grid.getBoundingClientRect().top
      if(dy<0||dy+active.offsetHeight>grid.clientHeight)grid.scrollTop+=dy
    }
  }, [id]);
  return (
    <section id="skills" className="block">
      {allSkills.map((s, i) => (
        <span key={s.name} id={"skill-" + i} className="skillAnchor" />
      ))}
      <div className="tour" ref={tour}><div className="console">
      <div className="tourHeader"><div className="kicker">Gotham City · {allSkills.length} towers</div>
      <a href="#directory" onClick={()=>{(document.getElementById("directory") as HTMLDetailsElement).open=true}}>All skills</a></div>
      <h2>
        Technical skills<span>.</span>
      </h2>
      <div className="districts" aria-label="Skill categories">
        {domains.map((d, i) => (
          <button
            key={d.id}
            aria-pressed={i === skill.domain}
            onClick={() => select.current(allSkills.findIndex((s) => s.domain === i))}
          >
            {d.label}
            <sup>{d.skills.length}</sup>
          </button>
        ))}
      </div>
      <div className="mapGrid">
        <div className="cityWrap">
          <canvas
            ref={canvas}
            aria-label="Interactive 3D skill skyline. Select a tower, or use the skill buttons."
          />
          <small>
            <Rotate3d size={19} />
            Drag to orbit · Tap a tower
          </small>
        </div>
        <div className="panel">
          <div className="districtName">
            {districtNames[skill.domain]} / {domain.short}
          </div>
          <div className="selection" key={skill.name} aria-live="polite">
            <h3>{skill.name}</h3>
            <small>
              <span className="meter" aria-hidden>
                {[1, 2, 3, 4].map((n) => (
                  <i key={n} className={n <= skill.level ? "on" : ""} />
                ))}
              </span>
              {level.name} · {level.desc}
            </small>
            <div className="credits">
              {skill.usedIn?.map((slug) => (
                <a key={slug} href={"/case-studies/" + slug + "/"}>
                  {projectNames[slug]}
                </a>
              )) ?? <span>{domain.label}</span>}
            </div>
          </div>
          <div className="skillButtons" key={domain.id}>
            {allSkills.map(
              (s, n) =>
                s.domain === skill.domain && (
                  <button
                    key={s.name}
                    aria-pressed={n === id}
                    onClick={() => select.current(n)}
                  >
                    {s.name}
                  </button>
                ),
            )}
          </div>
        </div>
      </div>
       <div className="tourFooter"><span>Scroll through districts</span><div><i/></div><a href="#archive">Skip to case files</a></div>
      </div></div>
      <details id="directory" className="directory">
        <summary>
          All {allSkills.length} skills and projects <Plus />
        </summary>
        {domains.map((d, i) => (
          <div key={d.id}>
            <h3>{d.label}</h3>
            {allSkills.map(
              (s, index) =>
                s.domain === i && (
                  <div className="entry" key={s.name}>
                    <button
                      onClick={() => {
                        select.current(index);
                      }}
                    >
                      {s.name}
                    </button>
                    <small>{tierByLevel[s.level].name}</small>
                    <div>
                      {s.usedIn?.map((slug) => (
                        <a key={slug} href={"/case-studies/" + slug + "/"}>
                          {projectNames[slug]}
                        </a>
                      ))}
                    </div>
                  </div>
                ),
            )}
          </div>
        ))}
      </details>
    </section>
  );
}
