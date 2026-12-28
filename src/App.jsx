import React, { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowDownToLine, ArrowUpRight, ArrowUp, ArrowRight, Menu, X, ChevronDown, Github, Linkedin, Mail, Copy, Check, MapPin, BookOpen, Lightbulb, Code2, Star, Award, Trophy, FileText, CircleCheck, Play, Braces, Boxes, Database, Workflow, ScanSearch, Layers, MessageSquareText, RotateCcw, ListChecks, ChartNoAxesCombined } from 'lucide-react'
import { me, projects, roles, research, credentials, badges, skills } from './data.js'
import { Diagram } from './Diagram.jsx'
import { DataFlow } from './DataFlow.jsx'

const profile = me.links.LinkedIn
const navigation = ['Projects', 'Coding', 'Experience', 'Research', 'Credentials', 'Contact']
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
      <a href="#top" className="brand" aria-label="Zayd Ansari, home" onClick={()=>setOpen(false)}><div className="portrait"><img src="/profile.jpg" alt="" width="2156" height="2880" /></div>
        <div><h1>Zayd Ansari</h1><span><MapPin size={13}/>Pune, India</span></div></a>
      <nav className={open?'active':''} id="main-nav" aria-label="Main">
        {navigation.map(n=><a key={n} href={'#'+n.toLowerCase()} onClick={()=>setOpen(false)}>{n}</a>)}
      </nav>
      <a className="button resume" download="Zayd-Ansari-Resume.pdf" href="/resume.pdf" onClick={()=>setOpen(false)}><ArrowDownToLine size={17}/>Resume</a>
      <button ref={toggle} className="menu" aria-label={open?'Close menu':'Open menu'} aria-controls="main-nav" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
    </div>
  </header>
}

function Hero() {
  return <section id="about" className="wrap hero">
    <div className="intro">
      <p className="signature">Software Engineer at iLink Digital</p>
      <h2>Generative AI &amp;<br/>Data Engineering</h2>
      <p className="lead">I design AI applications and the data systems they depend on. My work ranges from local AI assistants to cloud pipelines that have processed over a million records.</p>
      <div className="actions">
        <a href="#projects" className="button primary">View projects <ArrowDown size={18}/></a>
        <External href={me.links.GitHub} className="social" aria-label="GitHub"><Github/>GitHub</External>
        <External href={profile} className="social" aria-label="LinkedIn"><Linkedin/>LinkedIn</External>
      </div>
    </div>
    <DataFlow/>
  </section>
}

function Highlights(){
  return <div className="wrap highlights">
    <a href="#research"><Lightbulb/><span><strong>Patent co-inventor</strong>Microgrid simulation</span></a>
    <a href="#publications"><BookOpen/><span><strong>3 research papers</strong>Robotics and energy</span></a>
    <a href="#awards"><Trophy/><span><strong>AI Hackathon runner-up</strong>iLink Digital, 2026</span></a>
    <a href="#coding"><Code2/><span><strong>667 problems solved</strong>LeetCode</span></a>
  </div>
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

const studies = {
  agents: {
    title:'From product brief to system design',
    intro:'Five agents turn a product brief into a system design, database schema and REST APIs. I gave one agent the job of finding gaps and requesting revisions.',
    icons:[FileText, Boxes, ScanSearch],
    icon:Workflow,
    demo:'Room booking app',
    labels:['Product brief','Draft design','Critic review']
  },
  model: {
    title:'Power BI measures in plain English',
    intro:'I fine-tuned 3B–4B language models to work with Power BI. The assistant checks the data model before it acts. Running locally avoids third-party inference fees.',
    icons:[MessageSquareText, Database, Braces],
    icon:MessageSquareText,
    demo:'Sales analysis',
    labels:['Analyst request','Schema check','DAX measure']
  },
  pipeline: {
    title:'Keeping historical reports accurate',
    intro:'I built Microsoft Fabric pipelines that processed 1M+ records for 15+ dashboards. Versioned records keep past sales tied to the right region when a customer moves.',
    icons:[Database, ListChecks, ChartNoAxesCombined],
    icon:Layers,
    demo:'Customer relocation',
    labels:['Raw data','Validation','Reporting']
  }
}

function Walkthrough({project}) {
  const {icons,demo,labels}=studies[project.art]
  const [step,setStep]=useState(0)
  return <div className="walkthrough">
    <div className="demo-head"><span>Example</span><strong>{demo}</strong></div>
    <div className="path" role="group" aria-label={demo+' steps'}>
      {project.steps.map(([label],i)=>{
        const Icon=icons[i]
        return <button key={label} aria-pressed={step===i} onClick={()=>setStep(i)}>
          <span><Icon aria-hidden="true"/></span>{label}
        </button>
      })}
    </div>
    <div className="readout" aria-live="polite" aria-atomic="true">
      <div className="demo-head"><strong>{labels[step]}</strong><span>{step+1} / {project.steps.length}</span></div>
      {project.art==='model'&&step===2?<code>{project.steps[step][1]}</code>:<p>{project.steps[step][1]}</p>}
      <button onClick={()=>setStep((step+1)%project.steps.length)}>
        {step===project.steps.length-1?<>Start again <RotateCcw/></>:<>Next <ArrowRight/></>}
      </button>
    </div>
  </div>
}

function Showcase({select}) {
  const [current,setCurrent]=useState(0)
  const project=featured[current]
  const {title,intro}=studies[project.art]
  return <>
    <div className="switcher" role="group" aria-label="Featured projects">
      {featured.map((p,i)=>{
        const Icon=studies[p.art].icon
        return <button key={p.art} aria-pressed={current===i} onClick={()=>setCurrent(i)}>
          <Icon aria-hidden="true"/>{p.title}
        </button>
      })}
    </div>
    <article className="study" aria-label={project.title}>
      <div className="overview" aria-live="polite">
        <small>{project.work}</small>
        <h3>{title}</h3>
        <p>{intro}</p>
        <div className="stack">{project.tools.join('  ·  ')}</div>
        <div className="study-actions">
          <button className="button primary" onClick={()=>select(current)}>Case study <ArrowUpRight size={18}/></button>
          {project.live&&<External className="social" href={project.live}><Play/>Live demo</External>}
          {project.gh&&<External className="social" href={project.gh}><Github/>Code</External>}
        </div>
      </div>
      <Walkthrough key={project.art} project={project}/>
    </article>
  </>
}

function CodingProfiles(){
  return <section id="coding" className="wrap section split coding">
    <div className="rail"><h2>Coding profiles</h2><a href="#certifications" className="text-action">See certifications <ArrowDown/></a></div>
    <div className="profiles">
      <External href={me.links.LeetCode} className="score leetcode">
        <h3>LeetCode <ArrowUpRight/></h3>
        <div><strong>667</strong> problems solved</div>
        <div className="distribution" aria-hidden="true"><i/><i/><i/></div>
        <p>279 Easy, 357 Medium, 31 Hard</p><p>365 Days Badge</p>
      </External>
      <External href={me.links.HackerRank} className="score hackerrank">
        <h3>HackerRank <ArrowUpRight/></h3>
        <div><strong>5 stars</strong> in 5 skills</div>
        <div className="stars" aria-hidden="true">{[1,2,3,4,5].map(i=><Star key={i} size={17} fill="currentColor"/>)}</div>
        <p>Problem Solving, Python, SQL, C++ and Java</p>
      </External>
      <External href={me.links.GitHub} className="profile-link">
        <h3>GitHub <ArrowUpRight/></h3><p>Projects and source code</p>
      </External>
      <External href={me.links.Kaggle} className="profile-link">
        <h3>Kaggle <ArrowUpRight/></h3><p>4 public notebooks</p>
      </External>
    </div>
  </section>
}

function Work({select}) {
  const [all,setAll]=useState(false), [filter,setFilter]=useState('All')
  const list=projects.filter(p=>filter==='All'||p.category===filter)
  return <section id="projects" className="work"><div className="wrap section">
    <div className="sectionhead"><h2>{all?'Project index':'Featured projects'}</h2>
      <button className="text-action" aria-expanded={all} onClick={()=>{setAll(!all);setFilter('All')}}>{all?'Featured projects':'All projects ('+projects.length+')'} {all?<X/>:<ArrowRight/>}</button>
    </div>
    {all?<><div role="group" className="filters" aria-label="Project categories">{groups.map(g=><button key={g} aria-pressed={g===filter} onClick={()=>setFilter(g)}>{g}</button>)}</div>
      <div className="project-list">{list.map(p=><article key={p.title} className="row">
        <div><h3>{p.title}</h3><p>{p.summary}</p><small>{p.tools.join(' · ')}</small></div>
        <div className="links">{p.art&&<button onClick={()=>select(projects.indexOf(p))}>Case study <ArrowUpRight/></button>}
        {p.gh&&<External href={p.gh}><Github/> Code</External>}
        {p.live&&<External href={p.live}>{p.gh?'Demo':'Sign in'} <ArrowUpRight/></External>}</div>
      </article>)}</div></>:<Showcase select={select}/>}
  </div></section>
}

function Expand({title,children,id}) {
  return <details id={id}><summary>{title}<ChevronDown size={19}/></summary>{children}</details>
}

function Experience({select}){
  return <section className="wrap section split" id="experience">
    <div className="rail"><h2>Experience</h2><p>My path at iLink Digital, from data engineering to generative AI.</p>
      <External className="text-action" href="/resume.pdf"><FileText size={17}/>Read resume <ArrowUpRight/></External>
    </div>
    <div><ol className="timeline">{roles.slice(0,3).map(([title,when,summary])=><li key={title}>
      <div className="role"><h3>{title}</h3><span>{when}</span></div><p>{summary}</p>
    </li>)}</ol>
    <Expand title="Earlier internships">{roles.slice(3).map(([title,when,summary,org])=><div key={title} className="sub"><small>{when}</small><h3>{org}</h3><p>{title}. {summary}</p></div>)}</Expand>
    <Expand title="Technical skills" id="skills"><div className="skill-visual"><Diagram onSelect={select}/></div>{Object.entries(skills).map(([key,values])=><div key={key} className="sub"><h3>{key}</h3><p>{values.join(', ')}</p></div>)}</Expand>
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
        <div className="sub"><h3>HackerRank certificates</h3><div className="links certificates">{badges.map(([name,id])=><External key={id} href={'https://www.hackerrank.com/certificates/'+id}>{name} <ArrowUpRight/></External>)}</div></div></Expand>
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
      <Hero/>
      <Highlights/>
      <Work select={setSelected}/>
      <CodingProfiles/>
      <Experience select={setSelected}/>
      <Recognition/>
      <Credentials/>
    </main>
    <Contact/>
    {selected!==null&&<CaseStudy project={projects[selected]} close={()=>setSelected(null)}/>}
  </div>
}
