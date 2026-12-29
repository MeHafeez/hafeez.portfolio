"use client"
import {useLayoutEffect,useRef,useState} from "react"
import {gsap} from "gsap"
import {ScrollTrigger} from "gsap/ScrollTrigger"
import {Maximize2,X,ArrowLeft,ArrowRight} from "lucide-react"

const prints=[
 ["webgenius-ai/team","Team CodeStormers","I led the team and wrote the core testing logic for WebGenius-AI."],
 ["webgenius-ai/trophy","First place","After our demo, the jury picked WebGenius-AI as the winner."],
 ["webgenius-ai/pitch","Certificate & prize","The keepsakes from our AI hackathon win."],
 ["evergent-culture/fun-friday","Fun Friday","I traded my editor for a mic to host team events at Evergent."],
 ["evergent-culture/epl","Match day","I helped organize the Evergent Premier League in 2023 and 2024."],
 ["evergent-culture/commentary","Live commentary","Once the players took the field, I called the action live."]
]
const src=(i:number)=>"/case-studies/"+prints[i][0]+".jpg"
// Positions in scroll time. The prize reveal and the team portrait get longer holds.
const beats=[0,1.04,2.32,3.1,4.05,5.38]
const duration=6.25
const motion="(prefers-reduced-motion:no-preference) and (min-height:580px)"
function Photo({i}:{i:number}){
 return <img className={i===2?"awardPrint":""} src={src(i)} alt={prints[i][1]} loading="lazy"/>
}
export default function Moments(){
 const [current,set]=useState(0),[zoom,show]=useState(0)
 const root=useRef<HTMLDivElement>(null),dialog=useRef<HTMLDialogElement>(null)
 useLayoutEffect(()=>{
 gsap.registerPlugin(ScrollTrigger)
 const mm=gsap.matchMedia()
 mm.add(motion,()=>{
 const el=root.current!,cards=Array.from(el.querySelectorAll<HTMLElement>(".print"))
 const tl=gsap.timeline({scrollTrigger:{trigger:el,start:"top top",end:"bottom bottom",scrub:.21}})
 const lanes=[[0,0],[-100,45],[20,-110],[120,10],[-95,-55],[40,120]]
 cards.forEach((card,i)=>{
 const at=beats[i],speed=[0,.48,.32,.44,.58,.5][i]
 if(i){
 tl.fromTo(card,{autoAlpha:0,xPercent:lanes[i][0],yPercent:lanes[i][1],rotation:i%2?24:-18,rotationX:24,scale:.44},
 {autoAlpha:1,xPercent:0,yPercent:0,rotation:i%2?2:-2,rotationX:0,scale:1,duration:speed,ease:"back.out(1.23)"},at-speed)
 .to(cards[i-1],{scale:.81,rotation:i%2?-10:11,xPercent:i%2?-14:13,opacity:.46,duration:speed},at-speed)
 if(i>1)tl.to(cards[i-2],{autoAlpha:0,scale:.63,duration:speed*.65},at-speed)
 }
 })
 tl.to({},{duration:duration-beats[5]})
 tl.eventCallback("onUpdate",()=>{
 const n=beats.filter(t=>t<=tl.time()+.14).length-1
 set(n)
 })
 })
 return ()=>mm.revert()
 },[])
 function jump(i:number){
 const el=root.current!
 const target=i===0?.18:beats[i]+.12
 window.scrollTo({top:scrollY+el.getBoundingClientRect().top+(el.offsetHeight-el.firstElementChild!.clientHeight)*target/duration,behavior:"smooth"})
 }
 return <div className="prints" ref={root}>
 <div className="darkroom">
 <div className="photoCopy">
 <div className="kicker">Awards &amp; events</div>
 <h2>In the room<span>.</span></h2>
 <div className="nowShowing" key={current}><div>0{current+1} / 06</div><h3>{prints[current][1]}</h3><p>{prints[current][2]}</p></div>
 </div>
 <div className="printStack">{prints.map((item,i)=>
 <button key={item[0]} className="print" aria-label={"Enlarge "+item[1]} onClick={()=>{show(i);dialog.current?.showModal()}}>
 <Photo i={i}/><span>{item[1]}<Maximize2 size={16}/></span>
 </button>)}</div>
 <div className="negatives">{prints.map((item,i)=><button key={item[0]} aria-label={"Go to "+item[1]} aria-current={current===i} onClick={()=>jump(i)}><Photo i={i}/></button>)}</div>
 </div>
 <dialog className="loupe" ref={dialog} aria-label="Photo viewer" onKeyDown={e=>{if(e.key==="ArrowLeft")show((zoom+5)%6);if(e.key==="ArrowRight")show((zoom+1)%6)}}>
 <button className="shut" aria-label="Close photo" onClick={()=>dialog.current?.close()}><X/></button>
 <div className="fullPrint"><Photo i={zoom}/></div>
 <div className="photoBar"><button aria-label="Previous photo" onClick={()=>show((zoom+5)%6)}><ArrowLeft/></button><span aria-live="polite">{prints[zoom][1]} · 0{zoom+1} / 06</span><button aria-label="Next photo" onClick={()=>show((zoom+1)%6)}><ArrowRight/></button></div>
 </dialog></div>
}
