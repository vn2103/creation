import React, { useLayoutEffect, useRef } from 'react'
import { Asterisk } from 'lucide-react'
import gsap from 'gsap'
import { certifications, current, education, experience, featuredProjects, profile, skills } from './content'
import { Action, Feature, Meta, Portrait, ScrollLink, Section, number, useParallax } from './ui'
import { publicPath } from './publicPath'

export function Capabilities() {
  return <div className="ledger">{skills.map(([title, text], index) => <details key={title}>
    <summary><span className="kicker">{number(index)}</span><strong>{title}</strong><span className="plus" aria-hidden="true" /></summary>
    <p>{text}</p>
  </details>)}</div>
}

export function Experience() {
  return <div className="ledger">{experience.map(([company, role, dates, tasks]) => <details key={company}>
    <summary><span className="kicker">{dates}</span><strong>{company}<small>{role}</small></strong><span className="plus" aria-hidden="true" /></summary>
    <ul>{tasks.map(task => <li key={task}>{task}</li>)}</ul>
  </details>)}</div>
}

export function Education() {
  return <>
    <div className="education-grid"><div><span className="kicker">{education.period}</span><h3>{education.degree}</h3><p>{education.college}</p></div><div className="score">{education.cgpa}<small>CGPA / 10</small></div></div>
    <div className="ledger"><details><summary><span className="kicker">2021–2023</span><strong>Secondary education</strong><span className="plus" aria-hidden="true" /></summary><ul>{education.previous.map(item => <li key={item}>{item}</li>)}</ul></details></div>
  </>
}

export function Certifications() {
  const preview = useRef(null)
  const [selected, setSelected] = React.useState(null)
  useLayoutEffect(() => {
    if (selected) preview.current.showModal()
  }, [selected])
  return <><div className="list">{certifications.map(cert => <article key={cert.title}><p className="kicker">{cert.date}</p><div><h3>{cert.title}</h3><p>{cert.description}</p><p>{cert.issuer}</p>
    {cert.document && <button className="action" onClick={() => setSelected(cert)}>Preview certificate</button>}
    {cert.credential && <a href={publicPath(cert.credential)}>Verify credential</a>}</div>
    {cert.thumbnail && <img src={publicPath(cert.thumbnail)} alt={`${cert.title} thumbnail`} loading="lazy" />}
  </article>)}</div><dialog ref={preview} className="document-dialog" onClose={() => setSelected(null)} aria-label="Certificate preview">
    {selected && <><button className="action" autoFocus onClick={() => preview.current.close()}>Close preview</button><iframe src={publicPath(selected.document)} title={selected.title} /></>}
  </dialog></>
}

export function Personal() {
  return profile.personal.length > 0 && <Section label="08 / MORE THAN A RESUME" title={<>HUMAN, <em>AFTER ALL.</em></>}>
    <div className="personal">{profile.personal.map(item => <article key={item.title}>{item.image && <img src={publicPath(item.image)} alt={item.imageAlt || ''} loading="lazy" />}<h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
  </Section>
}

function HomeHero() {
  const ref = useRef(null)
  useParallax(ref)
  useLayoutEffect(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion:no-preference)', () => {
      const hero = ref.current
      gsap.timeline()
        .from(hero.querySelector('[data-portrait]'), { clipPath:'inset(100% 0 0 0)', duration:.8, ease:'power2.out' })
        .from(hero.querySelectorAll('[data-hero-line]'), { y:45, opacity:0, duration:.7, stagger:.16, clearProps:'transform,opacity' }, '-=.44')
    })
    return () => media.revert()
  }, [])
  return <header className="hero wrap" ref={ref}>
    <div className="hero-bar"><span className="wordmark">VINITBAGDE<span>.WORK</span></span><span className="kicker">PORTFOLIO 2026</span></div>
    <div className="hero-note"><span className="kicker">HEY THERE.</span><div><Asterisk aria-hidden="true" /><p>I turn ideas into<br /><em>intelligent systems.</em></p></div></div>
    <Portrait type="home" className="hero-portrait" />
    <h1 className="hero-title" aria-label="Vinit Bagde"><span data-hero-line>VINIT B<em>A</em>GDE</span><span data-hero-line aria-hidden="true">.WORK</span></h1>
    <div className="hero-bottom"><span className="kicker">ELECTRONICS & COMMUNICATION ENGINEERING</span><ScrollLink /></div>
  </header>
}

export default function Home() {
  return <>
    <Meta title="Home" />
    <HomeHero />
    <Section label="01 / A LITTLE ABOUT ME" title={<>I build things that connect the <em>physical</em> and digital worlds.</>} tone="light about-preview" id="about-preview">
      <div className="editorial"><div><p>{profile.introduction}</p><p>{profile.approach}</p><Action to="/about">More about me</Action></div><dl><dt>Discipline</dt><dd>Electronics & Communication Engineering</dd><dt>Based at</dt><dd>RCOEM, Nagpur</dd><dt>CGPA</dt><dd>8.77 / 10</dd><dt>Graduation</dt><dd>2027</dd><dt>Interests</dt><dd>Embedded systems, IoT, automotive electronics and product development</dd></dl></div>
    </Section>
    <Section label="02 / THINGS I’VE BUILT" title={<>SELECTED <em>WORK.</em></>}>
      <div className="featured">{featuredProjects.map((project,index) => <Feature key={project.slug} item={project} index={index} />)}</div>
      <Action to="/work" data-cursor="EXPLORE">View work archive</Action>
    </Section>
    <Section label="03 / WHAT I DO" title={<>THINGS I <em>CAN BUILD.</em></>} tone="warm"><Capabilities /></Section>
    <Section label="04 / WHERE I’VE WORKED" title="EXPERIENCE."><Experience /></Section>
    <Section label="05 / THE FOUNDATION" title={<>ALWAYS <em>LEARNING.</em></>} tone="warm-neutral"><Education /></Section>
    <Section label="06 / MILESTONES" title={<>EARNED. <em>NOT CLAIMED.</em></>}><Certifications /></Section>
    <Section label="07 / IN PROGRESS" title={<>NEVER DONE <em>BUILDING.</em></>}>
      <div className="list">{current.map(project => <article key={project.slug}><p className="kicker">{project.status}</p><div><h3>{project.title}</h3><p>{project.description}</p>{project.updated && <time dateTime={project.updated}>{project.updated}</time>}</div><Action to={`/work/${project.slug}`}>View project</Action></article>)}</div>
    </Section>
    <Personal />
  </>
}
