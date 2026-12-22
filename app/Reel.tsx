"use client"
import Signal from "./Signal"
import { useLayoutEffect, useState, useRef, ReactNode } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ArrowUpRight, ArrowLeft, ArrowRight, Copy as Icon, Check, X } from "lucide-react"

export function Welcome(){
 const [done,end]=useState(false)
 useLayoutEffect(()=>{
 const stop=()=>end(true)
 if(location.hash||scrollY>0||matchMedia("(prefers-reduced-motion: reduce)").matches||performance.getEntriesByType("navigation").some(n=>(n as PerformanceNavigationTiming).type==="back_forward"))return stop()
 const events=["wheel","touchstart","keydown","scroll","hashchange"]
 events.forEach(e=>window.addEventListener(e,stop,{once:true,passive:true}))
 const timer=setTimeout(stop,3250)
 return ()=>{clearTimeout(timer);events.forEach(e=>window.removeEventListener(e,stop))}
 },[])
 return done?null:<div className="cold">
 <div className="coldCity"/><div className="oath">When the city sleeps, I build.</div>
 <div className="welcome"><img src="/nocturne.webp" alt=""/>Welcome to my <strong>Gotham<span>.</span></strong></div>
 <button onClick={()=>end(true)}>Skip intro <ArrowRight size={18}/></button>
 </div>
}
export function Copy({email}:{email:string}){
 const [label,set]=useState("Copy email")
 return <button className="copyMail" title={label} aria-label={label} onClick={async()=>{
 try{await navigator.clipboard.writeText(email);set("Copied")}catch{set("Select address to copy")}
 setTimeout(()=>set("Copy email"),2200)
 }}>{label==="Copied"?<Check/>:<Icon/>}<span role="status">{label==="Copy email"?"":label}</span></button>
}
type FileData={title:string,role:string,tech:string,href:string}
const jobs=[
 ["2025","Aug 2025 — Present","Barbarian","Software Engineer","On Samsung’s Publishing Team, I automate authoring, build extensions and fix frontend issues. My Figma pipeline turns designs into 14+ reusable Adobe Edge Delivery Services blocks and loads content into Universal Editor.","I also led frontend development for Citizen Watch and migrated AbbVie apps from Netlify to Cloudflare."],
 ["2022","Apr 2022 — Jul 2025","Evergent Technologies","Full-Stack Developer","I built CMS features with React, Node.js and MongoDB, from role-based permissions to aggregation queries.","For Astro’s dealer portals, I integrated Java APIs, Google Maps and PDF generation."],
 ["2018","2016 — 2021 · Guntur","Education","B.Com in Computer Applications","Acharya Nagarjuna University, Guntur · 2018–2021","Intermediate (MPC) · Mathru Sri Junior College, Guntur · 2016–2018"]
]
const cell=(i:number)=>({backgroundPosition:(i%3)*50+"% "+Math.floor(i/3)*50+"%"})
const motion="(prefers-reduced-motion: no-preference) and (min-height: 620px)"
function jump(id:string,index:number,total:number){
 const el=document.getElementById(id)!
 window.scrollTo({top:scrollY+el.getBoundingClientRect().top+(el.offsetHeight-el.firstElementChild!.clientHeight)*index/(total-1),behavior:"smooth"})
}
export function Reel({files,children}:{files:FileData[],children:ReactNode}){
 const all=[{title:"Samsung",role:"Publishing automation",tech:"Authoring · Extensions · Frontend",href:""},...files]
 const [file,pick]=useState(0),[job,select]=useState(0)
 const modal=useRef<HTMLDialogElement>(null)
 useLayoutEffect(()=>{
 gsap.registerPlugin(ScrollTrigger)
 const mm=gsap.matchMedia()
 mm.add(motion,()=>{
 const enter=(trigger:string)=>({trigger,start:"top 93%",end:"top 4%",scrub:0.32})
 gsap.from(".mapTitle",{xPercent:-110,scrollTrigger:enter("#gotham")})
 gsap.from(".caseTop",{xPercent:105,scrollTrigger:enter("#archive")})
 gsap.from(".careerTitle",{xPercent:-110,scrollTrigger:enter("#experience")})
 const pinned=(trigger:string)=>({trigger,start:"top top",end:() => "+="+(document.querySelector(trigger)!.clientHeight-document.querySelector(trigger)!.firstElementChild!.clientHeight),scrub:.23,invalidateOnRefresh:true})
 gsap.timeline({scrollTrigger:pinned("#gotham")})
 .to(".nightMap",{x:()=>innerWidth-document.querySelector(".nightMap")!.clientWidth,duration:1,ease:"none"},0)
 .to(".nightMap",{scale:1.42,filter:"blur(5px)",duration:1,ease:"none"},0)
 gsap.from(".nightLinks",{y:30,scrollTrigger:enter("#gotham")})
 const cards=gsap.utils.toArray<HTMLElement>(".poster")
 const reel={frame:0}
 function paint(){
 const step=cards[0].offsetWidth+innerWidth*.036
 cards.forEach((el,i)=>{
 const distance=reel.frame-i
 gsap.set(el,{x:distance*step,rotationY:Math.max(-46,Math.min(46,-distance*39)),rotationZ:Math.max(-6,Math.min(6,distance*5)),scale:1-Math.min(1,Math.abs(distance))*.16,opacity:1-Math.min(1,Math.abs(distance))*.63})
 el.tabIndex=Math.round(reel.frame)===i?0:-1
 })
 pick(Math.round(reel.frame))
 }
 paint()
 gsap.to(reel,{frame:cards.length-1,ease:"none",onUpdate:paint,scrollTrigger:{...pinned("#archive"),onRefresh:paint}})
 const pages=gsap.utils.toArray<HTMLElement>(".record")
 const timeline=gsap.timeline({scrollTrigger:{...pinned("#experience"),onUpdate:st=>select(Math.round(st.progress*2))}})
 pages.forEach((el,i)=>{
 if(i)timeline.fromTo(el,{clipPath:"polygon(115% 0,130% 0,110% 100%,100% 100%)"},{clipPath:"polygon(0% 0,100% 0,100% 100%,0% 100%)",duration:.6,ease:"power2.inOut"},i-.8)
 .from(el.querySelector(".recordText"),{xPercent:45,duration:.6},i-.8)
 .from(el.querySelector(".still"),{scale:1.6,xPercent:-15,duration:.78,ease:"power3.out"},i-.8)
 .from(el.querySelector(".stamp"),{yPercent:-110,duration:.6},i-.8)
 })
 timeline.to({},{duration:.2})
 gsap.timeline({scrollTrigger:{trigger:"#contact",start:"top 95%",end:"top 15%",scrub:.25}})
 .from(".message b:first-child",{xPercent:-115,duration:.65},0)
 .from(".message b:nth-child(2)",{x:()=>innerWidth,duration:.72},.1)
 .from(".projection",{opacity:0,duration:.28},.48)
 .from(".ray",{rotation:32,duration:.56,ease:"power2.out"},.4)
 .from(".message .actions,.copyMail,.dispatch .email",{y:40,opacity:0,stagger:.04,duration:.28},.62)
 return ()=>cards.forEach(el=>{el.removeAttribute("tabindex");el.removeAttribute("style")})
 })
 return ()=>mm.revert()
 },[])
 return <>
 <section id="gotham" className="strip">
 <div className="screen">
 <div className="nightMap"/>
 <Signal/>
 </div></section>
 {children}
 <section id="archive" className="strip">
 <div className="screen">
 <div aria-hidden="true" className="projectLight" key={file}><div className="still" style={cell(file)}/></div>
 <div className="caseTop"><h2>Case files<span>.</span></h2><div className="controls">
 <button aria-label="Next file" disabled={file===all.length-1} onClick={()=>jump("archive",file+1,all.length)}><ArrowLeft/></button>
 <output>0{file+1} / 07</output>
 <button aria-label="Previous file" disabled={!file} onClick={()=>jump("archive",file-1,all.length)}><ArrowRight/></button>
 </div></div>
 <div className="carousel">
 {all.map((f,i)=><a className="poster" href={f.href||"#samsung-role"} key={f.title} onClick={e=>{
 if(matchMedia(motion).matches&&file!==i){e.preventDefault();jump("archive",i,all.length)}
 else if(!i){e.preventDefault();modal.current?.showModal()}
 }}><div className="still" style={cell(i)}/><div className="fileCaption">
 <div className="fileType">0{i+1} / {f.role}</div><h3>{f.title} <ArrowUpRight/></h3><div>{f.tech}</div></div></a>)}
 </div>
 <div className="indexTabs">{all.map((f,i)=><button key={i} aria-current={file===i} onClick={()=>jump("archive",i,all.length)}>{f.title}</button>)}</div>
 </div>
 <dialog ref={modal} id="samsung-role"><button aria-label="Close" onClick={()=>modal.current?.close()}><X/></button><div className="kicker">Samsung / Barbarian</div><h3>Publishing automation</h3><p>I automate repetitive authoring tasks and build extensions for the people who publish pages. I also handle frontend tickets, fixing issues on the pages the team ships.</p><a href="#experience" onClick={()=>modal.current?.close()}>See my experience ↗</a></dialog>
 </section>
 <section id="experience" className="strip"><div className="screen">
 <h2 className="careerTitle">Experience<span>.</span></h2>
 <div className="records">{jobs.map(([year,date,title,role,a,b],i)=><div className="record" key={year}>
 <div className="recordArt"><div className="still" style={cell([7,8,5][i])}/><div className="stamp">{year}</div></div>
 <div className="recordText"><div className="kicker">{date}</div><h3>{i < 2 ? <img className="companyMark" src={i===0?"/employers/barbarian.svg":"/employers/evergent.svg"} alt={title}/> : title}</h3><strong>{role}</strong><p>{a}</p><p>{b}</p></div>
 </div>)}</div>
 <div className="indexTabs">{jobs.map((j,i)=><button key={i} aria-current={job===i} onClick={()=>jump("experience",i,3)}>{i===2?"Education":j[0]+" / "+j[2].split(" ")[0]}</button>)}</div>
 </div></section>
 </>
}
