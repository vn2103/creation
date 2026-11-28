import React, { Suspense, lazy, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Route, Routes, useParams, useSearchParams } from 'react-router-dom'
import { featuredProjects, profile, projects, services, servicesAvailable } from './content'
import { Action, Artwork, Feature, Meta, PageHead, Portrait, Section, SocialLinks, Tags, number } from './ui'
import { Capabilities, Certifications, Education, Experience, Personal } from './Home'
import { publicPath } from './publicPath'

const TechnicalMarkdown = lazy(() => import('./TechnicalMarkdown'))

function About() {
  return <><Meta title="About" /><PageHead label="ABOUT / NAGPUR, INDIA" title={<>VINIT <em>BAGDE.</em></>} />
    <section className="about-lead wrap"><Portrait type="home" className="about-portrait" /><div><p className="kicker">THE ENGINEERING JOURNEY</p><h2>From circuits to connected systems.</h2><p>{profile.introduction}</p><p>{profile.approach}</p><Action to="/resume">View résumé</Action></div></section>
    <Section label="EDUCATION" title={<>My <em>foundation.</em></>} tone="warm-neutral"><Education /></Section>
    <Section label="PRACTICAL EXPERIENCE" title={<>Where I’ve <em>worked.</em></>}><Experience /></Section>
    <Section label="CAPABILITIES & CURRENT LEARNING" title={<>What I <em>build.</em></>} tone="warm"><Capabilities /></Section>
    <Section label="CERTIFICATIONS" title="Milestones."><Certifications /></Section>
    <Section label="ENGINEERING PHILOSOPHY" title={<>Start with <em>the problem.</em></>}><p className="short-copy">{profile.approach}</p><Action to="/contact">Start a conversation</Action></Section>
    <Personal />
  </>
}

function Archive() {
  return <>
    <Meta title="Work Archive" />
    <PageHead label="ENGINEERING / PROJECT INDEX" title={<>WORK <em>ARCHIVE.</em></>}>
      <p>Selected work spanning embedded electronics, industrial IoT and software.</p>
    </PageHead>
    <section className="wrap page-body" aria-label="Selected projects">
      <div className="archive">
        {featuredProjects.map((item, index) => <Feature key={item.slug} item={item} index={index} />)}
      </div>
    </section>
  </>
}

function Detail() {
  const { slug } = useParams()
  const index = projects.findIndex(item => item.slug === slug)
  const item = projects[index]
  if (!item) return <NotFound />
  const featuredIndex = featuredProjects.indexOf(item)
  const previous = featuredIndex > 0 ? featuredProjects[featuredIndex - 1] : null
  const next = featuredIndex >= 0 ? featuredProjects[featuredIndex + 1] : null
  const related = featuredProjects.filter(project => item.related?.includes(project.slug))
  return <><Meta title={item.title} description={item.description} />
    <PageHead label={`${number(index)} / ${item.category}${item.status ? ' / '+item.status : ''}`} title={item.title}><p>{item.description}</p><Tags items={item.technologies} /></PageHead>
    <div className="wrap detail">
      <Artwork item={item} index={index} eager />
      <section className="detail-row"><h2>Overview</h2><div><p>{item.objective || item.description}</p>{item.collaborator && <p>Collaboration with {item.collaborator}.</p>}{item.date && <p>{item.date}</p>}{item.updated && <p>Updated <time dateTime={item.updated}>{item.updated}</time></p>}</div></section>
      {item.architecture && <section className="detail-row"><h2>System overview</h2><ol className="flow" aria-label="Conceptual architecture">{item.architecture.map((step,i) => <li key={step}>{i > 0 && <ArrowRight size={16} aria-hidden="true" />}{step}</li>)}</ol></section>}
      {[['Implementation',item.implementation], ['Individual contribution',item.contribution], ['Testing and results',item.results], ['Observations',item.observations]].filter(([,text]) => text).map(([title,text]) => <section className="detail-row" key={title}><h2>{title}</h2><div><Suspense fallback={<p>Loading details…</p>}><TechnicalMarkdown>{text}</TechnicalMarkdown></Suspense></div></section>)}
      {item.gallery?.length > 0 && <section className="detail-row"><h2>Project media</h2><div className="detail-gallery">{item.gallery.map(asset => asset.type === 'video' ? <video key={asset.src} controls preload="none" src={publicPath(asset.src)} aria-label={asset.alt} /> : <img key={asset.src} src={publicPath(asset.src)} alt={asset.alt} loading="lazy" />)}</div></section>}
      {item.resources?.length > 0 && <section className="detail-row"><h2>Resources</h2><ul>{item.resources.map(resource => <li key={resource.href}><a href={publicPath(resource.href)}>{resource.label}</a></li>)}</ul></section>}
      {related.length > 0 && <section className="detail-row"><h2>Related work</h2><div className="inline-links">{related.map(project => <Action key={project.slug} to={`/work/${project.slug}`}>{project.title}</Action>)}</div></section>}
      <nav className="detail-nav" aria-label="Related projects">
        <Action to="/work">Back to work</Action>
        {previous && <Action to={`/work/${previous.slug}`}>Previous project</Action>}
        {next && <Action to={`/work/${next.slug}`}>Next project</Action>}
      </nav>
    </div>
  </>
}

function Services() {
  return <><Meta title="Services" /><PageHead label="SERVICES / COLLABORATION" title={<>HAVE A PROBLEM? <em>LET’S BUILD A SOLUTION.</em></>}><p>{servicesAvailable ? 'Get in touch to discuss the scope and availability for a collaboration.' : 'New project enquiries are currently paused.'}</p></PageHead>
    <div className="wrap page-body list">{services.map(([title, description, technologies, deliverables, related],i) => <article key={title}><p className="kicker">{number(i)}</p><div><h3>{title}</h3><p>{description}</p><p>{deliverables}</p><p className="kicker">{technologies}</p><Action to={`/work/${related}`}>Related project</Action></div>{servicesAvailable && <Action to="/contact?type=Freelance%20project">Enquire</Action>}</article>)}</div>
  </>
}

const types = ['Employment opportunity','Internship','Freelance project','Engineering collaboration','General enquiry']
function Contact() {
  const [params] = useSearchParams()
  const [draft, setDraft] = useState('')
  function submit(event) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const values = Object.fromEntries([...fields].map(([key,value]) => [key,value.trim()]))
    if (!values.name || !values.message) {
      const field = event.currentTarget.elements[!values.name ? 'name' : 'message']
      field.setCustomValidity('Enter a value with at least one non-space character.')
      field.reportValidity()
      return
    }
    const details = [`Name: ${values.name}`, `Email: ${values.email}`, '', values.message]
    if (values.budget) details.push('', `Budget: ${values.budget}`)
    if (values.timeline) details.push(`Timeline: ${values.timeline}`)
    const href = `mailto:${profile.email}?subject=${encodeURIComponent(values.type)}&body=${encodeURIComponent(details.join('\n'))}`
    setDraft(href)
  }
  return <><Meta title="Contact" /><PageHead label="CONTACT / ENQUIRIES" title={<>GOOD THINGS START WITH <em>A CONVERSATION.</em></>} />
    <div className="wrap contact-layout page-body"><aside><p className="kicker">DIRECT CONTACT</p><a href={`mailto:${profile.email}`}>{profile.email}</a><div className="inline-links"><SocialLinks /></div></aside>
      <form onSubmit={submit} onInput={event => { event.target.setCustomValidity?.(''); setDraft('') }}>
        <div className="form-grid"><label>Name<input name="name" autoComplete="name" required maxLength={100} /></label><label>Email<input name="email" type="email" autoComplete="email" required maxLength={150} /></label></div>
        <label>Enquiry type<select name="type" defaultValue={types.includes(params.get('type')) ? params.get('type') : 'General enquiry'}>{types.map(type => <option key={type}>{type}</option>)}</select></label>
        <label>Project description<textarea name="message" required rows={6} maxLength={1000} /></label>
        <div className="form-grid"><label>Budget (optional)<input name="budget" maxLength={100} /></label><label>Timeline (optional)<input name="timeline" maxLength={100} /></label></div>
        <p className="form-note">Prepare a draft here, then open it in your email app to send it.</p>
        <button className="action" type="submit">Prepare email draft <ArrowRight size={17} /></button>
        {draft && <p role="status"><a className="action" href={draft} target="_blank" rel="noopener noreferrer">Open in email app</a></p>}
      </form>
    </div>
  </>
}

function Resume() {
  return <><Meta title="Résumé" /><PageHead label="RÉSUMÉ / PROFILE" title={<>ENGINEERING <em>PROFILE.</em></>} /><section className="wrap page-body"><p className="short-copy">{profile.introduction}</p>
    {profile.resume ? <><a className="action" href={publicPath(profile.resume)} download>Download PDF</a><iframe className="resume-frame" src={publicPath(profile.resume)} title="Vinit Bagde résumé" /></> : <p>The résumé PDF is currently unavailable. Contact me for a copy.</p>}
    <div className="inline-links"><a className="action" href={`mailto:${profile.email}`}>Email</a><SocialLinks /><Action to="/contact">Contact</Action></div></section></>
}

function NotFound() {
  return <><Meta title="Page not found" /><PageHead label="404 / CIRCUIT OPEN" title={<>SIGNAL <em>LOST.</em></>}><p>This page could not be found.</p><Action to="/home">Return to home</Action></PageHead></>
}

export default function Pages() {
  return <Routes>
    <Route path="about" element={<About />} />
    <Route path="work" element={<Archive />} />
    <Route path="work/:slug" element={<Detail />} />
    <Route path="services" element={<Services />} />
    <Route path="contact" element={<Contact />} />
    <Route path="resume" element={<Resume />} />
    <Route path="*" element={<NotFound />} />
  </Routes>
}
