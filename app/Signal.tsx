"use client"
import { useEffect, useRef, useState } from "react"
import { allSkills } from "./data/skills"

const beats=[
 ["My Gotham","I’m Hafeez. I build software at Barbarian, and I still get a kick out of turning a blank screen into a place you can explore."],
 ["The signal","I led CodeStormers to first place at Evergent’s AI hackathon. Our tool, WebGenius-AI, put a browser through its paces."],
 ["51 towers","Each building is a skill. The taller the tower, the more often I use it. Scroll into the city to explore."],
]
type Point=[number,number,number]
const clamp=(n:number)=>Math.min(1,Math.max(0,n))
function sample(image:HTMLImageElement,count:number){
 const source=document.createElement("canvas")
 source.width=480;source.height=600
 const brush=source.getContext("2d")!
 brush.drawImage(image,0,0,480,600)
 const pixels=brush.getImageData(0,0,480,600).data
 const face:Point[]=[],bat:Point[]=[],city:Point[]=[]
 let seed=401
 const random=()=> (seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296
 // Rejection sample the luminance of the original portrait. Preserve dark frames around the eyes.
 for(let tries=0;face.length<count&&tries<count*45;tries++){
  const x=random(),y=random()*.76
  const k=4*(Math.floor(y*600)*480+Math.floor(x*480))
  const raw=(pixels[k]+pixels[k+1]*2+pixels[k+2])/1020
  const l=x<.5&&y>.21&&y<.64&&x>.23?raw*(1+(.5-x)*3.2):raw
  if(Math.abs(x-.5)>.364&&y<.63||random()>(l-.045)*2.4)continue
  face.push([(x-.5)*.96,(y-.37)*1.2,clamp(l*2.55)])
 }
 const path=new Path2D("M0 2 34 7 27 11 43 17 45 6 48 11H52L55 6 57 17 73 11 66 7 100 2 85 14 91 14 74 24 80 25 60 31 50 45 40 31 20 25 26 24 9 14 15 14Z")
 while(bat.length<face.length){
  const x=random()*100,y=random()*46
  if(!brush.isPointInPath(path,x,y))continue
  const edge=!brush.isPointInPath(path,x,y-1)||!brush.isPointInPath(path,x,y+1)
  bat.push([x/100-.5,(y-20)/100,edge?1:random()*.52])
 }
 const order=allSkills.map((s,i)=>({s,i})).sort((a,b)=>b.s.level-a.s.level)
 while(city.length<face.length){
  const n=city.length%order.length
  const col=n%2?-(n+1)/2:n/2
  const {s,i}=order[n],rise=(.04+s.level*.091)*(.85+.15*Math.sin(i*37)**2)+(n===0?.14:0)
  const dx=Math.floor(random()*5),dy=Math.floor(random()*rise*205)
  city.push([col/52+(dx-2)*.0026,.25-dy/205+Math.abs(col)*.001,dx===0||dy===Math.floor(rise*205)-1?1:random()*.67])
 }
 return [face,bat,city]
}
export default function Signal(){
 const node=useRef<HTMLCanvasElement>(null)
 const [scene,set]=useState(0)
 const [ready,show]=useState(false)
 useEffect(()=>{
  const canvas=node.current!,root=canvas.closest("section")!,screen=canvas.parentElement!
  const ctx=canvas.getContext("2d")
  if(!ctx)return
  const motion=matchMedia("(prefers-reduced-motion:no-preference) and (min-height:620px)")
  let id=0,alive=true,visible=false,held=false,mx=-2,my=-2,burst=0,last=0,current=-1
  const image=new Image()
  let shapes:Point[][]=[]
  const colors=["#7c1925","#bc202d","#f33134","#ff5841","#ff8a62","#ffb68a","#ffdfbc","#fff7e6"]
  function render(time:number){
   id=0
   if(!visible||!alive||!shapes.length||document.hidden)return
   if(motion.matches)id=requestAnimationFrame(render)
   if(time-last<31&&time>last&&motion.matches)return
   last=time
   const w=canvas.clientWidth,h=canvas.clientHeight,dpr=Math.min(2,devicePixelRatio)
   if(!w||!h)return
   if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){
    canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)
   }
   const c=ctx!
   c.setTransform(dpr,0,0,dpr,0,0)
   c.clearRect(0,0,w,h)
   const p=motion.matches?clamp(-root.getBoundingClientRect().top/Math.max(1,root.offsetHeight-screen.clientHeight))*2:1
   if(current!==Math.round(p)){current=Math.round(p);set(current)}
   const a=Math.min(1,Math.floor(p)),s=clamp((p-a-.16)/.68),u=s*s*(3-2*s)
   const spread=Math.sin(Math.PI*u),scale=Math.min(w*.94,h*(1.08+.6*clamp(p)))
   const from=shapes[a],to=shapes[a+1]
   burst+=((held?1:0)-burst)*.14
   const t=motion.matches?time*.001:0
   const size=Math.max(.93,scale/430)
   const drift=1.1-.86*clamp(p-1)
   c.globalCompositeOperation="lighter"
   for(let i=0;i<from.length;i++){
    const f=from[i],b=to[i],light=f[2]+(b[2]-f[2])*u
    const angle=i*2.39996+t*.32
    const radius=(.11+.35*(i%107)/107)*(spread+burst)
    const depth=1+Math.sin(angle*3)*radius
    let x=w*.5+scale*((f[0]+(b[0]-f[0])*u)*depth+Math.cos(angle)*radius)
    let y=h*.5+scale*((f[1]+(b[1]-f[1])*u)*depth+Math.sin(angle)*radius)
    if(motion.matches){
     const dx=x-mx,dy=y-my,q=Math.max(0,1-(dx*dx+dy*dy)/(scale*scale*.016))
     x+=dx*q*1.3+Math.sin(angle)*drift
     y+=dy*q*1.3+Math.cos(angle)*drift
    }
    const k=size*(.53+light*.78)
    c.fillStyle=colors[Math.floor(light*7)]
    c.globalAlpha=.42+.42*light
    c.fillRect(x,y,k,k)
    if(i%17===0){c.globalAlpha=.065;c.fillRect(x-k*2,y-k*2,k*5,k*5)}
   }
   c.globalAlpha=1;c.globalCompositeOperation="source-over"
  }
  const start=()=>{if(!id&&visible&&alive&&shapes.length)id=requestAnimationFrame(render)}
  const watch=new IntersectionObserver(([e])=>{visible=e.isIntersecting;start()})
  watch.observe(canvas)
  image.onload=()=>{
   if(!alive)return
   shapes=sample(image,innerWidth<760?7600:15300)
   if(shapes[0].length){show(true);start()}
  }
  image.src="/hafeez-night.webp"
  const move=(e:PointerEvent)=>{const r=canvas.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top}
  const release=()=>{held=false;mx=my=-2000}
  const press=()=>{held=motion.matches}
  canvas.addEventListener("pointermove",move);canvas.addEventListener("pointerdown",press)
  canvas.addEventListener("pointerleave",release);window.addEventListener("pointerup",release)
  window.addEventListener("pointercancel",release);window.addEventListener("resize",start)
  document.addEventListener("visibilitychange",start);motion.addEventListener("change",start)
  return ()=>{alive=false;watch.disconnect();cancelAnimationFrame(id)
   canvas.removeEventListener("pointermove",move);canvas.removeEventListener("pointerdown",press)
   canvas.removeEventListener("pointerleave",release);window.removeEventListener("pointerup",release)
   window.removeEventListener("pointercancel",release);window.removeEventListener("resize",start)
   document.removeEventListener("visibilitychange",start);motion.removeEventListener("change",start)}
 },[])
 return <>
  <div className="skyDust" data-ready={ready}><canvas ref={node} aria-hidden="true"/><span>Hold to scatter</span></div>
  <div className="mapTitle"><div className="kicker">Hafeez Shaik / After dark</div>
  <div key={scene} className="signalWord"><h2>{beats[scene][0]}<span>.</span></h2><p>{beats[scene][1]}</p></div>
  </div>
  <div className="nightLinks">
   <a href="/case-studies/webgenius-ai/">Hackathon winner</a>
   <a href="/case-studies/evergent-culture/">Live commentary</a>
   <a href="#skills">Explore 51 skills</a>
  </div>
 </>
}
