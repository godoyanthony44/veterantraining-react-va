import React, {useMemo,useState,useEffect} from 'react';
import {createRoot} from 'react-dom/client';
import {BookOpen, Search, Menu, Shield, Phone, PlayCircle, ArrowRight, CheckCircle2, ExternalLink, Home, Moon, HeartPulse, Users, ClipboardCheck, BarChart3, ChevronDown, ChevronRight, FileText, Accessibility, Video, X} from 'lucide-react';
import {courses, resources, faqs, courseAssets} from './data';
import './styles.css';

const A='/';
function useHash(){const [h,setH]=useState(location.hash||'#/');useEffect(()=>{const f=()=>setH(location.hash||'#/');addEventListener('hashchange',f);return()=>removeEventListener('hashchange',f)},[]);return h.replace(/^#/,'')||'/'}
function go(path){location.hash=path; window.scrollTo(0,0)}
function readProgress(){try{return JSON.parse(localStorage.getItem('vt-progress')||'{}')}catch{return {}}}
function readLastCourse(){return localStorage.getItem('vt-last-course')||'insomnia'}
function courseProgress(c){const done=readProgress()[c.id]||[]; return Math.round(done.length/(c.lessons?.length||1)*100)}
function resumeCourse(){const last=readLastCourse(); return courses.find(c=>c.id===last)||courses.find(c=>courseProgress(c)>0)||courses[6]||courses[0]}
function Button({children,to,href,kind='primary',icon=true}){const cls=`btn ${kind}`; if(href) return <a className={cls} href={href} target="_blank" rel="noreferrer">{children}{icon&&<ExternalLink size={18}/>}</a>; return <button className={cls} onClick={()=>go(to)}>{children}{icon&&<ArrowRight size={18}/>}</button>}
function GovBanner(){return <div className="gov"><div className="wrap gov-inner"><span>🇺🇸</span><span>An official website of the United States government</span><a href="https://www.va.gov/" target="_blank">Here’s how you know</a></div></div>}
function Header(){
  const [open,setOpen]=useState(false);
  const nav=[['/courses','Courses'],['/sleep-tools','Sleep tools'],['/resources','Resources'],['/faq','FAQs'],['/about','About']];
  return <>
    <GovBanner/>
    <header className="va-masthead">
      <div className="wrap mast-inner">
        <button className="va-identity" onClick={()=>go('/')} aria-label="Veteran Training home">
          <span className="va-wordmark">VA</span>
          <span className="va-seal" aria-hidden="true">★</span>
          <span className="va-agency">U.S. Department<br/>of Veterans Affairs</span>
        </button>
        <nav className="mast-links" aria-label="VA links">
          <a href="https://www.va.gov/" target="_blank" rel="noreferrer">VA.gov</a>
          <a href="https://www.va.gov/contact-us/" target="_blank" rel="noreferrer">Contact VA</a>
          <a href="https://www.va.gov/resources/" target="_blank" rel="noreferrer">VA Resources</a>
        </nav>
        <a className="crisis-ribbon" href="https://www.veteranscrisisline.net/" target="_blank" rel="noreferrer"><Shield size={17}/> Talk to the <strong>Veterans Crisis Line</strong> now <ChevronRight size={18}/></a>
      </div>
      <div className="program-bar">
        <div className="wrap program-inner">
          <button className="program-title" onClick={()=>go('/')}>Veteran Training Program</button>
          <div className="program-actions"><button onClick={()=>go('/')}>Home</button><button onClick={()=>setOpen(!open)}>Menu <Menu size={28}/></button></div>
        </div>
      </div>
      <nav className={open?'program-nav open':'program-nav'} aria-label="Program navigation">
        <div className="wrap navrow">{nav.map(([p,l])=><button key={p} onClick={()=>go(p)}>{l}</button>)}</div>
      </nav>
    </header>
  </>
}
function Footer(){return <footer className="foot"><div className="wrap footgrid"><div><div className="brand footer-brand"><div className="va-mark">VA</div><div><strong>Veteran Training</strong><span>Department of Veterans Affairs</span></div></div><p>Prototype React rebuild for web-based self-help courses. Includes VA-style navigation, accessible content structure, course pages, external VA links, and embedded video modules.</p></div><div><h3>VA resources</h3><a href="https://www.va.gov/health-care/">Health care</a><a href="https://www.va.gov/find-locations/">Find VA locations</a><a href="https://www.va.gov/resources/">Resources and support</a></div><div><h3>Program</h3><button onClick={()=>go('/courses')}>All courses</button><button onClick={()=>go('/about')}>About Veteran Training</button><button onClick={()=>go('/resources')}>Support resources</button></div></div><div className="subfoot"><div className="wrap">Privacy · Accessibility · FOIA · No FEAR Act · USA.gov</div></div></footer>}
function Layout({children}){return <><a className="skip" href="#main">Skip to main content</a><Header/><main id="main">{children}</main><Footer/></>}
function Hero(){return <section className="hero"><div className="hero-img"/><div className="hero-shade"/><div className="wrap hero-content"><div className="crumb">Home » Veteran Training</div><div className="hero-card"><p className="eyebrow">Free online self-help courses</p><h1>Build skills to manage stress, sleep better, solve problems, and support your well-being.</h1><div className="yellow-line"/><p>Veteran Training offers self-paced courses and practical tools for Veterans, Service members, family members, and caregivers. Learn at your own pace and connect to trusted VA resources.</p><div className="actions"><Button to="/courses">View all courses</Button><Button to="/demo" kind="secondary"><PlayCircle size={18}/> Try interactive demo</Button></div></div></div><div className="hero-tabs"><button>Providing self-help courses</button><button className="active">Build skills online</button><button>Connect to VA care</button></div></section>}
function StatCard({label,value,icon}){return <div className="stat-card"><div className="stat-icon">{icon}</div><div><strong>{value}</strong><span>{label}</span></div></div>}
function DashboardHome(){
  const [tick,setTick]=useState(0);
  useEffect(()=>{const f=()=>setTick(t=>t+1); addEventListener('storage',f); addEventListener('hashchange',f); return()=>{removeEventListener('storage',f); removeEventListener('hashchange',f)}},[]);
  const resume=resumeCourse();
  const progress=courseProgress(resume);
  const done=readProgress()[resume.id]||[];
  const nextLesson=resume.lessons[done.length]||resume.lessons[resume.lessons.length-1];
  const active=courses.map(c=>({...c,pct:courseProgress(c)})).filter(c=>c.pct>0 && c.pct<100).sort((a,b)=>b.pct-a.pct).slice(0,3);
  const activeList=active.length?active:[{...resume,pct:progress}];
  return <Layout>
    <section className="home-shell">
      <div className="wrap">
        <p className="crumb darklink">Home » Veteran Training Program</p>
        <div className="welcome-grid">
          <div className="welcome-copy">
            <p className="eyebrow">Self-help courses and practical tools</p>
            <h1>Welcome back.</h1>
            <p className="lead">Continue a course, practice a skill, or browse VA-connected resources. Your progress is saved on this device using browser storage.</p>
          </div>
          <article className="resume-panel">
            <div className="resume-top"><p className="eyebrow dark">Resume learning</p><span>{progress}% complete</span></div>
            <h2>{resume.title}</h2>
            <p>Next lesson: <strong>{nextLesson}</strong></p>
            <div className="progress"><span style={{width:progress+'%'}}/></div>
            <Button to={`/course/${resume.id}`}>Continue course</Button>
          </article>
        </div>
      </div>
    </section>

    <section className="wrap section compact">
      <div className="section-head"><div><p className="eyebrow">My courses</p><h2>Pick up where you left off</h2></div><Button to="/courses" kind="secondary">Browse all courses</Button></div>
      <div className="continue-grid">{activeList.map((c)=><article className="continue-card" key={c.id}><CourseIcon c={c}/><div><p className="eyebrow dark">{c.eyebrow}</p><h3>{c.title}</h3><p>{c.pct}% complete</p><div className="progress"><span style={{width:c.pct+'%'}}/></div><button onClick={()=>go(`/course/${c.id}`)}>{c.pct===100?'Review course':'Continue'} <ChevronRight size={18}/></button></div></article>)}</div>
    </section>

    <section className="section grey"><div className="wrap"><div className="section-head"><div><p className="eyebrow">Course catalog</p><h2>Featured Veteran Training courses</h2></div><Button to="/courses" kind="secondary">See all courses</Button></div><div className="course-grid">{courses.slice(0,6).map(c=><CourseCard key={c.id} c={c}/>)}</div></div></section>

    <section className="wrap section compact"><div className="section-head"><div><p className="eyebrow">Tools and support</p><h2>Practice skills between lessons</h2></div></div><div className="quick-grid"><button onClick={()=>go('/sleep-tools')}><Moon/><strong>Sleep tools</strong><span>Sleep diary, wind-down routine, and habits checklist</span></button><button onClick={()=>go('/demo')}><ClipboardCheck/><strong>Interactive practice</strong><span>Branching scenario with feedback and next steps</span></button><button onClick={()=>go('/resources')}><ExternalLink/><strong>VA resources</strong><span>Health care, locations, crisis support, and benefits</span></button><button onClick={()=>go('/courses')}><BookOpen/><strong>All courses</strong><span>Browse the full Veteran Training catalog</span></button></div></section>

    <ResourcePreview/>
  </Layout>
}
function HomePage(){return <DashboardHome/>}
function FeaturedCourses(){return <section className="section grey"><div className="wrap"><div className="section-head"><div><p className="eyebrow">Featured courses</p><h2>Start with a course that fits your goal.</h2></div><Button to="/courses" kind="secondary">See all courses</Button></div><div className="course-grid">{courses.slice(0,6).map(c=><CourseCard key={c.id} c={c}/>)}</div></div></section>}
function CourseIcon({c}){return <div className="course-art" style={{background:`linear-gradient(135deg, ${c.color}, #162e51)`}}><div className="seal">{c.id==='insomnia'?<Moon/>:c.id==='parenting'?<Users/>:c.id==='aims'?<HeartPulse/>:c.id==='movingforward'?<ClipboardCheck/>:<BookOpen/>}</div><span>{c.eyebrow}</span></div>}
function CourseCard({c}){return <article className="course-card"><CourseIcon c={c}/><div className="course-body"><p className="eyebrow dark">{c.eyebrow}</p><h3>{c.title}</h3><p>{c.description}</p><div className="meta"><span>{c.time}</span><span>Self-paced</span></div><button onClick={()=>go(`/course/${c.id}`)}>Start course <ChevronRight size={18}/></button></div></article>}
function WhySection(){const items=[[Accessibility,'508-ready foundation','Semantic structure, keyboard navigation, transcripts, captions, focus states, and plain-language design.'],[BarChart3,'Analytics-ready','Event hooks for starts, completions, branching choices, quiz scores, and engagement dashboards.'],[ClipboardCheck,'Level 3 interactions','Branching scenarios, scored decision paths, feedback, knowledge checks, and interactive exercises.']];return <section className="wrap section"><div className="feature-grid">{items.map(([Icon,t,d])=><div className="feature" key={t}><Icon size={36}/><h3>{t}</h3><p>{d}</p></div>)}</div></section>}
function VideoBand(){return <section className="video-band"><div className="wrap video-grid"><div><p className="eyebrow">Course overview video</p><h2>Use embedded VA video content when available.</h2><p>Course pages include YouTube embeds, transcripts, and a fallback link to the original VeteranTraining page or related VA resource.</p><Button href="https://www.youtube.com/user/DeptVetAffairs">VA YouTube channel</Button></div><div className="video-frame"><iframe title="VA video" src="https://www.youtube.com/embed/KT9rBOkejiI" allowFullScreen></iframe></div></div></section>}
function ResourcePreview(){return <section className="wrap section"><div className="section-head"><div><p className="eyebrow">Trusted support</p><h2>Connect learning to care and resources.</h2></div><Button to="/resources" kind="secondary">View resources</Button></div><div className="resource-grid">{resources.slice(0,3).map(([t,u,d])=><a className="resource" href={u} target="_blank" key={t}><h3>{t}</h3><p>{d}</p><span>Visit resource <ExternalLink size={16}/></span></a>)}</div></section>}
function CoursesPage(){const [q,setQ]=useState(''); const filtered=courses.filter(c=>(c.title+c.description+c.eyebrow).toLowerCase().includes(q.toLowerCase()));return <Layout><PageHero title="All Veteran Training courses" text="Browse self-help courses for stress, sleep, parenting, recovery, anger management, problem solving, and student success."/><section className="wrap section"><div className="searchbox"><Search/><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search courses by topic" aria-label="Search courses"/></div><div className="course-grid large">{filtered.map(c=><CourseCard key={c.id} c={c}/>)}</div></section></Layout>}
function PageHero({title,text}){return <section className="page-hero"><div className="wrap"><p className="crumb">Home » {title}</p><h1>{title}</h1><div className="yellow-line"/><p>{text}</p></div></section>}
function CoursePage({id}){const c=courses.find(x=>x.id===id)||courses[0]; const assets=courseAssets[c.id]||{videos:[],downloads:[],links:[]}; useEffect(()=>{localStorage.setItem('vt-last-course', c.id)},[c.id]); const [done,setDone]=useState(()=>readProgress()[c.id]||[]); const toggle=i=>{const next=done.includes(i)?done.filter(x=>x!==i):[...done,i]; setDone(next); localStorage.setItem('vt-progress',JSON.stringify({...readProgress(),[c.id]:next})); localStorage.setItem('vt-last-course', c.id)}; const pct=Math.round(done.length/c.lessons.length*100); return <Layout><section className="course-hero"><div className="wrap course-hero-grid"><div><p className="crumb">Courses » {c.eyebrow}</p><h1>{c.title}</h1><p>{c.description}</p><div className="course-meta"><span>{c.time}</span><span>{c.lessons.length} lessons</span><span>Progress {pct}%</span></div><div className="progress"><span style={{width:pct+'%'}}/></div><div className="actions"><Button href={c.external}>Original VA course</Button><Button to="/resources" kind="secondary">Support resources</Button></div></div><CourseIcon c={c}/></div></section><section className="wrap course-layout"><aside className="side"><h2>Course menu</h2>{c.lessons.map((l,i)=><button key={l} onClick={()=>document.getElementById(`lesson-${i}`).scrollIntoView({behavior:'smooth'})}><span>{done.includes(i)?<CheckCircle2/>:i+1}</span>{l}</button>)}<button onClick={()=>document.getElementById('course-assets').scrollIntoView({behavior:'smooth'})}><span><FileText/></span>Videos & downloads</button><button onClick={()=>go('/demo')}><span><ClipboardCheck/></span>Interactive demo</button></aside><div className="lesson-stack"><section className="panel"><h2>What you’ll learn</h2><ul className="checklist">{c.objectives.map(o=><li key={o}><CheckCircle2/> {o}</li>)}</ul></section><section className="panel"><h2>Overview video</h2><div className="video-frame"><iframe title={`${c.title} video`} src={(assets.videos[0]?.[1])||`https://www.youtube.com/embed/${c.youtube}`} allowFullScreen></iframe></div><details><summary>Video transcript</summary><p>This video introduces the topic, explains why the skill matters, and invites Veterans and family members to practice one small step. In a production implementation, the official transcript and captions would be included with every video module.</p></details></section>{c.lessons.map((l,i)=><article id={`lesson-${i}`} className="panel lesson" key={l}><p className="eyebrow">Lesson {i+1}</p><h2>{l}</h2><p>{lessonText(c,i)}</p><div className="takeaway"><strong>Key takeaway:</strong> {takeawayText(c,i)}</div><div className="callout"><strong>Practice:</strong> {practiceText(c,i)}</div><button className="btn primary" onClick={()=>toggle(i)}>{done.includes(i)?'Mark incomplete':'Mark lesson complete'} <CheckCircle2 size={18}/></button></article>)}<CourseAssets assets={assets} title={c.title}/><Quiz course={c}/></div></section></Layout>}
function CourseAssets({assets,title}){return <section id="course-assets" className="panel course-assets"><p className="eyebrow">Videos and downloadable resources</p><h2>{title} resources</h2><p className="muted">These links mirror the type of video modules, worksheets, guidebooks, fact sheets, and VA resource links included with the original Veteran Training course pages.</p>{assets.videos?.length>0&&<><h3><Video size={20}/> Course videos</h3><div className="asset-grid video-links">{assets.videos.map(([label,url])=><a key={label} href={url} target="_blank" rel="noreferrer"><PlayCircle/><span>{label}</span><ExternalLink size={16}/></a>)}</div></>}{assets.downloads?.length>0&&<><h3><FileText size={20}/> Worksheets and downloads</h3><div className="asset-grid">{assets.downloads.map(([label,url])=><a key={label} href={url} target="_blank" rel="noreferrer"><FileText/><span>{label}</span><ExternalLink size={16}/></a>)}</div></>}{assets.links?.length>0&&<><h3><ExternalLink size={20}/> Related VA links</h3><div className="asset-grid">{assets.links.map(([label,url])=><a key={label} href={url} target="_blank" rel="noreferrer"><ExternalLink/><span>{label}</span><ExternalLink size={16}/></a>)}</div></>}</section>}

function lessonText(c,i){
  if(c.content && c.content[i]) return c.content[i];
  const s=[`In this lesson, you’ll connect the course topic to your daily life and identify what is most important to work on first.`,`You’ll learn a practical skill, see an example, and try applying it to a realistic situation.`,`This section helps you notice patterns, barriers, and supports that can make change easier.`,`You’ll choose a next step that is small enough to practice this week and useful enough to matter.`,`You’ll summarize your plan and decide when to revisit it.`]; return s[i%s.length]
}
function practiceText(c,i){
  if(c.practices && c.practices[i]) return c.practices[i];
  return [`Write down one situation where this skill could help.`,`Choose one option you can try in the next 24 hours.`,`Name one support person, tool, or VA resource you could use.`,`Practice the skill once and note what changed.`,`Save your plan and review it at the end of the week.`][i%5]
}
function takeawayText(c,i){
  const topic=(c.eyebrow||'skill').toLowerCase();
  return [`Small, specific actions beat vague intentions.`,`Track patterns before trying to fix everything.`,`Use support early, not only when things are urgent.`,`One practiced skill is more useful than ten ideas you never try.`,`A written plan makes follow-through easier when stress is high.`][i%5] + ` This ${topic} lesson is meant to turn information into one usable next step.`
}
function Quiz({course}){const [sel,setSel]=useState(null); const correct=sel===1; return <section className="panel"><p className="eyebrow">Knowledge check</p><h2>Before you finish</h2><p>Which approach best matches the goal of this course?</p><div className="answers">{['Avoid the issue until it passes','Choose one practical skill and practice it in a real situation','Wait until everything feels perfect before taking action'].map((a,i)=><button key={a} className={sel===i?'selected':''} onClick={()=>setSel(i)}>{a}</button>)}</div>{sel!==null&&<div className={correct?'feedback good':'feedback'}>{correct?'Correct. The course is designed around small, usable skills.':'Try again. The strongest answer focuses on a practical skill you can use.'}</div>}</section>}
function DemoPage(){const nodes={start:{text:'You notice you are tense, tired, and short with people after a hard week. What do you do first?',choices:[['Pause and check what is happening in your body','pause'],['Send a frustrated text right away','react'],['Ignore it and push through','ignore']]},pause:{text:'You take a breath and notice tight shoulders and racing thoughts. What next?',choices:[['Name the trigger and choose a coping tool','plan'],['Blame yourself for feeling this way','react']]},react:{text:'The situation escalates and you feel worse. What repair step can you take?',choices:[['Pause, step away, and come back with a plan','pause'],['Keep arguing','ignore']]},ignore:{text:'Ignoring it helps briefly, but the stress returns. What support makes sense?',choices:[['Use a course tool and contact support if needed','plan'],['Do nothing else','react']]},plan:{text:'You choose a concrete next step and identify one support. This is the desired Level 3 path.',choices:[]}}; const [n,setN]=useState('start');return <Layout><PageHero title="Interactive platform demo" text="A Level 3-style branching activity with decisions, feedback, and scored choices."/><section className="wrap section narrow"><div className="scenario"><p className="eyebrow">Branching scenario</p><h2>{nodes[n].text}</h2>{nodes[n].choices.length?<div className="choice-list">{nodes[n].choices.map(([label,next])=><button key={label} onClick={()=>setN(next)}>{label}<ArrowRight/></button>)}</div>:<><div className="feedback good">Outcome: you used awareness, planning, and support instead of reacting automatically.</div><button className="btn primary" onClick={()=>setN('start')}>Restart scenario</button></>}</div></section></Layout>}
function SleepTools(){return <Layout><PageHero title="Sleep tools" text="Quick tools from sleep-focused courses: sleep diary, wind-down routine, worry parking lot, and better sleep habits."/><section className="wrap section tool-grid">{['Sleep diary','Wind-down routine','Worry parking lot','Bedroom reset','Consistent wake time','When to seek help'].map((t,i)=><div className="tool" key={t}><Moon/><h3>{t}</h3><p>{['Track bedtime, wake time, awakenings, naps, caffeine, and how rested you feel.','Create a repeatable 30-minute routine that helps your body prepare for rest.','Write worries down and schedule a time tomorrow to revisit them.','Make the bedroom darker, cooler, quieter, and focused on sleep.','Pick a wake time you can keep most days to support your sleep rhythm.','Talk with a care team if snoring, breathing pauses, nightmares, or severe insomnia continue.'][i]}</p></div>)}</section></Layout>}
function ResourcesPage(){return <Layout><PageHero title="VA resources and external links" text="Direct links to trusted VA websites and support services."/><section className="wrap section resource-grid big">{resources.map(([t,u,d])=><a className="resource" href={u} target="_blank" key={t}><h3>{t}</h3><p>{d}</p><span>Open VA resource <ExternalLink size={16}/></span></a>)}</section></Layout>}
function AboutPage(){return <Layout><PageHero title="About Veteran Training" text="A modern, accessible course platform for self-help learning and skill practice."/><section className="wrap section prose"><h2>Scope-aligned platform concept</h2><p>This React rebuild demonstrates a full web platform approach: course catalog, course landing pages, reusable course player, video module, interactive scenario engine, quiz module, progress tracking, resource library, and VA-style page templates.</p><h2>Implementation goals</h2><ul><li>Data-driven course creation</li><li>Editable HTML5/React source code</li><li>No proprietary authoring-tool lock-in</li><li>Responsive and accessible user experience</li><li>Analytics and reporting hooks</li><li>External VA resource integration</li></ul></section></Layout>}
function FaqPage(){return <Layout><PageHero title="Frequently asked questions" text="Common questions about Veteran Training courses and this platform MVP."/><section className="wrap section narrow">{faqs.map(([q,a])=><details className="faq" key={q}><summary>{q}</summary><p>{a}</p></details>)}</section></Layout>}
function App(){const path=useHash(); if(path.startsWith('/course/')) return <CoursePage id={path.split('/')[2]}/>; if(path==='/courses') return <CoursesPage/>; if(path==='/sleep-tools') return <SleepTools/>; if(path==='/resources') return <ResourcesPage/>; if(path==='/about') return <AboutPage/>; if(path==='/faq') return <FaqPage/>; if(path==='/demo') return <DemoPage/>; return <HomePage/>}

createRoot(document.getElementById('root')).render(<App/>);
