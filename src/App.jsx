import {experience,introduction} from "./pages/experience"
import React,{useEffect,useState} from "react"
import {createRoot} from "react-dom/client"
import {HashRouter,Routes,Route,Link,useLocation,useParams} from "react-router-dom"
import {projects,profile,galleryData} from "./pages/galleryData"
import Gallery,{Masonry} from "./pages/Gallery"
import {asset,Media} from "./components/GalleryLightbox"

function Projects(){
  return <section><h2>Selected projects</h2><div className="grid">{projects.map(p=>
    <Link key={p.id} to={"/projects/"+p.id} className="project">
      {p.cover && <Media item={{src:p.cover,title:p.title}}/>}
      <small>{p.role}</small><h3>{p.title}</h3><p>{p.summary}</p>
    </Link>)}</div></section>
}
function Detail(){
  const {id}=useParams(), p=projects.find(x=>x.id===id)
  if(!p)return <Projects/>
  return <section><Link to="/projects">All projects</Link><h1>{p.title}</h1>
    <small>{p.role}</small><p>{p.summary}</p>
    {p.cover&&<Media item={{src:p.cover,title:p.title}} full/>}
    <h3>My role</h3><p>{p.work}</p><h3>Process</h3><p>{p.process}</p>
    <small>{p.tools.join(" · ")}</small>{p.result&&<p>{p.result}</p>}
    <Masonry items={p.images}/>{p.link&&<a href={p.link}>Visit project</a>}</section>
}
function Reveal({children, className=""}){
  const ref=React.useRef(null)
  React.useLayoutEffect(()=>{
    const node=ref.current
    if(!window.IntersectionObserver || node.getBoundingClientRect().bottom<0)return
    node.classList.add("waiting")
    const observer=new IntersectionObserver(([entry])=>{
      if(entry.isIntersecting){
        node.classList.remove("waiting")
        observer.disconnect()
      }
    },{rootMargin:"0px 0px -5% 0px"})
    observer.observe(node)
    return ()=>observer.disconnect()
  },[])
  return <div className={"reveal "+className} ref={ref}>{children}</div>
}

function ShootingStars(){
  const ref=React.useRef(null)
  useEffect(()=>{
    if(!window.IntersectionObserver)return
    const node=ref.current
    const observer=new IntersectionObserver(([entry])=>{
      if(entry.isIntersecting && !node.closest(".paused")){
        node.querySelectorAll("animate,animateMotion").forEach(anim=>anim.beginElement?.())
      }
    },{threshold:.32})
    observer.observe(node)
    return ()=>observer.disconnect()
  },[])
  return <div ref={ref} className="crossing" aria-hidden="true">
    <svg viewBox="0 0 1000 150" width="100%" height="100%" preserveAspectRatio="none">
      {["M-10 104 Q430 -62 1010 99","M-10 124 Q450 -28 1010 111","M-10 139 Q520 7 1010 134"].map((path,i)=>{
        const duration=1.12+i*.16+"s"
        const timing={begin:"indefinite",dur:duration,fill:"remove"}
        return <g key={path} fill={i===1?"#d2daff":"#f5d490"} opacity="0">
          <animate {...timing} attributeName="opacity" values="0;1;1;0" keyTimes="0;.12;.78;1"/>
          {[.2,.12,.06].map((length,j)=><path key={j} d={path} fill="none" stroke={i===1?"#cbd6ff":"#ffe2a6"} strokeWidth={1+j*.6} opacity={.28+j*.19} pathLength="1" strokeDasharray={length+" 2"}>
            <animate {...timing} attributeName="stroke-dashoffset" from={length} to={length-1}/>
          </path>)}
          <g><animateMotion {...timing} path={path} calcMode="paced"/>
            <path transform={"scale("+(1-i*.16)+")"} d="M0 -11 Q1 -1 10 0 Q1 1 0 11 Q-1 1 -10 0 Q-1 -1 0 -11"/>
          </g>
        </g>
      })}
    </svg>
  </div>
}

function Experience(){
  return <section className="experience">
    <Reveal><h2>Experience</h2></Reveal>
    {experience.map((item,i)=>{
      const project=projects.find(p=>p.id===item.id)
      const src=item.image||project?.cover
      return <Reveal key={item.id} className={"position "+(i%2?"reverse":"")}>
        <div className="visual">{src?<Media item={{src,title:item.organization,alt:item.alt||item.subject}}/>:
          <div className="empty"><span aria-hidden="true">✧</span>{item.subject}</div>}</div>
        <article><small>{item.dates}</small><h3>{item.organization}</h3><strong>{item.role}</strong>
          <p>{item.text}</p>{project&&<Link to={"/projects/"+item.id}>View project</Link>}
        </article>
      </Reveal>
    })}
  </section>
}
function Resume(){
  return <section className="cv"><h1>{profile.name}</h1><a href={"mailto:"+profile.email}>{profile.email}</a>
    <h3>Education</h3><p>NYU · B.S. in General Engineering, Robotics and Artificial Intelligence · Expected July 2028</p>
    <h3>Experience and projects</h3>
    {projects.map(p=><article key={p.id}><b>{p.title}</b> · {p.role}<p>{p.work} {p.result}</p></article>)}
    <h3>Skills and certification</h3><p>Python, C++, JavaScript, MATLAB, Unity, Unreal Engine, Blender, Maya and SOLIDWORKS. Certified SOLIDWORKS Associate, December 2026.</p>
    <button onClick={()=>window.print()}>Print or save PDF</button></section>
}
function Home(){
  const highlights=galleryData.flatMap(g=>g.images.filter(i=>i.src).slice(0,1)).slice(0,3)

  return <><div className="hero">
    <div className="sky" style={{backgroundImage:"url("+asset(profile.sky)+")"}}/>
    <div className="stars" aria-hidden="true">{[7,19,34,51,67,79,92].map((x,i)=>
      <i key={x} style={{left:x+"%",height:[24,12,18,9,21,32,16][i]+"%",animationDelay:-i*1.4+"s"}}>✦</i>)}</div>
    <div className="intro"><h1>Hi, I’m <em>{profile.name.split(" ")[0]}.</em></h1>
    <p>{introduction}</p><div className="bar"><Link to="/projects">Explore projects</Link><Link to="/art">Art portfolio</Link></div></div>
  </div><ShootingStars/><Reveal><section><h2>About me</h2>
    <p>I’m pursuing a B.S. in General Engineering at NYU and expect to graduate in July 2028. I’m particularly interested in how robots use sensor data to make decisions, from tracking a drone’s battery level to adjusting growing conditions for crops.</p>
    <p>I also design characters and animate scenes for an independent game about social anxiety. I use Unity and Unreal Engine for game development, and I earned my SOLIDWORKS Design Associate certification in December 2026.</p>
    <div className="bar">{profile.resume?<a href={asset(profile.resume)}>View résumé</a>:<Link to="/resume">View résumé</Link>}</div></section>
    </Reveal><ShootingStars/><Experience/><ShootingStars/><Reveal><Projects/></Reveal>
    <ShootingStars/><Reveal><section><h2>Art highlights</h2>
      {highlights.length ? <Masonry items={highlights}/> : <p>My sketchbook, character designs, 2D animation, 3D models and animation.</p>}
      <div className="bar"><Link to="/art">Explore the gallery</Link></div>
    </section>
    </Reveal><ShootingStars/><Reveal><section className="contact"><h2>Contact me</h2>
      <p>Have a project in mind or an internship opportunity to share?</p>
      <a href={"mailto:"+profile.email}>{profile.email}</a>
    </section></Reveal></>
}
function App(){
  const {pathname}=useLocation()
  const [paused,setPaused]=useState(()=>matchMedia("(prefers-reduced-motion: reduce)").matches)
  useEffect(()=>{window.scrollTo(0,0)},[pathname])
  return <div className={paused?"paused":""}>
    <header><Link to="/">✦　{profile.name}</Link><nav><Link to="/projects">Projects</Link><Link to="/art">Art portfolio</Link><a href={"mailto:"+profile.email}>Contact</a></nav>
    <button onClick={()=>setPaused(!paused)}>{paused?"Enable motion":"Pause motion"}</button></header>
    <main key={pathname}><Routes><Route path="/resume" element={<Resume/>}/>
      <Route path="/" element={<Home/>}/><Route path="/projects" element={<Projects/>}/>
      <Route path="/projects/:id" element={<Detail/>}/><Route path="/art" element={<Gallery/>}/>
      <Route path="*" element={<Home/>}/>
    </Routes></main>
    <footer><Link to="/">{profile.name}</Link></footer>
  </div>
}
createRoot(document.getElementById("root")).render(<HashRouter><App/></HashRouter>)
