import { PerspectiveCamera, Vector3, Euler } from "three";

// A small software rasterizer projects the hinged mesh through a Three camera.
// This keeps the same scene on machines without hardware WebGL.
const { sin, cos, PI } = Math;
export function flight(canvas: HTMLCanvasElement) {
  const skin = new Image()
  skin.src="/nocturne.webp"
  const ctx = canvas.getContext("2d")!;
  const cam = new PerspectiveCamera(42, 1, 0.01, 500);
  const rotation = new Euler(),
    point = new Vector3();
  let w = 0,
    h = 0,
    dpr = 1,
    x = 0,
    y = 0,
    tx = 0,
    ty = 0;
  const pointer = (e: PointerEvent) => {
    tx = e.clientX / innerWidth - 0.5;
    ty = e.clientY / innerHeight - 0.5;
  };
  window.addEventListener("pointermove", pointer);
  let seed = 789;
  const rand = () =>
    (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
  const flock = Array.from({ length: 42 }, (_, i) => ({
    angle: i * 2.4,
    r: 0.49 + rand() * 0.74,
    s: 0.018 + rand() ** 3 * 0.136,
    rate: 0.45 + rand() * 0.55,
  }));
  // Mirror 21 perches along the centre of the portfolio's existing mark.
  const mark = new Path2D("M0 2 34 7 27 11 43 17 45 6 48 11H52L55 6 57 17 73 11 66 7 100 2 85 14 91 14 74 24 80 25 60 31 50 45 40 31 20 25 26 24 9 14 15 14Z")
  const wing = [
    [8,5],[15,7],[22,8],[29,8],[15,11],[22,13],[29,14],
    [18,16],[25,18],[32,19],[38,17],[45,13],[48,18],
    [24,22],[31,24],[38,23],[45,24],[34,28],[41,29],[48,31],[48,38]
  ]
  const roost = canvas.parentElement!.querySelector<HTMLElement>(".roost")!
  let startX=0, startY=0, unit=0
  function measure(){
    // Both elements share an offset parent, so transforms on the photo never move the crest.
    startX=roost.offsetLeft
    startY=roost.offsetTop
    unit=roost.offsetWidth/100
  }
  const dust = Array.from({ length: 145 }, () => [rand(), rand(), rand()]);
  function resize() {
    measure();
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    dpr = Math.min(devicePixelRatio, 1.6);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cam.aspect = w / h;
    cam.updateProjectionMatrix();
  }
  resize();
  const ro = new ResizeObserver(()=>{
    if(w!==canvas.clientWidth||h!==canvas.clientHeight) resize()
    else measure()
    if(matchMedia("(prefers-reduced-motion: reduce)").matches)render(0,0,true,0,0)
  });
  ro.observe(roost)
  ro.observe(canvas.parentElement!.querySelector(".intro")!)
  ro.observe(canvas);
  function render(t: number, scroll: number, reduce: boolean, signal=1, release=0) {
    if (!w || !h) return;
    ctx.clearRect(0, 0, w, h);
    const mobile = w <= 1100 && w <= h;
    x += ((reduce ? 0 : tx) - x) * 0.08;
    y += ((reduce ? 0 : ty) - y) * 0.08;
    const p = Math.min(scroll, 1),
      dive = p * p;
    const cx = w * (mobile ? 0.5 : 0.715),
      cy = h * (mobile ? 0.31 : 0.465);
    const span = Math.min(
      w * (mobile ? 0.389 : 0.241),
      h * (mobile ? 0.214 : 0.44),
    );
    const dist = h / (2 * Math.tan((21 * PI) / 180) * span);
    cam.position.set(0, 0, dist * (1 - 0.865 * dive));
    cam.updateMatrixWorld();
    // Shoulder rotates first, followed by the wrist and flexible digits.
    // Project the deformed surface through the same camera as the flock.
    function fly(px:number,py:number,size:number,roll:number,yaw:number,pitch:number,phase:number,hero=false,ink="#0b0609",motion=1){
      rotation.set(pitch,yaw,roll,"ZXY")
      function vertex(u:number,v:number){
        const a=Math.abs(u),arm=Math.max(0,Math.min(.37,a-.115)),hand=Math.max(0,a-.485)
        const shoulder=(sin(.46)*(1-motion)+sin(phase)*motion)*(hero?.35:.77)
        const wrist=(sin(.46-.86)*(1-motion)+sin(phase-.86)*motion)*(hero?.47:1.08)
        const lift=arm*sin(shoulder)+hand*sin(wrist)
        const width=Math.min(.115,a)+arm*cos(shoulder)+hand*cos(wrist)
        const camber=(.47-v)*(.47+v)*sin(PI*a)
        point.set(Math.sign(u)*width,v+lift,camber*.48+.09*(cos(.46)*(1-motion)+cos(phase)*motion)*a+.135*Math.exp(-65*u*u))
          .applyEuler(rotation).multiplyScalar(size)
        point.x+=px;point.y+=py
        point.project(cam)
        return [cx+point.x*w*.5,cy-point.y*h*.5]
      }
      if(!hero||!skin.naturalWidth){
        ctx.beginPath()
        for(const side of [-1,1]){
          const at=(u:number,v:number)=>vertex(side*u,v) as [number,number]
          ctx.moveTo(...at(0,.14))
          ctx.lineTo(...at(.077,.24))
          ctx.lineTo(...at(.085,.09))
          ctx.quadraticCurveTo(...at(.24,.08),...at(.48,.37))
          ctx.quadraticCurveTo(...at(.79,.46),...at(1,.26))
          ctx.quadraticCurveTo(...at(.83,.24),...at(.88,.01))
          ctx.quadraticCurveTo(...at(.67,.14),...at(.60,-.17))
          ctx.quadraticCurveTo(...at(.41,-.05),...at(.31,-.29))
          ctx.quadraticCurveTo(...at(.14,-.15),...at(0,-.44))
          ctx.closePath()
        }
        ctx.fillStyle=ink
        ctx.fill()
        return
      }
      // Texture each projected triangle. A subpixel overlap prevents seams.
      const xs=[-1,-.8,-.62,-.485,-.32,-.19,-.115,0,.115,.19,.32,.485,.62,.8,1]
      const ys=[0,.25,.5,.75,1]
      const grid=ys.map(v=>xs.map(u=>vertex(u,(.5-v)*2*skin.height/skin.width)))
      for(let i=0;i<xs.length-1;i++)for(let j=0;j<ys.length-1;j++){
        for(const reverse of [0,1]){
          const step=1-2*reverse,k=i+reverse,l=j+reverse
          const A=grid[l][k],B=grid[l][k+step],C=grid[l+step][k]
          const sx=(xs[k]+1)*skin.width/2,sy=ys[l]*skin.height
          const du=(xs[k+step]-xs[k])*skin.width/2,dv=step*skin.height/4
          const a=(B[0]-A[0])/du,b=(B[1]-A[1])/du,c=(C[0]-A[0])/dv,d=(C[1]-A[1])/dv
          const mx=(A[0]+B[0]+C[0])/3,my=(A[1]+B[1]+C[1])/3
          ctx.save()
          ctx.beginPath()
          for(const P of [A,B,C]){
            const dx=P[0]-mx,dy=P[1]-my,s=1+1.45/Math.max(1,Math.hypot(dx,dy))
            ctx.lineTo(mx+dx*s,my+dy*s)
          }
          ctx.closePath();ctx.clip()
          ctx.transform(a,b,c,d,A[0]-a*sx-c*sy,A[1]-b*sx-d*sy)
          const left=Math.max(0,Math.min(sx,sx+du)-12),top=Math.max(0,Math.min(sy,sy+dv)-12)
          const tw=Math.min(skin.width-left,Math.abs(du)+24),th=Math.min(skin.height-top,Math.abs(dv)+24)
          ctx.drawImage(skin,left,top,tw,th,left,top,tw,th)
          ctx.restore()
        }
      }
    }
    if (p < 0.97) {
      ctx.globalAlpha = Math.min(1, (0.97 - p) * 5);
      const alpha=ctx.globalAlpha
      // Keep a continuous rim until the first shoulders lift off.
      if(release<.26 && unit>0){
        ctx.save()
        ctx.translate(startX,startY)
        ctx.scale(unit,unit)
        ctx.globalAlpha=1-release/.26
        const red=ctx.createLinearGradient(0,2,0,42)
        red.addColorStop(0,"#ff6745")
        red.addColorStop(.42,"#e2171d")
        red.addColorStop(1,"#850414")
        ctx.shadowColor="#ff2416"
        ctx.shadowBlur=unit*5
        ctx.fillStyle=red
        ctx.fill(mark)
        ctx.shadowBlur=0
        ctx.strokeStyle="#ffae82"
        ctx.lineWidth=.42
        ctx.stroke(mark)
        ctx.restore()
      }
      for (const [i, f] of flock.entries()) {
        const a = f.angle + t * f.rate * 0.23 + p * 2.2;
        const r = f.r * (1 + dive * 3);
        const [u,v]=wing[i>>1]
        const side=i%2?1:-1
        const delay=(u-8)*.006
        const k=Math.min(1,Math.max(0,(release-delay)/(1-delay)))
        const mix=k*k*(3-2*k)
        const lift=4*mix*(1-mix)
        const ox=(startX+(50+side*(50-u))*unit-cx)/span
        const oy=(cy-startY-v*unit)/span
        const resting=(i<8?3.55:4.25)*unit/span
        ctx.globalAlpha=alpha
        fly(
          ox*(1-mix)+cos(a)*r*1.26*mix+side*lift*(.14+f.rate*.32),
          oy*(1-mix)+sin(a)*r*.91*mix+lift*(.3+sin(i)*.27),
          resting*(1-mix)+f.s*mix+lift*.031,
          (cos(a)*.65+sin(i)*.32)*mix+side*.45*lift,
          sin(i+t)*.35*mix,
          .14*mix,
          t*12*f.rate+i,
          false,
          mix<.7?"#410712":"#0b0609",mix
        )
      }
      ctx.globalAlpha*=signal;
      if(signal>.01)fly(
        x * 0.23 - p * 0.46,
        y * -0.18 + sin(t * 1.25) * 0.04 + p * 0.14,
        .1+.9*signal,
        -0.14 + 0.085 * sin(t * 0.77) - p * 1.21,
        x * 0.83 + 0.15 * sin(t * 0.84) + p * 0.73,
        -0.15 + y * 0.54 + 0.16 * cos(t),
        t * 4.8 + p * 3,
        true,
      );
      ctx.globalAlpha = 1;
    }
    for (const [a, b, z] of dust) {
      const X = ((a + 0.02 * sin(t * z) + 1) % 1) * w,
        Y = ((b + 2 - (((t * 0.024 + scroll * 0.37) * z) % 1)) % 1) * h;
      ctx.fillStyle =
        "rgba(255," + (42 + z * 80) + ",35," + (0.14 + z * 0.61) + ")";
      ctx.beginPath();
      ctx.ellipse(X, Y, 0.35 + z * z, 1 + z * z * 2.3, 0.5, 0, PI * 2);
      ctx.fill();
    }
  }
  return {
    render,
    destroy() {
      ro.disconnect();
      window.removeEventListener("pointermove", pointer);
    },
  };
}
