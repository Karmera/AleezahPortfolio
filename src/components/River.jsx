import React,{useEffect,useRef} from "react"

// A continuous path in document coordinates, painted only inside the viewport.
export default function River({paused}){
 const canvas=useRef(null)
 useEffect(()=>{
  const el=canvas.current, ctx=el.getContext("2d")
  let w,h,points,frame,dirty=true,last=-100
  function measure(){
   w=innerWidth; h=innerHeight
   const scale=Math.min(devicePixelRatio,1.5)
   el.width=w*scale;el.height=h*scale
   ctx.setTransform(scale,0,0,scale,0,0)
   points=Array.from(document.querySelectorAll("[data-river]"),node=>{
    const r=node.getBoundingClientRect()
    return [r.top+scrollY+r.height/2,w<720?.92:Number(node.dataset.river)]
   })
   dirty=true
  }
  function center(y){
   const i=points.findIndex(p=>p[0]>y)
   if(i<0)return points.at(-1)[1]*w
   if(!i)return points[0][1]*w
   const [a,x]=points[i-1], [b,z]=points[i], f=(y-a)/(b-a)
   return w*(x+(z-x)*f*f*(3-2*f))
  }
  function paint(ms){
   frame=0
   if(!paused)frame=requestAnimationFrame(paint)
   if(!dirty&&ms-last<32)return
   last=ms; dirty=false
   if(!points.length)return
   const t=paused?0:ms/1000, size=Math.min(90,w*.075)
   ctx.clearRect(0,0,w,h)
   const curve=[]
   for(let y=-12;y<h+20;y+=10)curve.push([center(y+scrollY),y])
   ctx.globalCompositeOperation="lighter"
   for(let i=-3;i<34;i++){
    ctx.beginPath()
    for(const [x,y] of curve){
     const v=(y+scrollY)/155
     ctx.lineTo(x+size*(i<0?0:Math.sin(i*5)*.63+.24*Math.sin(v-t*.46+i*.13)+.12*Math.cos(v*2+i)),y)
    }
    ctx.strokeStyle=i<0?"#5846bd10":i%7===0?"#eebe7466":"#999cff42"
    ctx.lineWidth=i<0?size*(-i)*.94:.5+i%3*.38
    ctx.stroke()
   }
   for(let i=0;i<180;i++){
    const y=((i*137.83+t*(12+i%48)-scrollY)%(h+20)+h+20)%(h+20)-10
    const x=i%3?center(y+scrollY)+size*Math.sin(i*23+y*.004)*1.2:w*((i*.618)%1)
    ctx.fillStyle=i%4?"#ced9ff99":"#ffda94"
    const r=i%12?1:2.4
    ctx.fillRect(x-r,y-.55,r*2,1.1);ctx.fillRect(x-.55,y-r,1.1,r*2)
   }
  }
  function refresh(){dirty=true;if(!frame)frame=requestAnimationFrame(paint)}
  const observer=new ResizeObserver(()=>{measure();refresh()})
  observer.observe(document.body)
  window.addEventListener("scroll",refresh,{passive:true})
  window.addEventListener("resize",measure)
  measure();refresh()
  return ()=>{observer.disconnect();cancelAnimationFrame(frame);window.removeEventListener("scroll",refresh);window.removeEventListener("resize",measure)}
 },[paused])
 return <canvas ref={canvas} aria-hidden="true" className="river"/>
}
