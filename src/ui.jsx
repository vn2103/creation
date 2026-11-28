import React, { useLayoutEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUp, ArrowUpRight, Asterisk, Github, Linkedin, X } from 'lucide-react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { navigation, profile } from './content'
import intro from './opening.module.css'

gsap.registerPlugin(ScrollTrigger)
export const number = index => String(index + 1).padStart(2, '0')

export function Meta({ title, description = 'Embedded systems, electronics and connected products. The engineering portfolio of Vinit Bagde.' }) {
  const { pathname } = useLocation()
  const site = import.meta.env.VITE_SITE_URL
  return <Helmet>
    <title>{title ? `${title} — Vinit Bagde` : 'Vinit Bagde — Engineering Portfolio'}</title>
    <meta name="description" content={description} />
    <meta property="og:title" content={title ? `${title} — Vinit Bagde` : 'Vinit Bagde — Engineering Portfolio'} />
    <meta property="og:description" content={description} />
    <meta property="og:type" content="website" />
    {site && <link rel="canonical" href={new URL(pathname, site).href} />}
    {site && <meta property="og:url" content={new URL(pathname, site).href} />}
    {site && <meta property="og:image" content={new URL('/images/portraits/intro-portrait.webp', site).href} />}
  </Helmet>
}

export function SocialLinks({ icons = false }) {
  return <><a href={profile.github} aria-label="GitHub">{icons ? <Github size={18} /> : 'GitHub'}</a><a href={profile.linkedin} aria-label="LinkedIn">{icons ? <Linkedin size={18} /> : 'LinkedIn'}</a></>
}

export function Action({ to, children, ...props }) {
  return <Link to={to} className="action" {...props}>{children}<ArrowUpRight size={17} aria-hidden="true" /></Link>
}

export function Portrait({ type, className, decorative = false }) {
  return <figure className={className} data-portrait>
    <img src={`/images/portraits/${type}-portrait.webp`} alt={decorative ? '' : 'Anonymous silhouette used as a portrait placeholder'} fetchPriority="high" width={type === 'intro' ? 1200 : 800} height={type === 'intro' ? 800 : 1000} />
    <figcaption>Portrait placeholder</figcaption>
  </figure>
}

export function useParallax(ref) {
  useLayoutEffect(() => {
    const surface = ref.current
    if (!surface) return
    const media = gsap.matchMedia()
    media.add('(pointer:fine) and (prefers-reduced-motion:no-preference)', () => {
      const image = surface.querySelector('[data-portrait] img')
      if (!image) return
      const x = gsap.quickTo(image, 'x', { duration: .55 })
      const y = gsap.quickTo(image, 'y', { duration: .55 })
      const move = event => {
        const rect = surface.getBoundingClientRect()
        x(((event.clientX - rect.left) / rect.width - .5) * 14)
        y(((event.clientY - rect.top) / rect.height - .5) * 10)
      }
      const reset = () => { x(0); y(0) }
      surface.addEventListener('pointermove', move)
      surface.addEventListener('pointerleave', reset)
      return () => {
        surface.removeEventListener('pointermove', move)
        surface.removeEventListener('pointerleave', reset)
      }
    })
    return () => media.revert()
  }, [ref])
}

export function Opening() {
  const navigate = useNavigate()
  const [entering, setEntering] = useState(false)
  const surface = useRef(null)
  const curtain = useRef(null)
  useParallax(surface)
  useLayoutEffect(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion:no-preference)', () => {
      gsap.timeline({ defaults:{ duration:.65, ease:'power3.out' } })
        .from(surface.current.querySelector('[data-portrait]'), { clipPath:'inset(50% 0 50% 0)' })
        .from(surface.current.querySelectorAll('[data-line]'), { yPercent:104, opacity:0, stagger:.09 }, '-=.45')
        .from(surface.current.querySelectorAll('[data-opening-end]'), { y:12, opacity:0, stagger:.12 }, '-=.25')
    })
    return () => media.revert()
  }, [])
  useLayoutEffect(() => {
    if (!entering) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      navigate('/home')
      return
    }
    const transition = gsap.fromTo(curtain.current, { y:0, yPercent:101 }, { yPercent:0, duration:.46, ease:'power3.inOut', onComplete:() => navigate('/home') })
    return () => transition.kill()
  }, [entering, navigate])
  return <main className={intro.opening} ref={surface}>
    <Meta />
    <header className={intro.header}>
      <Link to="/" className={intro.brand}><span>VB<span className={intro.dot}>.</span></span> VINIT BAGDE</Link>
      <span className={intro.index}>INDEPENDENT PORTFOLIO <span>© 2026</span></span>
      <div className={intro.social}><SocialLinks icons /></div>
    </header>
    <div className={intro.stage}>
      <div className={intro.eyebrow}><i /> ELECTRONICS & COMMUNICATION ENGINEERING</div>
      <Portrait type="intro" className={intro.portrait} />
      <h1 className={intro.title} aria-label="Curious by nature. Engineer by choice.">
        <span className={intro.upper}><span data-line>CURIOUS</span><span data-line>BY NATURE<span className={intro.dot}>.</span></span></span>
        <span className={intro.lower}><span data-line>ENGINEER</span><span data-line>BY CHOICE<span className={intro.dot}>.</span></span></span>
      </h1>
      <p className={intro.annotation} data-opening-end>Always building.</p>
    </div>
    <div className={intro.enter} data-opening-end><button disabled={entering} onClick={() => {
      try { sessionStorage.setItem('portfolio-entered','true') } catch { /* Storage can be disabled. */ }
      setEntering(true)
    }}>Go to Home <ArrowRight size={19} /></button></div>
    <footer className={intro.footer}><span>NAGPUR, INDIA</span><span>DESIGNED TO THINK. BUILT TO CREATE.</span></footer>
    {entering && <div aria-hidden="true" ref={curtain} className="entry-curtain" />}
  </main>
}

function Cursor() {
  const ref = useRef(null)
  useLayoutEffect(() => {
    const pointer = matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)')
    const element = ref.current
    const move = event => {
      if (!pointer.matches || event.pointerType !== 'mouse') { element.hidden = true; return }
      const link = event.target instanceof Element && event.target.closest('a,button')
      element.hidden = false
      element.style.transform = `translate(${event.clientX + 13}px,${event.clientY + 13}px)`
      element.dataset.active = link ? 'true' : 'false'
      const label = link ? link.dataset.cursor || '' : ''
      if (element.textContent !== label) element.textContent = label
    }
    const hide = () => { element.hidden = true }
    window.addEventListener('pointermove', move)
    document.documentElement.addEventListener('pointerleave', hide)
    window.addEventListener('blur', hide)
    return () => {
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', hide)
      window.removeEventListener('blur', hide)
    }
  }, [])
  return <div ref={ref} className="cursor" aria-hidden="true" hidden />
}

export function MainLayout() {
  const dialog = useRef(null)
  const menu = useRef(null)
  const main = useRef(null)
  const location = useLocation()

  useLayoutEffect(() => {
    if (dialog.current.open) dialog.current.close()
    window.scrollTo(0, 0)
    main.current.focus({ preventScroll:true })
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion:no-preference)', () => {
      gsap.from(main.current, { opacity:.75, duration:.32, clearProps:'opacity' })
      main.current.querySelectorAll('[data-reveal]').forEach(element => {
        gsap.from(element, { y:25, opacity:.65, duration:.7, clearProps:'transform,opacity', scrollTrigger:{trigger:element,start:'top 95%',once:true} })
      })
    })
    return () => media.revert()
  }, [location.pathname])

  return <div className="portfolio">
    <a className="skip" href="#main">Skip to content</a>
    <main id="main" tabIndex={-1} ref={main}><Outlet /></main>
    <Footer />
    <Link className="monogram" to="/home" aria-label="Portfolio home">VB<span>.</span></Link>
    <button ref={menu} className="menu-trigger" onClick={() => dialog.current.showModal()} aria-haspopup="dialog"><Asterisk size={21} aria-hidden="true" /> MENU</button>
    <dialog ref={dialog} className="navigation" aria-labelledby="menu-title" onClose={() => {
      if (main.current && !main.current.contains(document.activeElement) && document.activeElement !== main.current) menu.current?.focus()
    }}>
      <div className="nav-top"><p className="kicker" id="menu-title">VINIT BAGDE / INDEX</p><button autoFocus onClick={() => dialog.current.close()} aria-label="Close menu"><X /></button></div>
      <nav aria-label="Portfolio">{navigation.map(([label, href], index) => <NavLink key={href} to={href} onClick={() => dialog.current.close()} style={{'--delay':`${index * 30}ms`}}><small>{number(index)}</small>{label}<ArrowUpRight aria-hidden="true" /></NavLink>)}</nav>
      <div className="nav-secondary"><Link to="/resume">Resume</Link><SocialLinks /><Link to="/">Opening page</Link></div>
    </dialog>
    <Cursor />
  </div>
}

function Footer() {
  const location = useLocation()
  return <footer className="footer wrap">
    <p className="kicker">11 / HAVE SOMETHING IN MIND?</p>
    <h2>LET’S BUILD<br /><em>SOMETHING.</em></h2>
    <div className="footer-mid"><p>Good things start with a conversation.</p>{location.pathname === '/contact' ? <a href={`mailto:${profile.email}`}>{profile.email}</a> : <Action to="/contact">Get in touch</Action>}</div>
    <div className="footer-links"><a href={`mailto:${profile.email}`}>Email</a><SocialLinks /><Link to="/resume">Resume</Link><Link to="/services">Services</Link><button onClick={() => { document.querySelector('main')?.focus({ preventScroll:true }); window.scrollTo({ top:0, behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }) }}>Back to top <ArrowUp size={14} /></button></div>
    <div className="footer-word" aria-hidden="true">VINITBAGDE.</div>
    <p className="kicker">© {new Date().getFullYear()} VINIT BAGDE</p>
  </footer>
}

export function PageHead({ label, title, children }) {
  return <header className="page-head wrap"><Link to="/home" className="wordmark">VINITBAGDE<span>.WORK</span></Link><p className="kicker">{label}</p><h1>{title}</h1>{children}</header>
}
export function Section({ label, title, children, tone = '', id }) {
  return <section className={`section wrap ${tone}`} id={id}><div data-reveal><p className="kicker">{label}</p><h2>{title}</h2></div>{children}</section>
}
export function Tags({ items = [] }) {
  return items.length > 0 && <ul className="tags">{items.map(item => <li key={item}>{item}</li>)}</ul>
}
export function Artwork({ item, index = 0, eager = false }) {
  return <figure className={`artwork art-${index % 3}`}>
    {item.image ? <img src={item.image} alt={item.illustrative ? 'Illustrative printed circuit board' : item.imageAlt || item.title} loading={eager ? 'eager' : 'lazy'} /> : <div className="art-diagram" aria-hidden="true"><div /><div /><div /><span>{number(index)}</span></div>}
    {(!item.image || item.illustrative) && <figcaption>{item.image ? 'Illustrative image' : 'Concept graphic'}</figcaption>}
  </figure>
}
export function Feature({ item, index, base = '/work' }) {
  return <article className="feature" data-reveal>
    <Link to={`${base}/${item.slug}`} className="feature-image" aria-label={`View ${item.title}`} data-cursor={base === '/work' ? 'VIEW PROJECT' : 'EXPLORE'}><Artwork item={item} index={index} /></Link>
    <div className="feature-copy"><p className="kicker"><span>{number(index)} / </span>{item.category}{item.status && ` · ${item.status}`}</p>
      <h3><Link to={`${base}/${item.slug}`}>{item.title}</Link></h3>
      <p>{item.description}</p>
      {item.collaborator && <p className="kicker">Collaboration / {item.collaborator}</p>}
      <Tags items={item.technologies} />
      <Action to={`${base}/${item.slug}`}>{base === '/work' ? 'View Project' : 'Read Experiment'}</Action>
    </div>
  </article>
}
export function ScrollLink() {
  return <a href="#about-preview" className="scroll-link">Scroll to explore <ArrowDown size={15} /></a>
}
