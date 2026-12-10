import {Suspense,useRef,useMemo} from 'react'
import {Canvas,useFrame} from '@react-three/fiber'
import {Environment,Lightformer,ContactShadows,Float,MeshDistortMaterial,Sparkles} from '@react-three/drei'
import Bottle from './Bottle'
import {pose} from './scroll'

const Berry=()=><group>{[[0,0,0],[.2,.1,0],[-.14,.17,.05],[.06,-.2,.08]].map((p,i)=><mesh key={i} position={p} scale={[1,1.25,1]}><sphereGeometry args={[.13,24,20]}/><meshPhysicalMaterial color="#ff7a00" roughness={.25} clearcoat={1}/></mesh>)}</group>
const Leaf=()=><mesh scale={[.12,.5,.03]}><sphereGeometry args={[1,24,16]}/><meshStandardMaterial color="#7fae2a" roughness={.5}/></mesh>
const Slice=()=><group rotation-x={1.2}>
 <mesh rotation-x={Math.PI/2}><cylinderGeometry args={[.4,.4,.09,40]}/><meshStandardMaterial color="#ffd500"/></mesh>
 <mesh position-z={.05}><ringGeometry args={[.34,.4,40]}/><meshBasicMaterial color="#ff5a00"/></mesh>
 {[0,1,2,3].map(i=><mesh key={i} position-z={.052} rotation-z={i*Math.PI/4}><planeGeometry args={[.68,.018]}/><meshBasicMaterial color="#fff6c2" side={2}/></mesh>)}</group>

function Fruits(){
 const ref=useRef()
 const items=useMemo(()=>Array.from({length:14},(_,i)=>{const a=i/14*Math.PI*2;return{p:[Math.cos(a)*(1.5+i%3*.45),Math.sin(a)*2.1,-.5+i%4*.35],T:[Berry,Leaf,Berry,Slice][i%4]}}),[])
 useFrame((_,dt)=>{const g=ref.current,v=pose.fruit;g.visible=v>.02;g.scale.setScalar(v);g.position.x=pose.x;g.rotation.z+=dt*.08})
 return <group ref={ref}>{items.map(({p,T},i)=><group key={i} position={p}><Float speed={2} rotationIntensity={2}><T/></Float></group>)}</group>
}
function Splash({color}){
 const ref=useRef()
 useFrame(()=>{ref.current.position.x=pose.x})
 return <group ref={ref}>{[[-1.2,1.3,-1,.22],[1.3,-.6,-.8,.3],[1,1.8,-1.5,.14],[-1.4,-1.5,-.5,.12]].map(([x,y,z,s],i)=><Float key={i} speed={3}><mesh position={[x,y,z]} scale={s}><sphereGeometry args={[1,48,48]}/><MeshDistortMaterial color={color} distort={.45} speed={3} roughness={.1}/></mesh></Float>)}</group>
}
export default function Scene({color}){
 return <div className="fixed inset-0 z-10 pointer-events-none">
  <Canvas camera={{position:[0,0,8],fov:38}} dpr={[1,1.6]} gl={{alpha:true}} eventSource={document.body} eventPrefix="client">
   <ambientLight intensity={.5}/><directionalLight position={[3,4,5]} intensity={2}/><pointLight position={[-4,1,-2]} color="#b6ff00" intensity={30}/>
   <Suspense fallback={null}><Bottle color={color}/></Suspense>
   <Fruits/><Splash color={color}/><Sparkles count={60} scale={[9,6,3]} size={2} color="#ffd500"/>
   <Environment resolution={256}>
    <Lightformer position={[-4,1,2]} scale={[1,7,1]} intensity={4}/><Lightformer position={[4,0,1]} scale={[.5,6,1]} intensity={3} color="#ffd500"/>
    <Lightformer position={[0,5,0]} scale={[6,1,1]} intensity={2} color="#ff5a00"/></Environment>
   <ContactShadows position={[0,-2.8,0]} opacity={.6} blur={2.5} scale={9}/>
  </Canvas></div>
}
