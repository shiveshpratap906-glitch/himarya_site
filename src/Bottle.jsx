import {useMemo,useRef,useLayoutEffect} from 'react'
import {useFrame} from '@react-three/fiber'
import {useTexture} from '@react-three/drei'
import * as THREE from 'three'
import {pose} from './scroll'
import labelUrl from './label.png'

// [radius, y] traced from the real bottle
const P=[[0,-2.37],[.55,-2.37],[.63,-2.3],[.65,-2.13],[.65,-.47],[.62,.03],[.52,.67],[.4,1.27],[.31,1.67],[.28,1.93],[.28,2.05]]
const lathe=pts=>pts.map(([r,y])=>new THREE.Vector2(r,y))
const radius=y=>{const i=P.findIndex((p,k)=>k>2&&p[1]>=y);const [a,b]=[P[i-1],P[i]];return a[0]+(b[0]-a[0])*(y-a[1])/(b[1]-a[1])}
const labelPts=lathe(Array.from({length:40},(_,i)=>{const y=-1.95+i*2.17/39;return[radius(y)+.012,y]}))

function Drops({n=260}){
 const ref=useRef()
 useLayoutEffect(()=>{
  const o=new THREE.Object3D()
  for(let i=0;i<n;i++){
   const y=-2.1+Math.random()*3.2,a=Math.random()*Math.PI*2,r=radius(y)+.018,s=.008+Math.random()**3*.03
   o.position.set(Math.sin(a)*r,y,Math.cos(a)*r);o.rotation.set(0,a,0);o.scale.set(s,s*1.35,s*.5);o.updateMatrix()
   ref.current.setMatrixAt(i,o.matrix)
  }
  ref.current.instanceMatrix.needsUpdate=true
 },[n])
 return <instancedMesh ref={ref} args={[null,null,n]}><sphereGeometry args={[1,10,8]}/>
  <meshPhysicalMaterial color="#fff" transparent opacity={.5} roughness={0} clearcoat={1} depthWrite={false}/></instancedMesh>
}

export default function Bottle({color}){
 const root=useRef(),body=useRef(),liquid=useRef(),top=useRef()
 const label=useTexture(labelUrl,t=>{t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8})
 const glass=useMemo(()=>lathe(P),[])
 const juice=useMemo(()=>lathe([...P.filter(p=>p[1]<1.4).map(([r,y])=>[r*.95,y+.04]),[.33,1.55]]),[])
 const target=useMemo(()=>new THREE.Color(),[])
 useFrame(({clock,pointer},dt)=>{
  const g=root.current,k=1-Math.exp(-6*dt),t=clock.elapsedTime
  g.position.x=THREE.MathUtils.lerp(g.position.x,pose.x,k)
  g.position.y=THREE.MathUtils.lerp(g.position.y,pose.y+Math.sin(t*1.2)*.07,k)
  g.scale.setScalar(THREE.MathUtils.lerp(g.scale.x,pose.s,k))
  g.rotation.x=THREE.MathUtils.lerp(g.rotation.x,pose.rx,k)
  g.rotation.z=THREE.MathUtils.lerp(g.rotation.z,pose.rz,k)
  body.current.rotation.y=THREE.MathUtils.lerp(body.current.rotation.y,pose.ry+pointer.x*.25,k)
  liquid.current.color.lerp(target.set(color),k);top.current.material.color.copy(liquid.current.color)
  // juice surface stays roughly level while the bottle tilts
  top.current.rotation.set(-Math.PI/2-g.rotation.x*.7+Math.sin(t*3)*.03,-g.rotation.z*.7,0)
 })
 return <group ref={root}><group ref={body}>
  <mesh><latheGeometry args={[juice,64]}/><meshPhysicalMaterial ref={liquid} color="#ff8a00" roughness={.28} clearcoat={1}/></mesh>
  <mesh ref={top} position-y={1.55}><circleGeometry args={[.33,48]}/><meshStandardMaterial side={2}/></mesh>
  <mesh renderOrder={2}><latheGeometry args={[glass,64]}/><meshPhysicalMaterial color="#fff" transparent opacity={.16} roughness={0} clearcoat={1} envMapIntensity={2.5} depthWrite={false}/></mesh>
  {[-.8,Math.PI-.8].map(p=><mesh key={p} renderOrder={3}><latheGeometry args={[labelPts,48,p,1.6]}/><meshBasicMaterial map={label} transparent depthWrite={false} toneMapped={false}/></mesh>)}
  <Drops/>
  <mesh position-y={2.2}><cylinderGeometry args={[.33,.33,.36,48]}/><meshStandardMaterial color="#0b0b0b" metalness={.8} roughness={.3}/></mesh>
  {Array.from({length:40},(_,i)=>{const a=i/40*Math.PI*2;return <mesh key={i} position={[Math.sin(a)*.33,2.18,Math.cos(a)*.33]} rotation-y={a}><boxGeometry args={[.018,.24,.018]}/><meshStandardMaterial color="#222" metalness={.8} roughness={.35}/></mesh>})}
 </group></group>
}
