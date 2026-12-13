import {useEffect,useRef} from 'react'

// Surface of a trefoil, sampled along the tangent's normal plane.
function surface(){
  const {cos,sin,hypot,PI}=Math, pts=[]
  for(let i=0;i<340;i++){
    const t=i*2*PI/340,x=sin(t)+2*sin(2*t),y=cos(t)-2*cos(2*t),z=-sin(3*t)
    const dx=cos(t)+4*cos(2*t),dy=-sin(t)+4*sin(2*t),dz=-3*cos(3*t)
    const l=hypot(dx,dy),m=hypot(l,dz)
    for(let j=0;j<64;j++){
      const a=j*PI/32,c=.67*cos(a),s=.67*sin(a)
      pts.push([x-dy/l*c-dz*dx/l/m*s,y+dx/l*c-dz*dy/l/m*s,z+l/m*s])
    }
  }
  return pts
}
export default function Knot(){
  const ref=useRef(null)
  useEffect(()=>{
    const el=ref.current,ctx=el.getContext('2d'),pts=surface(),{sin,cos}=Math
    const motion=matchMedia('(prefers-reduced-motion: reduce)')
    let frame,prev=0,angle=0,aim=0
    function draw(now){
      if(!motion.matches) frame=requestAnimationFrame(draw)
      if(now-prev<33 && prev)return
      prev=now
      angle+=(aim-angle)*.07
      const t=motion.matches?0:now*.00016,a=.48+angle+.24*sin(t*2),b=t-.35
      const ca=cos(a),sa=sin(a),cb=cos(b),sb=sin(b)
      ctx.clearRect(0,0,1100,1100)
      ctx.fillStyle='#899cff'
      for(const [x,y,z] of pts){
        const v=y*ca-z*sa,d=y*sa+z*ca,k=137*(1+d*.045),r=2.8+d*.56
        ctx.globalAlpha=Math.min(1,Math.max(.07,.42+d*.23))
        ctx.fillRect(550+(x*cb-v*sb)*k,545+(v*cb+x*sb)*k,r,r)
      }
    }
    const move=e=>{aim=(e.clientY/innerHeight-.5)*1.1}
    window.addEventListener('pointermove',move)
    draw(0)
    return ()=>{cancelAnimationFrame(frame);window.removeEventListener('pointermove',move)}
  },[])
  return <canvas ref={ref} width="1100" height="1100" aria-hidden="true"/>
}
