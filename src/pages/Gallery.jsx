import React,{useState} from "react"
import {galleryData} from "./galleryData"
import GalleryLightbox,{Media,movie} from "../components/GalleryLightbox"
import "./Gallery.css"

export function Masonry({items}) {
  const [index,setIndex]=useState(-1)
  const photos=items.filter(item=>item.src)
  return <>
    <div className="masonry">{items.map((item,i)=>
      <div className="piece" key={i}>
        {item.src ? <button className="thumb" onClick={()=>setIndex(photos.indexOf(item))}>
          <Media item={item}/><span>{movie(item)?"Play · ":""}{item.title}</span>
        </button> : <Media item={item}/>}
      </div>)}</div>
    <GalleryLightbox photos={photos} index={index} setIndex={setIndex}/>
  </>
}
export default function Gallery(){
  const [filter,setFilter]=useState("All")
  const items=galleryData.filter(g=>filter==="All"||g.title===filter).flatMap(g=>g.images)
  return <section><h1>Art portfolio</h1>
    <div className="bar">{["All",...galleryData.map(g=>g.title)].map(name=>
      <button key={name} aria-pressed={filter===name} onClick={()=>setFilter(name)}>{name}</button>)}</div>
    {!items.some(i=>i.src)&&<p>Gallery preview · Artwork coming soon</p>}
    <Masonry key={filter} items={items}/>
  </section>
}
