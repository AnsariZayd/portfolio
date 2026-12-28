import React from 'react'

// Each line is a cross-section of the same surface. Its control points
// rotate with depth to create the folds. Round for identical SSR and client paths.
const ribbons = Array.from({ length: 83 }, (_, i) => {
  const t=i/82, v=Math.sin(Math.PI*t), w=Math.sin(2*Math.PI*t)
  const path=[
    [-38,310-100*t+44*w],
    [92,333-88*t-38*v], [108+58*t,84+415*t], [221+55*t,147+178*t+50*w],
    [319+8*t,193+155*t-55*w], [344+65*t,422-384*t-71*v], [454+56*t,314-210*t-18*w],
    [573+40*t,194-118*t+14*v], [568+73*t,113+213*t], [745,159+77*t+50*w]
  ]
  // Match the tangents at both joins without losing the outer curve.
  for(const j of [3,6]){
    for(const k of [0,1]){
      const a=path[j-1][k], b=path[j+1][k]
      const midpoint=(a+2*path[j][k]+b)/4
      path[j][k]=midpoint
      path[j-1][k]=midpoint-(b-a)/2
      path[j+1][k]=midpoint+(b-a)/2
    }
  }
  const d=path.map(([x,y],j)=>(j===0?'M':j%3===1?'C':' ')+x.toFixed(1)+','+y.toFixed(1)).join('')
  return {d,opacity:(.38+.34*v).toFixed(2)}
})

export function DataFlow(){
  return <svg className="flow" viewBox="0 0 700 458" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="spectrum" x1="0" y1="0" x2="710" y2="0" gradientUnits="userSpaceOnUse">
        <stop stopColor="#588aff" stopOpacity="0"/><stop offset=".19" stopColor="#188aff"/>
        <stop offset=".42" stopColor="#4932ed"/><stop offset=".62" stopColor="#993be6"/>
        <stop offset=".81" stopColor="#495cfd"/><stop offset="1" stopColor="#0ca7e9" stopOpacity=".1"/>
      </linearGradient>
      <linearGradient id="current" x1="0" y1="0" x2="700" y2="0" gradientUnits="userSpaceOnUse">
        <stop stopColor="#18bcca" stopOpacity="0"/><stop offset=".24" stopColor="#2bc3e5"/>
        <stop offset=".53" stopColor="#5367f4"/><stop offset=".8" stopColor="#6648ff"/>
        <stop offset="1" stopColor="#b75cd5" stopOpacity="0"/>
      </linearGradient>
      <pattern id="samples" width="17" height="17" patternUnits="userSpaceOnUse">
        <circle cx="8" cy="8" r="1.05" fill="#6465cc"/>
      </pattern>
    </defs>
    <ellipse cx="366" cy="220" rx="325" ry="194" fill="url(#samples)" opacity=".2"/>
    <g stroke="url(#current)" strokeLinecap="round">
      {Array.from({length:29},(_,i)=><path key={i} strokeDasharray="0.1 7" strokeWidth="2.1" opacity=".56"
        d={'M0 '+(245+4*i)+' C188 '+(448-8*i)+' 187 '+(34-2*i)+' 357 '+(207+3*i)+' S556 '+(364-5*i)+' 740 '+(37+5*i)}/>)}
    </g>
    <g stroke="url(#spectrum)">
      {ribbons.map(({d,opacity},i)=><path key={i} d={d} opacity={opacity} strokeWidth={i%10===0?1.7:1.18}/>)}
    </g>
    <g strokeLinecap="round">
      {[4,19,36,65,79].map((idx,i)=><path key={idx} d={ribbons[idx].d} className="signal" style={{animationDelay:-i*1.4+'s'}}
        pathLength="1000" strokeDasharray={'0.2 '+(207+53*i)} strokeDashoffset={-41*i} strokeWidth={i%2===0?7:5} stroke={i%2===0?'#3726d1':'#1283ee'}/>)}
    </g>
  </svg>
}
