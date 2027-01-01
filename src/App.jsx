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
function ShootingStars(){
  const ref=React.useRef(null)
  useEffect(()=>{
    if(!window.IntersectionObserver)return
    const observer=new IntersectionObserver(([entry])=>{
      entry.target.classList.toggle("shoot",entry.isIntersecting)
    },{rootMargin:"0px 0px -6% 0px"})
    observer.observe(ref.current)
    return ()=>observer.disconnect()
  },[])
  return <div className="crossing" ref={ref} aria-hidden="true"><i>✦</i><i>✦</i><i>✦</i></div>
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
    <p>{profile.intro}</p><div className="bar"><Link to="/projects">Explore projects</Link><Link to="/art">Art portfolio</Link></div></div>
  </div><ShootingStars/><section><h2>About me</h2>
    <p>I’m studying General Engineering at NYU, specializing in Robotics and Artificial Intelligence. I expect to graduate in July 2028.</p>
    <p>My tools include Python, C++, MATLAB, Unity, Unreal Engine, Maya, Blender and SOLIDWORKS. I earned my SOLIDWORKS Design Associate certification in December 2026.</p>
    <div className="bar">{profile.resume?<a href={asset(profile.resume)}>View résumé</a>:<Link to="/resume">View résumé</Link>}</div></section>
    <ShootingStars/><Projects/>
    <ShootingStars/><section><h2>Art highlights</h2>
      {highlights.length ? <Masonry items={highlights}/> : <p>My sketchbook, character designs, 2D animation, 3D models and animation.</p>}
      <div className="bar"><Link to="/art">Explore the gallery</Link></div>
    </section>
    <ShootingStars/><section className="contact"><h2>Contact me</h2>
      <p>Have a project in mind or an internship opportunity to share?</p>
      <a href={"mailto:"+profile.email}>{profile.email}</a>
    </section></>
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
