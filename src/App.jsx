import React, { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowDownToLine, ArrowUpRight, ArrowUp, ArrowRight, Menu, X, ChevronDown, Github, Linkedin, Mail, Copy, Check, MapPin, Award, Trophy, FileText, CircleCheck, Play, Braces, Boxes, Database, CircuitBoard } from 'lucide-react'
import { me, projects, roles, research, credentials, badges, skills } from './data.js'
import { Diagram } from './Diagram.jsx'

const profile = me.links.LinkedIn
const navigation = ['Projects', 'Experience', 'Research', 'Credentials', 'Contact']
const featured = projects.slice(0,3)
const groups = ['All', ...new Set(projects.map(p=>p.category))]
function External({href, children, className, ...props}) {
  return <a className={className} href={href} rel="noopener noreferrer" target="_blank" {...props}>{children}</a>
}
function Header() {
  const [open,setOpen]=useState(false)
  const toggle=useRef(null)
  return <header onKeyDown={e=>{if(e.key==='Escape'){setOpen(false);toggle.current?.focus()}}}>
    <div className="wrap bar">
      <a href="#top" className="brand" aria-label="Zayd Ansari, home" onClick={()=>setOpen(false)}><img src="/brand.svg" alt="" width="44" height="44" /></a>
      <nav className={open?'active':''} id="main-nav" aria-label="Main">
        {navigation.map(n=><a key={n} href={'#'+n.toLowerCase()} onClick={()=>setOpen(false)}>{n}</a>)}
      </nav>
      <a className="button resume" download="Zayd-Ansari-Resume.pdf" href="/resume.pdf" onClick={()=>setOpen(false)}><ArrowDownToLine size={17}/>Resume</a>
      <button ref={toggle} className="menu" aria-label={open?'Close menu':'Open menu'} aria-controls="main-nav" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
    </div>
  </header>
}

function Hero({select}) {
  return <section id="about" className="wrap hero">
    <div className="intro">
      <div className="signature">
        <div className="portrait"><img src="/profile.jpg" alt="Zayd Ansari" width="2156" height="2880" /></div>
        <div><strong>Software Engineer at iLink Digital</strong><span><MapPin size={14}/> Pune, India</span></div>
      </div>
      <h1>Zayd Ansari</h1>
      <p className="specialty">Generative AI &amp; Data Engineering</p>
      <p className="lead">I build AI agents in Python for Power BI. My Microsoft Fabric pipelines have processed 1M+ records for 15+ dashboards.</p>
      <div className="actions">
        <a href="#projects" className="button primary">View projects <ArrowDown size={18}/></a>
        <External href={me.links.GitHub} className="social" aria-label="GitHub"><Github/>GitHub</External>
        <External href={profile} className="social" aria-label="LinkedIn"><Linkedin/>LinkedIn</External>
      </div>
    </div>
    <Diagram onSelect={select}/>
  </section>
}

function Example({project:p}) {
  const [step,setStep]=useState(0)
  return <div className="example">
    <h3>{p.example}</h3>
    <div className="steps" role="group" aria-label="Example steps">{p.steps.map(([title],i)=>
      <button key={title} aria-pressed={step===i} onClick={()=>setStep(i)}>{title}</button>)}</div>
    <p aria-live="polite">{p.steps[step][1]}</p>
  </div>
}
function CaseStudy({project:p, close}) {
  const dialog=useRef(null)
  useEffect(()=>{
    const el=dialog.current
    el.showModal()
    const before=document.body.style.overflow
    document.body.style.overflow='hidden'
    return ()=>{el.close();document.body.style.overflow=before}
  },[])
  return <dialog ref={dialog} aria-labelledby="case-title" onCancel={close} onClick={e=>{if(e.target===dialog.current)close()}}>
    <div className="case">
      <div className="case-top"><span>{p.work}</span><button className="close" onClick={close} aria-label="Close case study"><X /></button></div>
      <h2 id="case-title">{p.title}</h2>
      <p className="question">{p.task}</p>
      <p>{p.answer}</p>
      <Example project={p}/>
      <p className="result"><CircleCheck size={21}/>{p.result}</p>
      <div className="links">
        {p.live&&<External href={p.live}><Play size={16}/> Live demo</External>}
        {p.gh&&<External href={p.gh}><Github size={16}/> Source code</External>}
        {p.extra?.map(([label,url])=><External key={label} href={url}>{label} <ArrowUpRight size={15}/></External>)}
        {!p.gh&&<a href="#experience" onClick={close}>View experience <ArrowRight size={16}/></a>}
      </div>
    </div>
  </dialog>
}

function Poster({art}) {
  return <div aria-hidden="true" className={'poster '+art}>
    {art==='agents'?<svg viewBox="0 0 340 172" fill="none">
      <path d="M69 86H97Q109 86 109 74V43Q109 31 121 31H145M69 86H145M69 86H97Q109 86 109 98V129Q109 141 121 141H145 M197 31H220Q232 31 232 43V129Q232 141 220 141H197 M197 86H270" stroke="#75d6eb" strokeWidth="1.7"/>
      {[[48,86,Boxes],[171,31,CircuitBoard],[171,86,Database],[171,141,Braces],[289,86,CircleCheck]].map(([x,y,Icon],i)=>
        <g key={i} transform={'translate('+x+' '+y+')'}><rect x="-23" y="-19" width="46" height="38" rx="8" fill={i===4?'#97f6e4':'#12354b'} stroke="#72dacf"/><Icon x="-10" y="-10" size={20} color={i===4?'#183040':'#aef7fb'}/></g>)}
      </svg>:art==='model'?<div className="measure"><span>Calculate total sales</span><code><b>Total Sales</b> =<br/> &nbsp;SUM(Sales[Amount])</code></div>:
      <div className="chart">{[25,38,33,52,63,48,70,64,85,73,98].map((height,i)=><i key={i} style={{height:height+'%'}}/>)}</div>}
  </div>
}

function Cards({select}) {
  return <div className="cards">{featured.map((p,i)=><article className="card" key={p.title}>
    <Poster art={p.art}/><div className="card-copy">
    <h3><button onClick={()=>select(i)}>{p.title} <ArrowUpRight size={21}/></button></h3>
    <p>{p.summary}</p>
    <div className="tools">{p.tools.slice(0,3).join('  /  ')}</div>
    <div className="links">{p.gh?<><External href={p.live}>Live demo <ArrowUpRight/></External><External href={p.gh}><Github/> Code</External></>:<button onClick={()=>select(i)}>Read case study <ArrowRight/></button>}</div>
    </div></article>)}</div>
}

function Work({select}) {
  const [all,setAll]=useState(false), [filter,setFilter]=useState('All')
  const list=projects.filter(p=>filter==='All'||p.category===filter)
  return <section id="projects" className="wrap section work">
    <div className="sectionhead"><h2>{all?'Project index':'Selected work'}</h2>
      <button className="text-action" aria-expanded={all} onClick={()=>{setAll(!all);setFilter('All')}}>{all?'Selected work':'All projects ('+projects.length+')'} {all?<X/>:<ArrowRight/>}</button>
    </div>
    {all?<><div role="group" className="filters" aria-label="Project categories">{groups.map(g=><button key={g} aria-pressed={g===filter} onClick={()=>setFilter(g)}>{g}</button>)}</div>
      <div className="project-list">{list.map(p=><article key={p.title} className="row">
        <div><h3>{p.title}</h3><p>{p.summary}</p><small>{p.tools.join(' · ')}</small></div>
        <div className="links">{p.art&&<button onClick={()=>select(projects.indexOf(p))}>Case study <ArrowUpRight/></button>}
        {p.gh&&<External href={p.gh}><Github/> Code</External>}
        {p.live&&<External href={p.live}>{p.gh?'Demo':'Sign in'} <ArrowUpRight/></External>}</div>
      </article>)}</div></>:<Cards select={select}/>}
  </section>
}

function Expand({title,children,id}) {
  return <details id={id}><summary>{title}<ChevronDown size={19}/></summary>{children}</details>
}

function Experience(){
  return <section className="wrap section split" id="experience">
    <div className="rail"><h2>Experience</h2><p>From Microsoft Fabric pipelines to local language models at iLink Digital.</p>
      <External className="text-action" href="/resume.pdf"><FileText size={17}/>Read resume <ArrowUpRight/></External>
    </div>
    <div><ol className="timeline">{roles.slice(0,3).map(([title,when,summary])=><li key={title}>
      <div className="role"><h3>{title}</h3><span>{when}</span></div><p>{summary}</p>
    </li>)}</ol>
    <Expand title="Earlier internships">{roles.slice(3).map(([title,when,summary,org])=><div key={title} className="sub"><small>{when}</small><h3>{org}</h3><p>{title}. {summary}</p></div>)}</Expand>
    <Expand title="Technical skills" id="skills">{Object.entries(skills).map(([key,values])=><div key={key} className="sub"><h3>{key}</h3><p>{values.join(', ')}</p></div>)}</Expand>
    <Expand title="Education" id="education"><div className="sub"><small>2021 – 2025</small><h3>Vishwakarma Institute of Technology, Pune</h3><p>B.Tech in Electronics and Telecommunications Engineering</p></div></Expand></div>
  </section>
}

function Recognition(){
  return <>
    <section id="research" className="wrap section split">
      <div className="rail"><h2>Research</h2><p>One patent and three co-authored papers on robotics and energy systems.</p></div>
      <div id="publications">{research.map(([source,title,detail,link])=>
        <External key={source} href={link} className="row linked"><div><small>{source}</small><h3>{title}</h3><p>{detail}</p></div><ArrowUpRight/></External>)}</div>
    </section>
    <section id="awards" className="wrap section split">
      <div className="rail"><h2>Hackathons</h2><External className="text-action" href={profile+'/details/honors/'}>View awards <ArrowUpRight/></External></div>
      <div><div className="row award"><Trophy/><div><small>2nd place · August 2026</small><h3>iLink Digital AI Hackathon</h3><p>I built an Azure AI test suite that checks visual changes and uses language models to validate how an application behaves.</p></div></div>
      <div className="row award"><Award/><div><small>National finalist · December 2023</small><h3>Smart India Hackathon (SIH)</h3><p>Our team tackled a Ministry of Power challenge. I compared approaches for detecting hardware Trojans in embedded applications.</p></div></div></div>
    </section>
  </>
}

function Credential({item}) {
  const body=<div><h3>{item.t}</h3><p>{item.by} · {item.d}</p></div>
  return item.url?<External href={item.url} className="row linked">{body}<ArrowUpRight/></External>:<div className="row">{body}</div>
}
function Credentials(){
  return <section id="credentials" className="wrap section split">
    <div className="rail"><h2>Credentials</h2>
    <External className="text-action" href={profile+'/details/certifications/'}>Full list on LinkedIn <ArrowUpRight/></External></div>
    <div className="certs" id="certifications">{credentials.slice(0,5).map(c=><Credential key={c.t} item={c}/>)}
      <Expand title="Courses and additional certificates">{credentials.slice(5).map(c=><Credential key={c.t} item={c}/>)}
        <div className="sub"><h3>HackerRank</h3><p>{badges.join(', ')}</p></div></Expand>
    </div>
  </section>
}

function Contact(){
  const [copied,setCopied]=useState('')
  useEffect(()=>{if (copied) {const id=setTimeout(()=>setCopied(''),3200);return ()=>clearTimeout(id)}},[copied])
  async function copy(){
    try {await navigator.clipboard.writeText(me.email);setCopied('Copied')}
    catch {setCopied('Select the address to copy it.')}
  }
  return <footer id="contact"><div className="wrap">
    <div className="sectionhead"><h2>Get in touch</h2><a href="#top" className="text-action">Back to top <ArrowUp/></a></div>
    <p>For engineering roles, project questions or research collaborations, email me or connect on LinkedIn.</p>
    <div className="email"><a href={'mailto:'+me.email}><Mail/>{me.email}</a>
      <button aria-label="Copy email address" onClick={copy}>{copied==='Copied'?<Check/>:<Copy/>}</button>
      <span role="status">{copied}</span>
    </div>
    <div className="footlinks">{Object.entries(me.links).map(([name,url])=><External key={name} href={url}>{name}<ArrowUpRight size={16}/></External>)}</div>
  </div></footer>
}

export default function App(){
  const [selected,setSelected]=useState(null)
  useEffect(()=>{
    function openDetail(){
      const element=document.getElementById(location.hash.slice(1))
      if(element?.tagName==='DETAILS'){element.open=true;element.scrollIntoView()}
    }
    openDetail()
    window.addEventListener('hashchange',openDetail)
    return ()=>window.removeEventListener('hashchange',openDetail)
  },[])
  return <div id="top">
    <a href="#main" className="skip">Skip to content</a>
    <Header/>
    <main id="main">
      <Hero select={setSelected}/>
      <Work select={setSelected}/>
      <Experience/>
      <Recognition/>
      <Credentials/>
    </main>
    <Contact/>
    {selected!==null&&<CaseStudy project={projects[selected]} close={()=>setSelected(null)}/>}
  </div>
}
