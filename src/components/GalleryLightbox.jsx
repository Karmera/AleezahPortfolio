import React, {useRef,useEffect,useState} from "react"

export const asset = path => path ? "./assets/" + path : undefined
export const movie = item => /\.(mp4|webm|mov)$/i.test(item.src)

export function Media({item, full=false}) {
  const [broken, setBroken] = useState(false)
  if(!item.src || broken) return <div className="empty" style={{aspectRatio:item.ratio || "16/9"}}><span aria-hidden="true">✧</span>{broken ? "Media unavailable" : item.title}</div>
  if(movie(item) && (full || !item.thumbnail)) return <video src={asset(item.src)} controls={full} muted={!full} playsInline preload="metadata" poster={asset(item.thumbnail)} aria-label={item.title} onError={()=>setBroken(true)}/>
  return <img src={asset(full ? item.src : item.thumbnail || item.src)} alt={item.alt || item.title} loading="lazy" onError={()=>setBroken(true)}/>
}

export default function GalleryLightbox({photos,index,setIndex}) {
  const ref=useRef(null), photo=photos[index]
  useEffect(()=>{if(photo) ref.current.showModal()},[!!photo])
  const move = delta => setIndex(i=>(i+delta+photos.length)%photos.length)
  return <dialog ref={ref} aria-label="Media viewer" onClose={()=>setIndex(-1)}
    onClick={e=>{if(e.target===ref.current)ref.current.close()}}
    onKeyDown={e=>{
      if(e.target.tagName==="VIDEO")return
      if(e.key==="ArrowLeft")move(-1)
      if(e.key==="ArrowRight")move(1)
    }}>
    {photo && <article><Media key={index} item={photo} full/>
      <div className="bar"><strong>{photo.title}</strong>
      {photos.length>1 && <><button onClick={()=>move(-1)}>Previous</button><button onClick={()=>move(1)}>Next</button></>}
      <button onClick={()=>ref.current.close()}>Close</button></div></article>}
  </dialog>
}
