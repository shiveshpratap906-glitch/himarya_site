import {useState} from 'react'
import {motion,MotionConfig,AnimatePresence} from 'framer-motion'
import Scene from './Scene'
import {useScroll} from './scroll'

const flavours=[
 {name:'Sea buckthorn',color:'#ff8a00',note:'Tart, bright pulp concentrate. The HiMarya original.',live:true},
 {name:'Mountain citrus',color:'#ffd500',note:'Concept flavour. Sharp and sunny.'},
 {name:'Lime orchard',color:'#9bdc00',note:'Concept flavour. Green and zesty.'},
 {name:'Blood orange',color:'#e8320a',note:'Concept flavour. Deep and bittersweet.'}]
const Reveal=({children,className=''})=><motion.div className={'relative z-20 '+className} initial={{opacity:0,y:40}} whileInView={{opacity:1,y:0}} viewport={{amount:.3}} transition={{duration:.7}}>{children}</motion.div>
const Section=({id,className='',children})=><section id={id} className={'min-h-svh flex flex-col justify-end md:justify-center px-6 md:px-16 py-16 '+className}>{children}</section>
const H=({children})=><h2 className="text-6xl md:text-8xl mb-6">{children}</h2>

export default function App(){
 useScroll()
 const [i,setI]=useState(0),f=flavours[i]
 return <MotionConfig reducedMotion="user"><main>
  <Scene color={f.color}/>
  <nav className="fixed top-0 inset-x-0 z-30 flex justify-between items-center px-6 md:px-16 py-4">
   <a href="#hero" className="font-display text-3xl">HiMarya</a><a href="#product" className="glass rounded-full px-5 py-2 font-semibold">View bottle</a></nav>
  <section id="hero" className="relative h-svh bg-[radial-gradient(circle_at_50%_55%,#ff5a00_0%,#5c1f00_35%,#080808_70%)]">
   <h1 className="absolute top-24 inset-x-0 text-center text-[24vw] md:text-[17vw] text-sun">Wild gold</h1>
   <div className="absolute z-20 bottom-8 inset-x-6 md:inset-x-16 flex flex-col md:flex-row items-center md:items-end justify-between gap-4">
    <p className="max-w-xs text-lg text-center md:text-left">Sea buckthorn pulp, bottled bright. Scroll and give it a spin.</p>
    <a href="#flavours" className="btn">Explore flavours</a></div></section>
  <Section id="flavours"><Reveal className="max-w-md"><H>Pick your sunshine</H>
   <div className="flex flex-wrap gap-3">{flavours.map((x,k)=><button key={x.name} onClick={()=>setI(k)} aria-pressed={k===i} className="glass rounded-full px-4 py-2 font-semibold flex items-center gap-2 aria-pressed:border-lime"><span className="size-4 rounded-full" style={{background:x.color}}/>{x.name}</button>)}</div>
   <AnimatePresence mode="wait"><motion.p key={i} className="mt-6 text-xl" initial={{opacity:0,x:-20}} animate={{opacity:1,x:0}} exit={{opacity:0}}>{f.note}</motion.p></AnimatePresence></Reveal></Section>
  <Section id="ingredients" className="md:items-end bg-[radial-gradient(circle_at_25%_50%,#31470055,transparent_60%)]"><Reveal className="max-w-lg"><H>Small berry, loud flavour</H>
   <p className="text-xl text-white/80">Sea buckthorn grows in tight orange clusters among slender leaves. Its pulp is sharp, tangy and unmistakably vivid.</p></Reveal></Section>
  <Section id="product" className="md:items-end"><Reveal className="glass rounded-3xl p-6 md:p-10 w-full max-w-lg"><H>The bottle</H>
   <dl className="divide-y divide-white/15">{[['Product','Sea buckthorn pulp liquid concentrate'],['Net volume','300 ml'],['Category','Health supplement'],['Diet','Vegetarian']].map(([k,v])=><div key={k} className="flex justify-between gap-6 py-3"><dt className="text-white/60">{k}</dt><dd className="font-semibold text-right">{v}</dd></div>)}</dl></Reveal></Section>
  <section id="finale" className="relative min-h-svh bg-fire text-jet flex flex-col justify-end items-center text-center pb-10">
   <h2 className="absolute top-20 text-[23vw] text-sun">HiMarya</h2>
   <Reveal className="px-6"><p className="text-2xl font-extrabold mb-4">Pour a little mountain sunshine.</p><a href="#hero" className="btn !bg-jet !text-lime">Take another spin</a></Reveal></section>
 </main></MotionConfig>
}
