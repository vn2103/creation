import React, { Suspense, lazy, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link, Route, Routes, useParams, useSearchParams } from 'react-router-dom'
import { profile, projects, experiments, workCategories, labCategories, journalCategories, services, servicesAvailable } from './content'
import { Action, Artwork, Feature, Meta, PageHead, Portrait, Section, SocialLinks, Tags, number } from './ui'
import { ArticleRows, Capabilities, Certifications, Education, Experience, Personal, publishedArticles, readingTime } from './Home'

const TechnicalMarkdown = lazy(() => import('./TechnicalMarkdown'))

function About() {
  return <><Meta title="About" /><PageHead label="ABOUT / NAGPUR, INDIA" title={<>VINIT <em>BAGDE.</em></>} />
    <section className="about-lead wrap"><Portrait type="home" className="about-portrait" /><div><p className="kicker">THE ENGINEERING JOURNEY</p><h2>From circuits to connected systems.</h2><p>{profile.introduction}</p><p>{profile.approach}</p><Action to="/resume">View résumé</Action></div></section>
    <Section label="EDUCATION" title={<>My <em>foundation.</em></>} tone="light"><Education /></Section>
    <Section label="PRACTICAL EXPERIENCE" title={<>Where I’ve <em>worked.</em></>}><Experience /></Section>
    <Section label="CAPABILITIES & CURRENT LEARNING" title={<>What I <em>build.</em></>} tone="forest"><Capabilities /></Section>
    <Section label="CERTIFICATIONS" title="Milestones."><Certifications /></Section>
    <Section label="ENGINEERING PHILOSOPHY" title={<>Start with <em>the problem.</em></>}><p className="short-copy">{profile.approach}</p><Action to="/contact">Start a conversation</Action></Section>
    <Personal />
  </>
}

function Filter({ categories, value, onChange, label }) {
  return <div className="filters" role="group" aria-label={label}>{['All', ...categories].map(category => <button key={category} aria-pressed={value === category} onClick={() => onChange(category)}>{category}</button>)}</div>
}

function Archive({ lab = false }) {
  const [params, setParams] = useSearchParams()
  const items = lab ? experiments : projects
  const categories = lab ? labCategories : workCategories
  const selected = categories.includes(params.get('category')) ? params.get('category') : 'All'
  const visible = items.filter(item => selected === 'All' || item.tags.includes(selected))
  return <><Meta title={lab ? 'The Lab' : 'Work Archive'} />
    <PageHead label={lab ? 'ENGINEERING LAB' : 'ENGINEERING / PROJECT INDEX'} title={lab ? <>EXPERIMENT. FAIL. <em>ITERATE.</em></> : <>WORK <em>ARCHIVE.</em></>}><p>{lab ? 'Experiments, prototypes and questions worth testing.' : 'Selected work spanning embedded electronics, industrial IoT and software.'}</p></PageHead>
    <section className="wrap page-body">
      <Filter categories={categories} value={selected} label={lab ? 'Experiment categories' : 'Project categories'} onChange={category => setParams(category === 'All' ? {} : { category }, { preventScrollReset:true })} />
      <p className="kicker results" aria-live="polite">{visible.length} {lab ? 'experiments' : 'projects'}</p>
      <div className="archive">{visible.map(item => <Feature key={item.slug} item={item} index={items.indexOf(item)} base={lab ? '/lab' : '/work'} />)}</div>
    </section>
  </>
}

function Detail({ lab = false }) {
  const { slug } = useParams()
  const items = lab ? experiments : projects
  const base = lab ? '/lab' : '/work'
  const index = items.findIndex(item => item.slug === slug)
  const item = items[index]
  if (!item) return <NotFound />
  return <><Meta title={item.title} description={item.description} />
    <PageHead label={`${number(index)} / ${item.category}${item.status ? ' / '+item.status : ''}`} title={item.title}><p>{item.description}</p><Tags items={item.technologies} /></PageHead>
    <div className="wrap detail">
      <Artwork item={item} index={index} eager />
      <section className="detail-row"><h2>{lab ? 'Purpose' : 'Overview'}</h2><div><p>{item.objective || item.description}</p>{item.collaborator && <p>Collaboration with {item.collaborator}.</p>}{item.date && <p>{item.date}</p>}{item.updated && <p>Updated <time dateTime={item.updated}>{item.updated}</time></p>}</div></section>
      {item.architecture && <section className="detail-row"><h2>System overview</h2><ol className="flow" aria-label="Conceptual architecture">{item.architecture.map((step,i) => <li key={step}>{i > 0 && <ArrowRight size={16} aria-hidden="true" />}{step}</li>)}</ol></section>}
      {[['Implementation',item.implementation], ['Individual contribution',item.contribution], ['Testing and results',item.results], ['Observations',item.observations]].filter(([,text]) => text).map(([title,text]) => <section className="detail-row" key={title}><h2>{title}</h2><div><Suspense fallback={<p>Loading details…</p>}><TechnicalMarkdown>{text}</TechnicalMarkdown></Suspense></div></section>)}
      {item.gallery?.length > 0 && <section className="detail-row"><h2>Project media</h2><div className="detail-gallery">{item.gallery.map(asset => asset.type === 'video' ? <video key={asset.src} controls preload="none" src={asset.src} aria-label={asset.alt} /> : <img key={asset.src} src={asset.src} alt={asset.alt} loading="lazy" />)}</div></section>}
      {item.resources?.length > 0 && <section className="detail-row"><h2>Resources</h2><ul>{item.resources.map(resource => <li key={resource.href}><a href={resource.href}>{resource.label}</a></li>)}</ul></section>}
      {item.related?.length > 0 && <section className="detail-row"><h2>Related work</h2><div className="inline-links">{projects.filter(project => item.related.includes(project.slug)).map(project => <Action key={project.slug} to={`/work/${project.slug}`}>{project.title}</Action>)}</div></section>}
      <nav className="detail-nav" aria-label="Related entries"><Action to={base}>Back to {lab ? 'the lab' : 'work'}</Action>{index > 0 && <Action to={`${base}/${items[index-1].slug}`}>Previous {lab ? 'experiment' : 'project'}</Action>}{index + 1 < items.length && <Action to={`${base}/${items[index+1].slug}`}>Next {lab ? 'experiment' : 'project'}</Action>}</nav>
    </div>
  </>
}

function Journal() {
  const [category, setCategory] = useState('All')
  const items = publishedArticles().filter(article => category === 'All' || article.category === category)
  return <><Meta title="Journal" /><PageHead label="TECHNICAL JOURNAL" title={<>UNFILTERED <em>NOTES.</em></>} /><div className="wrap page-body"><Filter categories={journalCategories} value={category} onChange={setCategory} label="Journal categories" /><ArticleRows items={items} /></div></>
}

function Article() {
  const { slug } = useParams()
  const items = publishedArticles()
  const index = items.findIndex(item => item.slug === slug)
  const article = items[index]
  if (!article) return <NotFound />
  return <><Meta title={article.title} description={article.description} /><PageHead label={`${article.category} / ${readingTime(article)} MIN READ`} title={article.title}><p>{article.author || profile.name} · <time dateTime={article.date}>{article.date}</time></p></PageHead>
    <div className="wrap detail">
      {article.image && <Artwork item={article} eager />}
      <article className="prose"><Suspense fallback={<p>Loading article…</p>}><TechnicalMarkdown contents>{article.body}</TechnicalMarkdown></Suspense></article>
      <nav className="detail-nav" aria-label="Article navigation"><Action to="/journal">Back to journal</Action>{index > 0 && <Action to={`/journal/${items[index-1].slug}`}>Previous article</Action>}{index + 1 < items.length && <Action to={`/journal/${items[index+1].slug}`}>Next article</Action>}</nav>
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
    {profile.resume ? <><a className="action" href={profile.resume} download>Download PDF</a><iframe className="resume-frame" src={profile.resume} title="Vinit Bagde résumé" /></> : <p>The résumé PDF is currently unavailable. Contact me for a copy.</p>}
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
    <Route path="lab" element={<Archive lab />} />
    <Route path="lab/:slug" element={<Detail lab />} />
    <Route path="journal" element={<Journal />} />
    <Route path="journal/:slug" element={<Article />} />
    <Route path="services" element={<Services />} />
    <Route path="contact" element={<Contact />} />
    <Route path="resume" element={<Resume />} />
    <Route path="*" element={<NotFound />} />
  </Routes>
}
