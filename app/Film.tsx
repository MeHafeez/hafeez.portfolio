"use client"
import {useEffect,useRef,useState} from "react"
import {Play,Pause,SkipBack,SkipForward,X} from "lucide-react"

type Cue={label:string,y:number,travel:number,stay:number}
function timeline(){
 const list:Cue[]=[]
 const add=(selector:string,label:string,fraction:number,travel:number,stay:number,offset=0)=>{
  const el=document.querySelector<HTMLElement>(selector)!
  const y=scrollY+el.getBoundingClientRect().top-offset+Math.max(0,el.offsetHeight-innerHeight+offset)*fraction
  list.push({y:Math.max(0,Math.min(document.documentElement.scrollHeight-innerHeight,y)),label,travel,stay})
 }
 add("#home","Hafeez Shaik",0,0,1.1)
 add("#home","The signal",.161,1.8,1.1)
 ;["Samsung","Figma to AEM","Citizen Watch"].forEach((s,i)=>add("#home",s,(1.68+i)/4.04,1.65,3.4))
 ;["My Gotham","CodeStormers","51 towers"].forEach((s,i)=>add("#gotham",s,i/2,2.3,2.4))
 ;["AI","Frontend","Backend","Data","Cloud","AEM"].forEach((s,i)=>add("#skills .tour",s,(i+.5)/6,i?.85:1.9,1.15,72))
 ;["Samsung","Figma to AEM","Citizen Watch","AbbVie","EV CMS","Astro Canada","Astro NJoy"].forEach((s,i)=>add("#archive",s,i/6,i?.87:2,1.25))
 ;["Barbarian","Evergent","Education"].forEach((s,i)=>add("#experience",s,i/2,1.65,3.6))
 add("#beyond","Off the clock",.05,1.8,2.6)
 add("#beyond","On the mic",.94,1.85,2.5)
 ;[.15,1.17,2.39,3.21,4.19,5.65].forEach((v,i)=>add(".prints","In the room",v/6.25,i?.96:1.9,1.65))
 add(".stories","Beyond code",.4,1.5,1.8,92)
 add("#contact","Let’s talk",1,2.2,2.5)
 return list
}
export default function Film(){
 const [mode,set]=useState<"off"|"play"|"pause">("off")
 const [label,caption]=useState("")
 const position=useRef(0),elapsed=useRef(0),bar=useRef<HTMLDivElement>(null)
 function seek(delta:number){
  const list=timeline()
  const next=Math.max(0,Math.min(list.length-1,position.current+delta))
  position.current=next;elapsed.current=list[next].travel
  scrollTo({top:list[next].y,behavior:"instant"})
  caption(list[next].label)
  if(bar.current)bar.current.style.transform="scaleX("+next/(list.length-1)+")"
 }
 useEffect(()=>{
  if(mode==="off")return
  const stop=()=>set("off")
  const key=(e:KeyboardEvent)=>{if(["Escape","PageDown","PageUp","ArrowUp","ArrowDown","Home","End"].includes(e.key))stop()}
  const outside=(e:Event)=>{if(!(e.target as Element).closest(".filmDeck,.sound"))stop()}
  let frame=0,last=performance.now()
  const list=timeline()
  const tick=(now:number)=>{
   const i=position.current,cue=list[i]
   if(!document.hidden)elapsed.current+=Math.min(.12,(now-last)/1000)
   last=now
   const t=cue.travel?Math.min(1,elapsed.current/cue.travel):1
   const start=list[Math.max(0,i-1)].y
   const y=start+(cue.y-start)*(.5-.5*Math.cos(t*Math.PI))
   if(Math.abs(scrollY-y)>.6)scrollTo({top:y,behavior:"instant"})
   caption(cue.label)
   if(bar.current)bar.current.style.transform="scaleX("+Math.max(0,(i-1+t)/(list.length-1))+")"
   if(elapsed.current>=cue.travel+cue.stay){
    if(i===list.length-1)return stop()
    position.current++;elapsed.current=0
   }
   frame=requestAnimationFrame(tick)
  }
  if(mode==="play")frame=requestAnimationFrame(tick)
  window.addEventListener("wheel",stop,{passive:true})
  window.addEventListener("pointerdown",outside)
  window.addEventListener("keydown",key)
  const mq=matchMedia("(prefers-reduced-motion:reduce), (max-height:619px)")
  mq.addEventListener("change",stop)
  window.addEventListener("orientationchange",stop)
  return ()=>{cancelAnimationFrame(frame);window.removeEventListener("wheel",stop);window.removeEventListener("pointerdown",outside);window.removeEventListener("keydown",key);mq.removeEventListener("change",stop);window.removeEventListener("orientationchange",stop)}
 },[mode])
 if(mode==="off")return <button className="startFilm" aria-label="Play my story" onClick={()=>{position.current=0;elapsed.current=0;set("play")}}><Play size={15} fill="currentColor"/><span>Play my story</span></button>
 return <div className="filmDeck" role="group" aria-label="Story playback">
 <span>{label}</span>
 <button aria-label="Previous scene" onClick={()=>seek(-1)}><SkipBack size={18}/></button>
 <button aria-label={mode==="play"?"Pause story":"Resume story"} onClick={()=>set(mode==="play"?"pause":"play")}>{mode==="play"?<Pause size={20}/>:<Play size={20}/>}</button>
 <button aria-label="Next scene" onClick={()=>seek(1)}><SkipForward size={18}/></button>
 <button aria-label="Exit story" onClick={()=>set("off")}><X size={20}/></button>
 <div ref={bar}/></div>
}
