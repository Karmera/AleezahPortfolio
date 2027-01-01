import React,{useEffect,useState} from "react"
import {createRoot} from "react-dom/client"
import {HashRouter,Routes,Route,Link,useLocation,useParams} from "react-router-dom"
import {projects,profile} from "./pages/galleryData"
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
function Home(){
  return <><div className="hero">
    <div className="sky" style={{backgroundImage:"url("+asset(profile.sky)+")"}}/>
    <div className="stars" aria-hidden="true">{[7,19,34,51,67,79,92].map((x,i)=>
      <i key={x} style={{left:x+"%",height:[24,12,18,9,21,32,16][i]+"%",animationDelay:-i*1.4+"s"}}>✦</i>)}</div>
    <div className="intro"><h1>Hi, I’m <em>{profile.name.split(" ")[0]}.</em></h1>
    <p>{profile.intro}</p><div className="bar"><Link to="/projects">Explore projects</Link><Link to="/art">Art portfolio</Link></div></div>
  </div><Projects/><section><h2>About me</h2>
    <p>I’m studying General Engineering at NYU, specializing in Robotics and Artificial Intelligence with a minor in Robotics. I expect to graduate in July 2028.</p>
    <p>My tools include Python, C++, MATLAB, Unity, Unreal Engine, Maya, Blender and SOLIDWORKS. I earned my SOLIDWORKS Design Associate certification in December 2026.</p>
    {profile.resume&&<a href={asset(profile.resume)}>Résumé</a>}</section></>
}
function App(){
  const {pathname}=useLocation()
  const [paused,setPaused]=useState(()=>matchMedia("(prefers-reduced-motion: reduce)").matches)
  useEffect(()=>{window.scrollTo(0,0)},[pathname])
  return <div className={paused?"paused":""}>
    <header><Link to="/">✦　{profile.name}</Link><nav><Link to="/projects">Projects</Link><Link to="/art">Art portfolio</Link><a href={"mailto:"+profile.email}>Contact</a></nav>
    <button onClick={()=>setPaused(!paused)}>{paused?"Enable motion":"Pause motion"}</button></header>
    <main key={pathname}><Routes>
      <Route path="/" element={<Home/>}/><Route path="/projects" element={<Projects/>}/>
      <Route path="/projects/:id" element={<Detail/>}/><Route path="/art" element={<Gallery/>}/>
      <Route path="*" element={<Home/>}/>
    </Routes></main>
    <footer><a href={"mailto:"+profile.email}>{profile.email}</a></footer>
  </div>
}
createRoot(document.getElementById("root")).render(<HashRouter><App/></HashRouter>)
