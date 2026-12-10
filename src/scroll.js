import {useEffect} from 'react'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
gsap.registerPlugin(ScrollTrigger)

export const pose={x:0,y:-.2,s:1,rx:0,ry:0,rz:-.12,fruit:0}
const ids=['hero','flavours','ingredients','product','finale']
// one pose per section
const desktop=[
 {x:0,y:-.2,s:1,rx:0,ry:0,rz:-.12,fruit:0},
 {x:1.9,y:0,s:.95,rx:.1,ry:6.28,rz:.22,fruit:0},
 {x:-1.8,y:0,s:.9,rx:-.1,ry:9.8,rz:-.25,fruit:1},
 {x:-1.5,y:.1,s:1.25,rx:0,ry:12.57,rz:0,fruit:0},
 {x:0,y:.55,s:.8,rx:0,ry:18.85,rz:0,fruit:.5}]
const mobile=desktop.map((p,i)=>({...p,x:[0,.35,-.35,0,0][i],y:[.2,.9,.9,.9,.8][i],s:[.62,.6,.55,.7,.55][i]}))

export function useScroll(){
 useEffect(()=>{
  const calm=matchMedia('(prefers-reduced-motion: reduce)').matches
  const lenis=calm?null:new Lenis({anchors:true})
  const tick=t=>lenis?.raf(t*1000)
  lenis?.on('scroll',ScrollTrigger.update); gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0)
  const mm=gsap.matchMedia()
  const build=frames=>()=>{
   Object.assign(pose,frames[0])
   ids.slice(1).forEach((id,i)=>gsap.fromTo(pose,{...frames[i]},{...frames[i+1],ease:'power1.inOut',immediateRender:false,
    scrollTrigger:{trigger:'#'+id,start:'top bottom',end:'top top',scrub:true}}))
  }
  mm.add('(min-width: 768px)',build(desktop)); mm.add('(max-width: 767px)',build(mobile))
  return()=>{mm.revert();gsap.ticker.remove(tick);lenis?.destroy()}
 },[])
}
