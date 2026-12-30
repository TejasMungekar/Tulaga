import { lazy, Suspense, useEffect, useRef, useState, type CSSProperties, type FormEvent, type ReactNode } from 'react'
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation, useParams, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useSpring, useTransform, type Variants } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Check, Globe2, Menu, PackageCheck, ShieldCheck, Ship, X } from 'lucide-react'
import Lenis from 'lenis'
import { productCatalog } from './catalog'

const MaskedHeading = lazy(() => import('./components/MaskedHeading'))

const photo = (id: string, width = 1200) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=86`
const heroPhoto = '/tulaga-assets/TULAGA/h1.jpg'
const heroVideos = ['/videos/spices.mp4', '/videos/seed-oil.mp4', '/videos/flours.mp4', '/videos/soya-chunks.mp4']
const categories = [
  { name: 'Spices', detail: 'Whole spices, ground spices and signature blends, sourced for authentic flavour.', image: '/tulaga-assets/TULAGA/PRODUCTS/SPICES.jpg', tag: '01 / AROMATIC', slug: 'spices' },
  { name: 'Cereals', detail: 'Everyday grains selected and graded for consistent quality.', image: '/tulaga-assets/TULAGA/PRODUCTS/GRAINS.jpg', tag: '02 / HARVEST', slug: 'grains-pulses' },
  { name: 'Pulses', detail: 'A dependable range of lentils, beans and pulses for global retail.', image: '/tulaga-assets/TULAGA/PRODUCTS/pulses.jpg', tag: '03 / NUTRIENT-RICH', slug: 'grains-pulses' },
  { name: 'Herbs', detail: 'Carefully selected herbs and botanicals from trusted growing regions.', image: '/tulaga-assets/TULAGA/PRODUCTS/herbs.jpg', tag: '04 / NATURAL', slug: 'herbs' },
  { name: 'Seed oils', detail: 'Quality oils and oilseeds prepared for modern supply chains.', image: '/tulaga-assets/TULAGA/PRODUCTS/seed oils.jpg', tag: '05 / PURE', slug: 'oil-seeds-oils' },
  { name: 'Dry fruits & nuts', detail: 'A varied selection of dried fruits and nuts, packed with care.', image: '/tulaga-assets/TULAGA/PRODUCTS/Dry fruits & nuts.jpg', tag: '06 / SELECTED', slug: 'dry-fruits-nuts' },
]
const certifications = ['APEDA Registered', 'Spices Board India', 'FSSAI Central License', 'ISO 22000:2018', 'HACCP & GMP', 'US FDA Registered']
const testimonials = [
  ['Rohan Deshmukh', 'Procurement Lead, Meridian Foods UK', '“Tulaja consistently delivers our mixed-spice and lentil containers on schedule with zero customs discrepancies. Their private-label pouch quality matches European retail standards.”'],
  ['Nadia Al-Mansoor', 'Director, Gulf Heritage Imports LLC', '“Their R&D team customized three regional masala blends for our supermarket network. Aroma retention and moisture control across sea freight have been exceptional.”'],
  ['David Chan', 'VP Sourcing, Pacific Rim Grocers', '“Transparent pricing, clean lab reports on every lot, and responsive post-shipment documentation make Tulaja our primary sourcing partner in India.”'],
]
const partnerLogos = [
  { name: 'Dhara', file: 'dhara.jpg' },
  { name: 'Gits', file: 'gits.png' },
  { name: 'Everest', file: 'everest.jpg' },
  { name: 'Kissan', file: 'kissan.jpg' },
  { name: 'Suhana', file: 'suhana.jpg' },
  { name: 'Haldiram’s', file: 'haldirams.svg' },
  { name: 'Top Ramen', file: 'top-ramen.png' },
  { name: 'Bikaji', file: 'bikaji.jpg' },
  { name: 'BRU', file: 'bru.jpg' },
  { name: 'Dabur', file: 'dabur.png' },
  { name: 'Nilon’s', file: 'nilons.jpg' },
  { name: 'Kohinoor', file: 'kohinoor.svg' },
  { name: 'Medimix', file: 'medimix-origin.jpg' },
  { name: 'Mysore Soap & Agarbatti', file: 'mysore-sandal.png' },
  { name: 'Patanjali', file: 'patanjali.svg' },
  { name: 'Ruchi / Nutrela Soya Chunks', wordmark: 'NUTRELA', tone: 'nutrela' },
  { name: 'Silver Coin Atta', file: 'silver-coin.jpg' },
  { name: 'Tez Mustard Oil', wordmark: 'TEZ', tone: 'tez' },
  { name: 'Vijaya Ghee', file: 'vijaya.png' },
  { name: 'Wipro Product', file: 'wipro-consumer-care.png' },
  { name: 'Yardley Talc / Deo / Soap', file: 'yardley.png' },
]

const reveal: Variants = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: .55, ease: [0.22, 1, .36, 1] } } }
const once = { once: true, amount: .16 }

function ScrollReset() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

function Header() {
  const [open, setOpen] = useState(false)
  const links = [['Home', '/'], ['About', '/about'], ['Products', '/products'], ['Packaging', '/packaging'], ['Contact Us', '/contact']]
  return <header className="site-header">
    <Link className="brand" to="/" onClick={() => setOpen(false)} aria-label="Tulaja home"><span className="brand-mark"><img src="/tulaga-logo.jpeg" alt="" /></span><span className="brand-word">Tulaja</span></Link>
    <nav className={`main-nav ${open ? 'open' : ''}`} aria-label="Main navigation">{links.map(([label, url]) => <NavLink key={label} to={url} onClick={() => setOpen(false)} end={url === '/'}>{label}</NavLink>)}</nav>
    <Link className="quote-btn" to="/contact">Request Quote <ArrowUpRight className="arrow-up" size={13} /></Link>
    <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'}>{open ? <X size={20} /> : <Menu size={20} />}</button>
  </header>
}

function Footer() {
  return <footer className="footer"><div className="footer-grid"><div className="footer-about"><Link to="/" className="brand"><span className="brand-mark"><img src="/tulaga-logo.jpeg" alt="" /></span><span className="brand-word">Tulaja</span></Link><p>Manufacturer cum merchant exporter of authentic Indian spices, herbs, grains, pulses, and private-label groceries serving 32+ countries worldwide.</p></div><div><b>QUICK LINKS</b><Link to="/">Home</Link><Link to="/about">About Us</Link><Link to="/products">Products</Link><Link to="/packaging">Packaging</Link><Link to="/contact">Contact Us</Link></div><div><b>PRODUCT VERTICALS</b><Link to="/products">Whole &amp; Ground Spices</Link><Link to="/products">Cereals, Pulses &amp; Lentils</Link><Link to="/products">Dry Fruits, Nuts &amp; Herbs</Link><Link to="/products">Cold-Pressed Oils &amp; Flours</Link><Link to="/packaging">Private Label &amp; Bulk Packs</Link></div><div className="footer-office"><b>EXPORT OFFICE</b><span>412 Spice Trade Center, Vashi,<br />Navi Mumbai – 400703,<br />Maharashtra, India</span><span>Mon – Sat: 9:00 AM – 6:00 PM IST</span><a href="tel:+912248903210">+91 22 4890 3210</a><a href="mailto:exports@tulaja.com">exports@tulaja.com</a></div></div><div className="footer-bottom"><span>Copyright © 2026 Tulaja Exports. All Rights Reserved.</span><div><a href="#terms">Terms &amp; Conditions</a><a href="#privacy">Privacy Policy</a></div></div></footer>
}

function Eyebrow({ children, light = false }: { children: string; light?: boolean }) { return <span className={`eyebrow ${light ? 'light' : ''}`}><i />{children}</span> }
function RevealSection({ children, className, style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  const reducedMotion = useReducedMotion()
  return <motion.section className={className} style={style} initial={reducedMotion ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .12 }} transition={{ duration: reducedMotion ? 0 : .62, ease: [0.22, 1, .36, 1] }}>{children}</motion.section>
}
function ProgressLine({ centered = false }: { centered?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 95%', 'start 55%'] })
  const scaleX = useSpring(useTransform(scrollYProgress, [0, 1], reducedMotion ? [1, 1] : [0, 1]), { stiffness: 150, damping: 28, restDelta: .001 })
  return <div ref={ref} className={`section-rule-anchor ${centered ? 'centered-progress' : ''}`} aria-hidden="true"><motion.div className="section-rule" style={{ scaleX }} /></div>
}
function ProgressSpine() {
  const ref = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 88%', 'end 38%'] })
  const scaleY = useSpring(useTransform(scrollYProgress, [0, .82], reducedMotion ? [1, 1] : [0, 1]), { stiffness: 150, damping: 28, restDelta: .001 })
  return <motion.div ref={ref} className="product-spine" style={{ scaleY, transformOrigin: 'top center' }} aria-hidden="true" />
}
function PageIntro({ eyebrow, title, subtitle, image }: { eyebrow: string; title: string; subtitle?: string; image?: string }) {
  return <section className={`inner-hero${image ? ' image-hero' : ''}`} style={image ? { backgroundImage: `url("${image}")` } : undefined}><div className="inner-hero-copy"><Eyebrow light>{eyebrow}</Eyebrow><TypedTitle title={title} />{subtitle && <p>{subtitle}</p>}</div></section>
}
function TypedTitle({ title }: { title: string }) {
  const reducedMotion = useReducedMotion()
  const [visible, setVisible] = useState(reducedMotion ? title.length : 0)
  useEffect(() => {
    if (reducedMotion) { setVisible(title.length); return }
    setVisible(0)
    let count = 0
    const timer = window.setInterval(() => {
      count += 1
      setVisible(count)
      if (count >= title.length) window.clearInterval(timer)
    }, 16)
    return () => window.clearInterval(timer)
  }, [reducedMotion, title])
  let cursor = 0
  const words = title.split(' ')
  return <h1 className="typed-page-heading" aria-label={title}><span aria-hidden="true">{words.map((word, wordIndex) => <span className="typed-title-word" key={`${word}-${wordIndex}`}>{word.split('').map((char, index) => { const current = cursor++; return <span key={index}>{current < visible ? char : ''}</span> })}{wordIndex < words.length - 1 && <span className="typed-title-space">{cursor++ < visible ? '\u00a0' : ''}</span>}</span>)}</span></h1>
}
function CategoryCard({ item, featured = false, index = 0 }: { item: typeof categories[number]; featured?: boolean; index?: number }) {
  const reducedMotion = useReducedMotion()
  const slideFrom = reducedMotion ? 0 : featured || index % 2 === 0 ? -54 : 54
  return <motion.article className={`category-card ${featured ? 'featured-category' : ''}`} initial={reducedMotion ? false : { opacity: 0, x: slideFrom }} whileInView={{ opacity: 1, x: 0 }} viewport={once} transition={{ duration: reducedMotion ? 0 : 1.05, delay: reducedMotion ? 0 : Math.min(index, 5) * .08, ease: [0.16, 1, .3, 1] }}>
    <img src={item.image.startsWith('/') ? item.image : photo(item.image, 900)} alt={`${item.name} from India`} loading="lazy" /><div className="category-overlay" /><span className="category-name">{item.name}</span><span className="category-see-all">See all products <ArrowRight size={14} /></span>{!featured && <div className="category-info"><span>{item.tag}</span><p>{item.detail}</p><ArrowUpRight size={18} /></div>}
  </motion.article>
}

function CountMetric({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const visible = useInView(ref, { once: true, amount: .55 })
  const reducedMotion = useReducedMotion()
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!visible) return
    if (reducedMotion) { setCount(value); return }
    const duration = 1450
    let frame = 0
    let start: number | undefined
    const update = (time: number) => {
      start ??= time
      const progress = Math.min(1, (time - start) / duration)
      setCount(Math.round(value * (1 - Math.pow(1 - progress, 3))))
      if (progress < 1) frame = requestAnimationFrame(update)
    }
    frame = requestAnimationFrame(update)
    return () => cancelAnimationFrame(frame)
  }, [reducedMotion, value, visible])
  return <motion.div ref={ref} className="metric" variants={reveal} initial="hidden" whileInView="visible" viewport={once}><strong aria-label={`${value}${suffix}`}>{count}{suffix}</strong><span>{label}</span></motion.div>
}

function SmoothScroll() {
  const reducedMotion = useReducedMotion()
  useEffect(() => {
    if (reducedMotion) return
    const lenis = new Lenis({ duration: 1.15, easing: (time) => Math.min(1, 1.001 - Math.pow(2, -10 * time)), smoothWheel: true, wheelMultiplier: .9 })
    let frame = 0
    const raf = (time: number) => { lenis.raf(time); frame = requestAnimationFrame(raf) }
    frame = requestAnimationFrame(raf)
    return () => { cancelAnimationFrame(frame); lenis.destroy() }
  }, [reducedMotion])
  return null
}

function TypedHeroHeading() {
  const reducedMotion = useReducedMotion()
  const lines = [
    [{ text: 'Bringing', tone: 'yellow' }, { text: ' Authentic', tone: 'orange' }, { text: ' Indian', tone: 'yellow' }],
    [{ text: 'Spices & Agricultural', tone: 'orange' }],
    [{ text: 'Harvests', tone: 'yellow' }, { text: ' to the World', tone: 'orange' }],
  ]
  const total = lines.flat().reduce((sum, segment) => sum + segment.text.length, 0)
  const [visible, setVisible] = useState(reducedMotion ? total : 0)
  useEffect(() => {
    if (reducedMotion) { setVisible(total); return }
    setVisible(0)
    const ticker = window.setInterval(() => setVisible((count) => {
      if (count >= total) { window.clearInterval(ticker); return total }
      return count + 1
    }), 27)
    return () => window.clearInterval(ticker)
  }, [reducedMotion, total])
  let cursor = 0
  const accessibleText = lines.map((line) => line.map((segment) => segment.text).join('')).join('\n')
  return <h1 className="typed-hero-heading" aria-label={accessibleText}><span aria-hidden="true">{lines.map((line, lineIndex) => <span className="typed-hero-line" key={lineIndex}>{line.map((segment, segmentIndex) => <span className={`heading-${segment.tone}`} key={segmentIndex}>{segment.text.split('').map((character, characterIndex) => { const current = cursor++; return <span className="typed-hero-char" key={characterIndex}>{current < visible ? character : ''}</span> })}</span>)}</span>)}</span></h1>
}

function SiteLoader() {
  const [loading, setLoading] = useState(true)
  useEffect(() => { const timeout = window.setTimeout(() => setLoading(false), 820); return () => window.clearTimeout(timeout) }, [])
  return <AnimatePresence>{loading && <motion.div className="site-loader" key="site-loader" initial={{ opacity: 1 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: .32 } }} aria-label="Loading Tulaja"><motion.span className="loader-mark" initial={{ rotate: -45, scale: .8 }} animate={{ rotate: 0, scale: 1 }} transition={{ duration: .55, ease: [0.22, 1, .36, 1] }}>T</motion.span><span className="loader-word">TULAJA</span><i /></motion.div>}</AnimatePresence>
}

function CursorFollower() {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    let x = window.innerWidth / 2, y = window.innerHeight / 2
    let targetX = x, targetY = y, frame = 0
    const move = (event: PointerEvent) => {
      targetX = event.clientX
      targetY = event.clientY
      const target = event.target instanceof Element ? event.target : null
      ref.current?.classList.toggle('cursor-hover', Boolean(target?.closest('a,button,[role="button"]')))
    }
    const render = () => {
      x += (targetX - x) * .22
      y += (targetY - y) * .22
      if (ref.current) ref.current.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-50%)`
      frame = requestAnimationFrame(render)
    }
    frame = requestAnimationFrame(render)
    window.addEventListener('pointermove', move, { passive: true })
    return () => { window.removeEventListener('pointermove', move); cancelAnimationFrame(frame) }
  }, [])
  return <span ref={ref} className="cursor-follower" aria-hidden="true" />
}

function PixelRevealBanner() {
  const ref = useRef<HTMLElement>(null)
  const revealed = useInView(ref, { once: true, amount: .28 })
  const tiles = Array.from({ length: 112 }, (_, index) => index)
  return <section ref={ref} className={`shipping-banner pixel-banner ${revealed ? 'pixel-banner-visible' : ''}`} style={{ backgroundImage: 'linear-gradient(0deg,rgba(29,22,17,.52),rgba(29,22,17,.28)),url("/tulaga-assets/TULAGA/container.jpg")' }}>
    <div className="pixel-cover" aria-hidden="true">{tiles.map((index) => <i key={index} style={{ '--tile-order': index } as CSSProperties} />)}</div>
    <Link className="shipping-about" to="/about">↗ Learn About Us</Link>{revealed ? <Suspense fallback={<span className="brand-wordmark-fallback">TULAJA</span>}><MaskedHeading text="TULAJA" tag="h2" mediaType="image" src="/tulaga-assets/TULAGA/PRODUCTS/SPICES.jpg" fillScale={1.15} parallax={0} drift={0} brightness={1.12} saturation={1.35} tint="rgba(245,119,56,.18)" reveal="scale" trigger="view" outline outlineColor="rgba(255,190,104,.92)" outlineWidth={1.5} textScale={.15} className="brand-masked-heading" /></Suspense> : <span className="brand-wordmark-fallback">TULAJA</span>}<div className="banner-arrow" />
  </section>
}

function Home() {
  const prefersReducedMotion = useReducedMotion()
  const [activeVideo, setActiveVideo] = useState(0)
  return <><div className="home-wrap" id="top"><Header />
    <section className="home-hero" style={{ backgroundImage: `url("${heroPhoto}")` }}>
      <video key={heroVideos[activeVideo]} className="hero-video" src={heroVideos[activeVideo]} autoPlay muted playsInline preload="auto" onLoadedMetadata={(event) => { event.currentTarget.playbackRate = .78 }} onEnded={() => setActiveVideo((current) => (current + 1) % heroVideos.length)} aria-hidden="true" />
      <div className="hero-video-shade" aria-hidden="true" />
      <motion.div className="hero-copy" initial="hidden" animate="visible" variants={reveal} transition={prefersReducedMotion ? { duration: 0 } : undefined}>
        <span className="hero-kicker">INDIA TO THE WORLD · EST. WITH PURPOSE</span>
        <TypedHeroHeading />
        <p>Tulaja partners with global importers, retail chains, and private-label brands to deliver farm-traceable spices, herbs, grains, and groceries—on schedule from Indian ports to 32+ countries.</p>
        <div className="hero-buttons"><Link to="/contact" className="pill-btn orange"><ArrowRight className="arrow-right" size={14} /> Get Export Quote</Link><Link to="/products" className="pill-btn pale">Explore Product Category <ArrowRight className="arrow-right" size={14} /></Link></div>
      </motion.div>
    </section>
    <section className="metrics">{[[32, '+', 'Countries Served Worldwide'], [180, '+', 'Export-Grade Product SKUs'], [105, '+', 'Global Retail & Trade Partners'], [100, '%', 'Port-to-Port Documentation']].map(([value, suffix, label]) => <CountMetric key={label} value={Number(value)} suffix={String(suffix)} label={String(label)} />)}</section>
    <RevealSection className="home-about page-section"><div className="about-copy"><Eyebrow>YOUR ONE-STOP WHOLESALE EXPORT PARTNER</Eyebrow><h2>Everyday Supermarket Essentials, Consolidated for Global Retail</h2><p>Tulaja was built to simplify international wholesale procurement for supermarkets, department stores and ethnic grocers. From packaged snacks, beverages, and pantry staples to home cleaning, personal care and kitchenware. We consolidate high-velocity Indian brands and private-label goods under one roof.</p><Link className="outline-btn" to="/about">Know More About Tulaja <ArrowUpRight className="arrow-up" size={13} /></Link></div><img className="about-photo" src="/figma/about-team.jpg" alt="Tulaja export team preparing a shipment" loading="lazy" /></RevealSection>
    <ProgressLine />
    <RevealSection className="home-products page-section"><div className="product-lead"><div><Eyebrow>WHOLESALE PRODUCTS</Eyebrow><h2>Trusted Merchant Exporter from India, Specializing in Groceries and Festival Supplies.</h2><Link className="pill-btn muted-red" to="/products">View All Categories <ArrowRight className="arrow-right" size={13} /></Link></div><Link to={`/products/${categories[0].slug}`}><CategoryCard item={categories[0]} featured /></Link></div><div className="category-grid">{categories.slice(1).map((item, index) => <Link to={`/products/${item.slug}`} key={item.name}><CategoryCard item={item} index={index} /></Link>)}</div></RevealSection>
    <ProgressLine />
    <PixelRevealBanner />
    <RevealSection className="why-section page-section"><div className="basket-card"><h3>Consolidated Retail<br />Basket</h3>{[['Factory-Direct Wholesale Rates', 'Our pan-India procurement network sources directly from leading FMCG manufacturers so your stores receive everyday essentials at sharp wholesale margins.'], ['Destination-Ready Labeling', 'Every carton and retail pack is verified against your importing country’s ingredient, barcode, and shelf-life regulations.'], ['Zero Minimum Order Barriers', 'Flexible mixed-case ordering across 97.7% of our everyday supermarket catalogue.'], ['Deep Everyday Assortment', 'Over 2,500 fast-moving food, home care, and household SKUs ready to combine in a single shipment.'], ['End-to-End Export Paperwork', 'Full customs clearance packs, certificates of origin, and compliance records tailored to your destination port.']].map(([title, copy]) => <div className="basket-line" key={title}><b>{title}</b><p>{copy}</p></div>)}</div><div className="why-copy"><Eyebrow>WHY PARTNER WITH TULAJA</Eyebrow><h2>Your Reliable Wholesale FMCG Partner in India. <em>Why Tulaja?</em></h2><p>We operate with complete pricing transparency, strict export accountability, and a deep understanding of global supermarket shelves. Our procurement team builds custom-curated mixed containers aligned with your regional demand and retail turnover.</p><h3>Partnering with our export desk gives your business practical advantages:</h3><div className="benefits">{['Flexible Mixed-Case Ordering', 'Sharp Wholesale Margin Pricing', 'Country-Specific Labeling & Compliance', 'Custom Store-Brand & Export Packaging', '2,500+ Everyday SKUs Across Aisles', 'Complete Post-Shipment Documentation'].map((b) => <span key={b}><Check size={12} />{b}</span>)}</div><p className="why-last">At Tulaja, you never have to lock capital into single-product factory minimums. Our Navi Mumbai consolidation hub—minutes from JNPT port—delivers rapid container turnaround, while multi-state sourcing and real-time inventory tracking keep every shipment on schedule.</p></div></RevealSection>
    <RevealSection className="trust-section page-section"><Eyebrow>ACCREDITATION &amp; TRUST</Eyebrow><h2>Certified Quality &amp; Global Buyer Confidence</h2><div className="cert-pills">{certifications.map((c) => <span key={c}><ShieldCheck size={12} />{c}</span>)}</div><div className="testimonial-grid">{testimonials.map(([name, role, quote]) => <article key={name}><p>{quote}</p><div><b>{name}</b><small>{role}</small></div></article>)}</div></RevealSection>
    <RevealSection className="private-cta"><div><h2>Ready to Launch Your Private Label or Bulk Import?</h2><p>Share your target SKUs, packaging weights, and destination port. Our export desk prepares a tailored FOB/CIF quotation within 24 hours.</p></div><Link to="/contact" className="pill-btn orange">Enquire With Our Export Desk <ArrowRight className="arrow-right" size={13} /></Link></RevealSection>
  </div><Footer /></>
}

function About() {
  const logos = [{ name: 'APEDA', file: 'apeda-logo.jpg' }, { name: 'Spices Board India', file: 'spices-board-logo.png' }, { name: 'Tea Board India', file: 'tea-board-logo.jpg' }, { name: 'Coffee Board India', file: 'coffee-board-logo.jpg' }, { name: 'FDA', file: 'fda-logo-1.jpg' }, { name: 'FSSAI', file: 'fssai-logo.jpg' }]
  const loopLogos = [...logos, ...logos]
  return <><Header /><section className="about-hero" style={{ backgroundImage: 'linear-gradient(90deg,rgba(30,20,14,.76),rgba(30,20,14,.28)),url("/tulaga-assets/TULAGA/About%20us%20Hero.jpg")' }}><div><Eyebrow light>ABOUT TULAJA</Eyebrow><TypedTitle title="Over a Decade in International Trade of Indian Spices, Herbs & Agricultural Commodities" /></div></section><RevealSection className="split-story page-section"><img src="/tulaga-assets/TULAGA/trade%20philosophy.jpg" alt="Tulaja team working in a food processing facility" /><div><Eyebrow>INDIAN PRODUCTS FOR THE GLOBAL MARKETPLACE</Eyebrow><h2>Built on relationships. Ready for global retail.</h2><p>From grower networks and processors to international retailers, Tulaja works across the supply chain to make Indian products easier to source, pack and move.</p><p>We focus on quality, transparent communication and dependable coordination—so buyers can keep their shelves and supply plans moving with confidence.</p><Link className="outline-btn" to="/contact">Talk to our export desk <ArrowUpRight className="arrow-up" size={13} /></Link></div></RevealSection><RevealSection className="about-cert page-section"><Eyebrow>REGISTERED WITH INDIA’S PREMIER EXPORT &amp; FOOD SAFETY BODIES</Eyebrow><div className="about-cert-viewport"><div className="about-cert-row">{loopLogos.map((logo, index) => <div key={`${logo.name}-${index}`} aria-hidden={index >= logos.length ? true : undefined}><img src={`/partners/${logo.file}`} alt={index >= logos.length ? '' : logo.name} /><small>{logo.name}</small></div>)}</div></div></RevealSection><RevealSection className="partner-block"><Eyebrow light>OUR PARTNERS</Eyebrow><h2>Good trade is built<br />with good company.</h2><div className="partner-grid">{partnerLogos.map((partner) => <div className={partner.file ? "partner-tile has-logo" : `partner-tile wordmark ${partner.tone ?? ""}`} key={partner.name}>{partner.file ? <img src={`/partners/brands/${partner.file}`} alt={`${partner.name} logo`} loading="lazy" /> : <strong aria-label={`${partner.name} logo`}>{partner.wordmark}</strong>}<small>{partner.name}</small></div>)}</div></RevealSection><ProgressLine /><Footer /></>
}

function Products() {
  return <><Header /><PageIntro eyebrow="OUR PRODUCT RANGE" title="Agricultural Commodities & Processed Foods From India" subtitle="Explore our export range by category and open the complete product list." /><section className="products-page products-overview page-section"><ProgressSpine />{productCatalog.map((item, index) => <motion.article className="product-detail catalog-preview-card" key={item.slug} initial="hidden" whileInView="visible" viewport={once} variants={reveal}><img src={item.image} alt={item.name} loading="lazy" /><div><span className="product-chip">{String(index + 1).padStart(2,'0')} / {item.products.length} PRODUCTS</span><h2>{item.name}</h2><p>{item.description}</p><Link to={`/products/${item.slug}`} className="product-link">See all products <ArrowRight className="arrow-right" size={14} /></Link></div></motion.article>)}</section><Footer /></>
}

function ProductCategory() {
  const { category: slug = '' } = useParams()
  const selected = productCatalog.find((item) => item.slug === slug) ?? productCatalog[0]
  const [query, setQuery] = useState('')
  useEffect(() => setQuery(''), [slug])
  const filteredProducts = selected.products.filter((product) => product.toLowerCase().includes(query.trim().toLowerCase()))
  return <><Header /><PageIntro eyebrow="PRODUCT CATALOGUE" title={selected.name} subtitle={selected.description} image={selected.image} /><main className="catalog-layout page-section"><aside className="catalog-menu" aria-label="Product categories"><span className="catalog-menu-label">BROWSE CATEGORIES</span>{productCatalog.map((item) => <NavLink key={item.slug} to={`/products/${item.slug}`} className={({ isActive }) => `catalog-menu-link ${isActive ? 'active' : ''}`}><span>{item.name}</span><small>{item.products.length}</small></NavLink>)}<Link className="catalog-quote-link" to="/contact">Request a tailored quote <ArrowUpRight size={15} /></Link></aside><section className="catalog-results"><div className="catalog-results-head"><div><Eyebrow>AVAILABLE FOR EXPORT</Eyebrow><h2>{selected.name}</h2><p>{filteredProducts.length} products in this category</p></div><label className="catalog-search"><span>Find a product</span><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search this category" /></label></div><div className="catalog-product-list">{filteredProducts.map((product, index) => <article className="catalog-product" key={product}><span className="catalog-product-index">{String(index + 1).padStart(2, '0')}</span><h3>{product}</h3><Link to={`/contact?product=${encodeURIComponent(product)}`} aria-label={`Request a quote for ${product}`}><ArrowUpRight size={17} /></Link></article>)}</div>{filteredProducts.length === 0 && <p className="catalog-empty">No products match that search. Try another name or browse the full list.</p>}</section></main><Footer /></>
}
function Packaging() {
  const packaging = [
    { name: 'Bulk Commodity Packaging', desc: 'Export-grade, moisture-resistant packaging for bulk commodities, designed to protect product quality through transit and storage.', image: '/tulaga-assets/TULAGA/commodity packaging.jpg', points: ['Food-grade inner liners', 'FIBC and woven sack options', 'Clear lot identification'] },
    { name: 'Retail & Private Label Packaging', desc: 'Retail-ready presentation and market-specific labelling for private-label and branded programmes.', image: '/tulaga-assets/TULAGA/private labelling.jpg', points: ['Flexible pack formats', 'Custom branding support', 'Destination compliance'] },
  ]
  return <><Header /><PageIntro eyebrow="PACKAGING & EXPORT PREPARATION" title="Moisture-Barrier Bulk & Private-Label Packaging Engineered for Sea Freight" subtitle="Product protection, clear identification and destination-ready presentation at every stage." /><RevealSection className="packaging-cards page-section">{packaging.map((item) => <motion.article key={item.name} variants={reveal} initial="hidden" whileInView="visible" viewport={once}><img src={item.image.startsWith('/') ? item.image : photo(item.image, 1000)} alt={item.name} /><div><span className="product-chip">PACKAGING SOLUTIONS</span><h2>{item.name}</h2><p>{item.desc}</p><ul>{item.points.map((point) => <li key={point}><Check size={12} />{point}</li>)}</ul></div></motion.article>)}</RevealSection><RevealSection className="logistics-section"><div className="page-section"><Eyebrow>LOGISTICS &amp; PREPARATION</Eyebrow><h2>Containerization, Palletization &amp; Export Labeling</h2><div className="logistics-grid">{[['Container Stuffing', 'Load planning and container stuffing coordinated to protect your cargo and use space efficiently.'], ['Palletizing & Labelling', 'Export-ready palletization, shipment marks and documentation prepared to destination requirements.'], ['Shipment Assurance', 'Pre-shipment checks and clear milestones from warehouse dispatch to port handover.']].map(([h, p]) => <article key={h}><h3>{h}</h3><p>{p}</p></article>)}</div></div></RevealSection><Footer /></>
}

function Contact() {
  const [searchParams] = useSearchParams()
  const productInterest = searchParams.get('product') ?? ''
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    setSending(true)
    setSubmitError('')
    try {
      const response = await fetch('https://formsubmit.co/ajax/Tulajatradingcompany@gmail.com', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      })
      const result = await response.json()
      if (!response.ok || result.success === 'false' || result.success === false) {
        throw new Error(result.message || 'The enquiry could not be sent.')
      }
      form.reset()
      setSent(true)
    } catch {
      setSubmitError('We couldn’t send your enquiry. Please try again or email Tulajatradingcompany@gmail.com directly.')
    } finally {
      setSending(false)
    }
  }
  return <><Header /><PageIntro eyebrow="GET IN TOUCH" title="Connect With Our Export & Private Label Desk" subtitle="Tell us about your product mix, destination market and shipping needs." /><RevealSection className="contact-content page-section"><div className="contact-side"><article className="contact-info"><Eyebrow>EXPORT HEADQUARTERS</Eyebrow><h2>One team for your sourcing and shipment needs.</h2><p>Talk with our export desk about product availability, specifications, packaging and destination requirements.</p><div className="contact-facts"><span><Globe2 size={15} /> India · Worldwide export support</span><span><PackageCheck size={15} /> Wholesale, bulk and private label</span><span><Ship size={15} /> FOB / CIF shipment coordination</span></div></article><article className="contact-note"><h3>Explore our export categories</h3><p>Find the right product mix for your retail or foodservice programme.</p><Link to="/products" className="pill-btn pale">Browse product categories <ArrowRight className="arrow-right" size={13} /></Link></article></div><form className="quote-form" onSubmit={submit}><Eyebrow>GET A QUOTE</Eyebrow><h2>Tell us what you need.</h2><p>Our export desk will review your enquiry and follow up.</p><input type="hidden" name="_subject" value="New Tulaja website enquiry" /><input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: 'none' }} /><div className="form-grid"><label>Full name<input required name="name" placeholder="Your name" /></label><label>Company name<input required name="company" placeholder="Your company" /></label><label>Email address<input required type="email" name="email" placeholder="you@company.com" /></label><label>Destination market<input name="market" placeholder="Country or region" /></label><label className="form-wide">Product interest<input name="product" defaultValue={productInterest} placeholder="Spices, pulses, private label…" /></label><label className="form-wide">Your message<textarea required name="message" rows={4} placeholder="Share quantities, packaging or shipment details" /></label></div><button className="pill-btn green" type="submit" disabled={sending}>{sending ? 'Sending…' : sent ? 'Send another enquiry' : 'Send Your Enquiry'} {sending ? null : sent ? <Check size={14} /> : <ArrowRight className="arrow-right" size={14} />}</button>{sent && <span className="form-success" role="status">Your enquiry has been sent. We’ll be in touch.</span>}{submitError && <span className="form-error" role="alert">{submitError}</span>}</form></RevealSection><RevealSection className="map-section page-section"><div><Eyebrow>INDIA · GLOBAL MARKETS</Eyebrow><h2>Visit Our Export Office &amp; Port Warehouse</h2></div><div className="map-surface"><iframe title="Google Maps: Tulaja Export Office, Vashi, Navi Mumbai" src="https://maps.google.com/maps?q=412%20Spice%20Trade%20Center%2C%20Vashi%2C%20Navi%20Mumbai%2C%20Maharashtra%20400703%2C%20India&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /><div className="map-address"><span>EXPORT OFFICE</span><strong>412 Spice Trade Center, Vashi, Navi Mumbai – 400703</strong><a href="https://www.google.com/maps/search/?api=1&query=412%20Spice%20Trade%20Center%2C%20Vashi%2C%20Navi%20Mumbai%2C%20Maharashtra%20400703%2C%20India" target="_blank" rel="noreferrer">Open in Google Maps <ArrowUpRight className="arrow-up" size={13} /></a></div></div></RevealSection><Footer /></>
}

function AppRoutes() {
  const location = useLocation()
  return <><ScrollReset /><SmoothScroll /><SiteLoader /><CursorFollower /><AnimatePresence mode="wait"><motion.div key={location.pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .2 }}><Routes location={location}><Route path="/" element={<Home />} /><Route path="/about" element={<About />} /><Route path="/products" element={<Products />} /><Route path="/products/:category" element={<ProductCategory />} /><Route path="/packaging" element={<Packaging />} /><Route path="/contact" element={<Contact />} /></Routes></motion.div></AnimatePresence></>
}

export default function App() { return <BrowserRouter><AppRoutes /></BrowserRouter> }
