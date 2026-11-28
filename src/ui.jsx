import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUp, ArrowUpRight, Asterisk, Github, Linkedin, Power, X } from 'lucide-react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { navigation, profile } from './content'
import intro from './opening.module.css'
import { publicPath } from './publicPath'

gsap.registerPlugin(ScrollTrigger)
export const number = index => String(index + 1).padStart(2, '0')

export function Meta({ title, description = 'Embedded systems, electronics and connected products. The engineering portfolio of Vinit Bagde.' }) {
  const { pathname } = useLocation()
  const origin = import.meta.env.VITE_SITE_URL
  const site = origin && origin.replace(/\/$/, '') + '/'
  return <Helmet>
    <title>{title ? `${title} — Vinit Bagde` : 'Vinit Bagde — Engineering Portfolio'}</title>
    <meta name="description" content={description} />
    <meta property="og:title" content={title ? `${title} — Vinit Bagde` : 'Vinit Bagde — Engineering Portfolio'} />
    <meta property="og:description" content={description} />
    <meta property="og:type" content="website" />
    {site && <link rel="canonical" href={new URL(pathname.slice(1), site).href} />}
    {site && <meta property="og:url" content={new URL(pathname.slice(1), site).href} />}
    {site && <meta property="og:image" content={new URL('images/portraits/intro-portrait.webp', site).href} />}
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
    <img src={publicPath(`/images/portraits/${type}-portrait.webp`)} alt={decorative ? '' : 'Silhouette viewed from behind'} fetchPriority="high" width={type === 'intro' ? 1200 : 800} height={type === 'intro' ? 800 : 1000} />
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

const openingNotes = [
  'Stay curious.\nKeep making.',
  'Think it through.\nThen build it.',
  'Make it work.\nMake it better.',
  'Small steps.\nReal progress.',
]

function OpeningNote() {
  const [note, setNote] = useState(0)
  const [length, setLength] = useState(openingNotes[0].length)

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let timer
    let index = 0
    let count = 0

    function type() {
      const phrase = openingNotes[index]
      setNote(index)
      setLength(count)
      if (count < phrase.length) {
        count += 1
        timer = window.setTimeout(type, 58)
      } else {
        index = (index + 1) % openingNotes.length
        count = 0
        timer = window.setTimeout(type, 2500)
      }
    }

    function sync() {
      window.clearTimeout(timer)
      index = 0
      count = 0
      if (motion.matches) {
        setNote(0)
        setLength(openingNotes[0].length)
      } else {
        setNote(0)
        setLength(0)
        timer = window.setTimeout(type, 950)
      }
    }

    sync()
    motion.addEventListener('change', sync)
    return () => {
      window.clearTimeout(timer)
      motion.removeEventListener('change', sync)
    }
  }, [])

  return <div className={intro.noteReveal} data-opening-end>
    <p className={intro.annotation} data-side={note % 2 === 0 ? 'right' : 'left'}>
      <span className={intro.noteAccessible}>{openingNotes[0].replace('\n', ' ')}</span>
      <svg className={intro.quoteArrow} viewBox="0 0 64 36" fill="none" aria-hidden="true">
        <path d="M61 32C43 35 24 24 8 7m0 0 3 10M8 7l11 2" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span aria-hidden="true" className={intro.typed}>{openingNotes[note].slice(0, length)}</span>
    </p>
  </div>
}

const boardLayouts = [
  {
    side: 'left',
    chip: { x: 67, y: 131, width: 62, height: 61 },
    traces: [
      'M15 217H53L75 195V192',
      'M16 172H67',
      'M26 141H67',
      'M38 71V98L81 131',
      'M55 35V89L95 131',
      'M80 48V83L109 112V131',
      'M129 140H160L194 106H280L321 65H383',
      'M129 151H175L205 121H289L325 85H386',
      'M129 163H193L219 137H307L337 107H383',
      'M129 175H153L189 211H252L274 189H352',
      'M108 192V218L129 239H211',
      'M207 53H252L275 30H346',
      'M216 91L241 66H275L297 44H358',
    ],
    vias: [[15,217], [16,172], [26,141], [38,71], [55,35], [80,48], [383,65], [386,85], [383,107], [352,189], [211,239], [207,53], [346,30], [216,91], [358,44]],
    contacts: [[27,191], [37,191], [47,191], [163,51], [163,62], [163,73]],
    signalLanes: [2, 4, 6, 7, 8, 9, 11],
  },
  {
    side: 'right',
    chip: { x: 258, y: 58, width: 67, height: 47 },
    traces: [
      'M20 129H85L117 97H220L258 70',
      'M33 151H99L130 120H223L258 89',
      'M22 177H105L149 133H238L266 105',
      'M42 201H132L185 148H254L283 119V105',
      'M302 105V155L330 183H366',
      'M325 89H343L368 114H387',
      'M325 73H354L369 58H387',
      'M291 58V44L311 24H349',
      'M268 58V34L253 19H221',
      'M100 223H161L208 176H246',
      'M176 54H199L219 74H244',
      'M234 229H277L313 193H341',
      'M352 143H365L384 162',
    ],
    vias: [[20,129], [33,151], [22,177], [42,201], [366,183], [387,114], [387,58], [349,24], [221,19], [100,223], [246,176], [176,54], [244,74], [234,229], [384,162]],
    contacts: [[362,28], [372,28], [382,28], [220,194], [220,204], [220,214]],
    signalLanes: [0, 1, 3, 4, 5, 7, 10],
  },
]

function BoardTraces() {
  return <div className={intro.board} aria-hidden="true">
    {boardLayouts.map(({ side, chip, traces, vias, contacts, signalLanes }) => (
      <svg key={side} className={side === 'left' ? intro.tracesLeft : intro.tracesRight} viewBox="0 0 400 250" fill="none" focusable="false">
        <defs>
          <pattern id={`pcb-grid-${side}`} width="13" height="13" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="0.75" fill="currentColor" />
          </pattern>
        </defs>
        <path className={intro.grid} d="M13 238V73L73 13H387V176L324 238Z" fill={`url(#pcb-grid-${side})`} />
        <g className={intro.boardFrame}>
          <path d="M5 111V68L66 7H161M394 138V190L343 242H289M20 113V76L77 19H121M378 194L344 228H316" />
          <circle cx="16" cy="236" r="6" />
          <circle cx="384" cy="14" r="6" />
        </g>
        {traces.map(path => <path key={path} className={intro.trace} d={path} />)}
        {vias.map(([x, y]) => <circle key={`${x},${y}`} className={intro.pad} cx={x} cy={y} r="3" />)}
        {contacts.map(([x, y]) => <rect key={`${x},${y}`} className={intro.contactPad} x={x} y={y} width="5" height="5" rx="1" />)}
        <rect className={intro.chip} {...chip} rx="5" />
        <rect className={intro.chipInset} x={chip.x + 8} y={chip.y + 8} width={chip.width - 16} height={chip.height - 16} rx="2" />
        <circle className={intro.pad} cx={chip.x + 13} cy={chip.y + 13} r="2" />
        {signalLanes.map((lane, index) => (
          <path key={lane} className={intro.signal} d={traces[lane]} pathLength="100" style={{
            '--signal-delay': `${index * 170 + (side === 'right' ? 240 : 0)}ms`,
            '--signal-duration': `${2.4 + (index % 3) * .55}s`,
            '--signal-direction': index % 3 === 0 ? 'reverse' : 'normal',
          }} />
        ))}
      </svg>
    ))}
  </div>
}

export function Opening() {
  const navigate = useNavigate()
  const [entering, setEntering] = useState(false)
  const [powered, setPowered] = useState(false)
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
  return <main className={intro.opening} data-powered={powered} ref={surface}>
    <Meta />
    <header className={intro.header}>
      <Link to="/" className={intro.brand}><span>VB<span className={intro.dot}>.</span></span> VINIT BAGDE</Link>
      <span className={intro.index}>INDEPENDENT PORTFOLIO <span>© 2026</span></span>
      <div className={intro.social}><SocialLinks icons /></div>
    </header>
    <div className={intro.stage}>
      <BoardTraces />
      <div className={intro.eyebrow}><i /> ELECTRONICS & COMMUNICATION ENGINEERING</div>
      <Portrait type="intro" className={intro.portrait} />
      <h1 className={intro.title} aria-label="Curious by nature. Engineer by choice.">
        <span className={intro.upper}><span data-line>CURIOUS</span><span data-line>BY NATURE<span className={intro.dot}>.</span></span></span>
        <span className={intro.lower}><span data-line>ENGINEER</span><span data-line>BY CHOICE<span className={intro.dot}>.</span></span></span>
      </h1>
      <OpeningNote />
    </div>
    <div className={intro.enter} data-opening-end>
      <button type="button" className={intro.homeButton} disabled={entering} onClick={() => {
        try { sessionStorage.setItem('portfolio-entered','true') } catch { /* Storage can be disabled. */ }
        setEntering(true)
      }}>Go to Home <ArrowRight size={19} /></button>
    </div>
    <footer className={intro.footer}>
      <span>NAGPUR, INDIA</span>
      <span>DESIGNED TO THINK. BUILT TO CREATE.</span>
      <button type="button" className={intro.powerButton} role="switch" aria-label="PCB power" aria-checked={powered} disabled={entering} onClick={() => setPowered(value => !value)}>
        <Power size={19} aria-hidden="true" />
      </button>
    </footer>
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
    <p className="kicker">{number(profile.personal.length > 0 ? 8 : 7)} / HAVE SOMETHING IN MIND?</p>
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
  return <figure className={`artwork art-${index % 3}${item.illustrative ? ' artwork-illustrative' : ''}`}>
    {item.image ? <img src={publicPath(item.image)} alt={item.illustrative ? 'Illustrative printed circuit board' : item.imageAlt || item.title} loading={eager ? 'eager' : 'lazy'} /> : <div className="art-diagram" aria-hidden="true"><div /><div /><div /><span>{number(index)}</span></div>}
    {(!item.image || item.illustrative) && <figcaption>{item.image ? 'Illustrative image' : 'Concept graphic'}</figcaption>}
  </figure>
}
export function Feature({ item, index }) {
  return <article className="feature" data-reveal>
    <Link to={`/work/${item.slug}`} className="feature-image" aria-label={`View ${item.title}`} data-cursor="VIEW PROJECT"><Artwork item={item} index={index} /></Link>
    <div className="feature-copy"><p className="kicker"><span>{number(index)} / </span>{item.category}{item.status && ` · ${item.status}`}</p>
      <h3><Link to={`/work/${item.slug}`}>{item.title}</Link></h3>
      <p>{item.description}</p>
      {item.collaborator && <p className="kicker">Collaboration / {item.collaborator}</p>}
      <Tags items={item.technologies} />
      <Action to={`/work/${item.slug}`}>View Project</Action>
    </div>
  </article>
}
export function ScrollLink() {
  return <a href="#about-preview" className="scroll-link">Scroll to explore <ArrowDown size={15} /></a>
}
