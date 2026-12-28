import React from 'react'

// All three layers use the same isometric coordinate system.
const ticks = Array.from({length: 17}, (_, i) => i - 8)
const nodes = [[-90,20],[-75,-68],[-13,-31],[14,-97],[71,-61],[98,15],[36,28],[30,94],[-40,77],[-18,14],[-102,-25],[61,68]]
const edges = [[0,8],[0,9],[0,10],[1,2],[1,10],[2,3],[2,4],[2,6],[2,9],[2,10],[3,4],[4,5],[4,6],[5,6],[5,11],[6,7],[6,9],[6,11],[7,8],[7,11],[8,9],[9,10]]
const layers = [
  ['AI agents', 117, '#73efe5', 0],
  ['Local LLMs', 259, '#84afff', 1],
  ['Data pipelines', 385, '#bca7ff', 2]
]
const proj='matrix(.84 .43 -.84 .43 0 0)'
function Surface({i, color}) {
  if (i === 0) return <g>
    {edges.map(([a,b]) => <line key={a+'-'+b} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke={color} strokeWidth="1.6" opacity=".76"/>)}
    {nodes.map(([x,y],j) => <g key={j} transform={'translate('+x+' '+y+')'}>
      <circle r={j===2?28:19} fill="url(#spark)" />
      <circle r={j===2?9:5} fill="#e3fffd" stroke={color} strokeWidth="2"/>
    </g>)}
  </g>
  if (i === 1) return <g transform="translate(10 10)">
    {[0,90,180,270].map(a=><g key={a} transform={'rotate('+a+')'}>
      {ticks.slice(1,-1).map(t=><path key={t} d={'M'+t*6+' -49v-13l'+t*4+' -23v-'+(14+Math.abs(t%4)*7)} stroke={color} opacity=".68" strokeWidth="1.3" fill="none"/>)}
      {ticks.slice(1,-1).map(t=><rect key={t} x={t*6-1.6} y="-60" width="3.2" height="12" fill="#c0e5ff"/>)}
    </g>)}
    <rect x="-53" y="-53" width="106" height="106" rx="8" fill="#1a377e" stroke="#cffcff" strokeWidth="2.5"/>
    <rect x="-43" y="-43" width="86" height="86" rx="6" fill="url(#chip)" stroke={color}/>
    <path d="M-26 18l14-38h8L10 18M-21 6H4 M22-20V18" fill="none" stroke="#fff" strokeWidth="7"/>
  </g>
  return <g>{ticks.slice(1,-1).map(x=>ticks.slice(1,-1).map(y=>
    <rect key={x+','+y} x={x*16-6} y={y*16-6} width="12" height="12" rx="1.5" fill={(y+x+9)%5===0?'#f6efff':color} opacity={.12+.61*Math.pow(Math.sin(.25*x+.4*y),2)}/>
  ))}</g>
}

function Plate({layer, onSelect}) {
  const [name, y, color, i] = layer
  const plane = 'url(#plate'+i+')'
  return <g transform={'translate(326 '+y+')'} className="plane" onClick={()=>onSelect(i)}>
    <g className="float">
      <ellipse cx="0" cy="4" rx="252" ry="121" fill={'url(#glow'+i+')'}/>
      {[12,8,4,0].map(offset=><rect key={offset} transform={'translate(0 '+offset+') '+proj} x="-133" y="-133" width="266" height="266" rx="17" fill={offset===0?plane:'#0d2549'} stroke={color} strokeWidth={offset===0?1.9:.85} opacity={offset===0?1:.56}/>)}
      <g transform={proj}>
        <rect x="-126" y="-126" width="252" height="252" rx="14" fill="url(#microgrid)" opacity=".58" stroke={color}/>
        <Surface i={i} color={color}/>
      </g>
    </g>
  </g>
}
export function Diagram({onSelect}) {
  return <div className="diagram">
    <svg viewBox="0 0 650 530" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="spark"><stop stopColor="#a5ffff"/><stop offset="1" stopColor="#3ff4ff" stopOpacity="0"/></radialGradient>
        <linearGradient id="chip" x2="1" y2="1"><stop stopColor="#679cff"/><stop offset="1" stopColor="#3449ae"/></linearGradient>
        {layers.map(([, ,c,i])=><React.Fragment key={i}>
          <linearGradient id={'plate'+i} x1="0" y1="0" x2=".85" y2="1">
            <stop stopColor={['#215469','#203967','#312469'][i]} stopOpacity=".95"/>
            <stop offset=".52" stopColor="#0c1e3e" stopOpacity=".92"/><stop offset="1" stopColor={c} stopOpacity=".42"/>
          </linearGradient>
          <radialGradient id={'glow'+i}><stop stopColor={c} stopOpacity=".8"/><stop offset="1" stopColor={c} stopOpacity="0"/></radialGradient>
        </React.Fragment>)}
        <pattern id="microgrid" patternUnits="userSpaceOnUse" width="16" height="16"><path d="M0 16V0H16" stroke="#b4ecff" strokeWidth=".6" opacity=".38"/></pattern>
      </defs>
      <g stroke="#8198ff" strokeWidth=".8" opacity=".5">
        {[-1,1].map(side=><g key={side} transform={'translate(326 382) scale('+side+' 1)'}>
          {ticks.slice(0,7).map((t,j)=><path key={j} d={'M123 '+(23+j*8)+' l78 40 h'+(16+j*4)+' l'+(66-j*3)+' 34'} />)}
          <path d="M210 0V-265 M0 -116V-342 M0 114V-112" strokeDasharray="5 7"/>
          <path d="M0 136L261 0 0-133" opacity=".65"/>
        </g>)}
      </g>
      {[...layers].reverse().map(layer=><Plate key={layer[0]} layer={layer} onSelect={onSelect}/>)}
      {['M432 77l59-26h50','M144 246l-34-27H47','M477 416l49 31h44'].map((d,i)=><g key={d} pointerEvents="none">
        <path d={d} stroke={layers[i][2]} strokeWidth="1.5"/>
        <circle cx={[432,144,477][i]} cy={[77,246,416][i]} r="6" fill="#0a1733" stroke={layers[i][2]} strokeWidth="2.5"/>
      </g>)}
    </svg>
    {layers.map(([name,,c,i])=><button key={name} onClick={()=>onSelect(i)} aria-label={'Explore '+name} className={'label label'+i} style={{'--tint':c}}>{name} <span aria-hidden="true">↗</span></button>)}
  </div>
}
