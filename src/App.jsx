import React, { useEffect, useState } from 'react';
import {
  ArrowDown, ArrowUp, ArrowUpRight, Check, ChevronRight, Clock3, Compass,
  Hammer, Heart, Mail, Menu, MessageCircle, Play,
  ShieldCheck, Sparkles, TreePine, X
} from 'lucide-react';

const images = {
  hero: 'https://images.unsplash.com/photo-1601058268499-e52658b8bb88?auto=format&fit=crop&w=2200&q=90',
  chair: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=85',
  table: 'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=1400&q=85',
  drawer: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=85',
  shelf: 'https://images.unsplash.com/photo-1594620302200-9a762244a156?auto=format&fit=crop&w=1100&q=85',
  detail: 'https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1100&q=85',
  room: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1500&q=85'
};

const services = [
  { icon: 'furniture', title: 'Custom Furniture', text: 'From dining tables to bookshelves, we design and build pieces that fit your space and style.' },
  { icon: 'home', title: 'Home Interiors', text: 'Cabinetry, wall panels, doors, and more — crafted to elevate every corner.' },
  { icon: 'restore', title: 'Restoration', text: 'We bring new life to cherished pieces with careful restoration and refinishing.' },
  { icon: 'consult', title: 'Consultation', text: 'Have an idea? We’ll help you shape it into something beautiful.' }
];

function InstagramIcon({ size = 24, strokeWidth = 2, ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function ServiceIcon({ type }) {
  if (type === 'furniture') return <Hammer size={25} strokeWidth={1.5}/>;
  if (type === 'home') return <Compass size={25} strokeWidth={1.5}/>;
  if (type === 'restore') return <Sparkles size={25} strokeWidth={1.5}/>;
  return <MessageCircle size={25} strokeWidth={1.5}/>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className={`nav ${scrolled ? 'nav-scrolled' : ''}`}>
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark"><TreePine size={21}/></span>
          <span><strong>Hand &amp; Grain</strong><small>WOODWORKING STUDIO</small></span>
        </a>
        <button className="menu-toggle" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X/> : <Menu/>}
        </button>
        <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {['About', 'Services', 'Gallery', 'Materials', 'Process', 'Contact'].map(item => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>
          ))}
          <button className="nav-cta" onClick={() => { closeMenu(); setQuoteOpen(true); }}>Get a quote <ArrowUpRight size={15}/></button>
        </nav>
      </header>

      <main>
        <section id="home" className="hero" style={{backgroundImage: `linear-gradient(90deg, rgba(12,12,9,.92) 0%, rgba(12,12,9,.67) 44%, rgba(12,12,9,.08) 100%), url(${images.hero})`}}>
          <div className="hero-content reveal">
            <p className="eyebrow">CRAFTED BY HAND. MADE TO LAST.</p>
            <h1>Woodwork<br/>with <em>Purpose.</em></h1>
            <p className="hero-copy">We create custom wood pieces that blend timeless craftsmanship with modern living. Every grain has a story. Let’s build yours.</p>
            <div className="hero-actions">
              <a className="button button-gold" href="#gallery">Explore our work <ArrowUpRight size={16}/></a>
              <button className="story-button" onClick={() => document.getElementById('story')?.scrollIntoView({behavior:'smooth'})}><span><Play size={13} fill="currentColor"/></span> Watch our story</button>
            </div>
          </div>
          <a className="scroll-cue" href="#about" aria-label="Scroll to about"><ArrowDown size={18}/></a>
          <div className="hero-grain"/>
        </section>

        <section id="about" className="about section-pad">
          <div className="about-photo frame reveal-left">
            <img src={images.chair} alt="Handcrafted wooden chair in a bright room"/>
            <div className="seal"><span>IMPERFECT</span><TreePine size={22}/><span>WITH CARE</span></div>
          </div>
          <div className="about-copy reveal-right">
            <p className="eyebrow">ABOUT US</p>
            <h2>Good wood.<br/><em>Good people.</em></h2>
            <div className="gold-line"/>
            <p>Hand &amp; Grain is a small woodworking studio passionate about creating beautiful, functional pieces that stand the test of time.</p>
            <p>We believe in honest materials, thoughtful design, and the kind of craftsmanship you can feel.</p>
            <div className="values">
              <Value icon={<TreePine/>} title="Sustainable" sub="Materials"/>
              <Value icon={<Sparkles/>} title="Handcrafted" sub="With Care"/>
              <Value icon={<ShieldCheck/>} title="Built to Last" sub="Generations"/>
            </div>
          </div>
        </section>

        <section id="services" className="services section-pad">
          <div className="section-heading reveal-left">
            <p className="eyebrow">WHAT WE DO</p>
            <h2>Custom Woodwork<br/><em>Tailored for You</em></h2>
            <div className="gold-line"/>
            <div className="service-list">
              {services.map((service, i) => (
                <article className="service-item" key={service.title}>
                  <div className="service-icon"><ServiceIcon type={service.icon}/></div>
                  <div><h3>{service.title}</h3><p>{service.text}</p></div>
                </article>
              ))}
            </div>
            <a className="button button-dark" href="#contact">View our services <ArrowUpRight size={16}/></a>
          </div>
          <div className="service-gallery reveal-right">
            <img className="wide" src={images.table} alt="Live-edge dining table"/>
            <img src={images.drawer} alt="Detailed walnut drawer"/>
            <img src={images.detail} alt="Woodworking hand detail"/>
            <img src={images.shelf} alt="Handmade wooden shelf"/>
          </div>
        </section>

        <section id="gallery" className="gallery">
          <div className="gallery-intro reveal">
            <p className="eyebrow">SELECTED WORK</p>
            <h2>Made for living.<br/><em>Made to be kept.</em></h2>
            <p>A few pieces from the studio. Each one designed around the character of the wood — never against it.</p>
          </div>
          <div className="gallery-grid">
            <figure className="gallery-card tall"><img src={images.room} alt="Warm wood interior"/><figcaption><span>01 / 06</span><strong>Oak &amp; Linen</strong><small>Custom Interior</small></figcaption></figure>
            <figure className="gallery-card"><img src={images.table} alt="Handmade dining table"/><figcaption><span>02 / 06</span><strong>Sunday Table</strong><small>American Walnut</small></figcaption></figure>
            <figure className="gallery-card"><img src={images.shelf} alt="Wooden shelving"/><figcaption><span>03 / 06</span><strong>Quiet Shelves</strong><small>White Oak</small></figcaption></figure>
            <figure className="gallery-card wide-card"><img src={images.chair} alt="Handmade chair"/><figcaption><span>04 / 06</span><strong>The Reading Chair</strong><small>Walnut &amp; Cane</small></figcaption></figure>
          </div>
        </section>

        <section id="materials" className="materials">
          <div className="material-copy reveal-left">
            <p className="eyebrow">THE MATERIALS</p>
            <h2>Let the grain<br/><em>do the talking.</em></h2>
            <p>We source timber for character first: expressive grain, natural movement, and marks that make every board feel like it has a past.</p>
            <div className="material-tags"><span>White Oak</span><span>Walnut</span><span>Teak</span><span>Ash</span><span>Reclaimed Pine</span></div>
          </div>
          <div className="wood-swatch reveal-right">
            <div className="swatch swatch-oak"><span>01</span><b>WHITE OAK</b></div>
            <div className="swatch swatch-walnut"><span>02</span><b>WALNUT</b></div>
            <div className="swatch swatch-teak"><span>03</span><b>TEAK</b></div>
          </div>
        </section>

        <section className="stats">
          <Stat number="150+" label="Projects Completed" icon={<TreePine/>}/>
          <Stat number="10+" label="Years of Experience" icon={<Clock3/>}/>
          <Stat number="98%" label="Happy Clients" icon={<Heart/>}/>
          <Stat number="100%" label="Handmade" icon={<Sparkles/>}/>
        </section>

        <section id="process" className="process section-pad">
          <div className="center-heading reveal"><p className="eyebrow">OUR PROCESS</p><h2>From Concept <em>to Creation</em></h2><div className="gold-line centered"/></div>
          <div className="process-grid">
            {[
              ['01','Consultation','We listen to your ideas and understand your needs.', MessageCircle],
              ['02','Design','We create a design that brings your vision to life.', Sparkles],
              ['03','Crafting','Our craftspeople get to work using the best materials.', Hammer],
              ['04','Finishing','Every detail is perfected and quality checked.', Check],
              ['05','Delivery','Your piece is delivered and ready to be enjoyed.', ArrowUpRight]
            ].map(([num,title,text,Icon], i) => <article className="process-step" key={num}><div className="step-icon"><Icon size={25}/></div><span>{num}</span><h3>{title}</h3><p>{text}</p>{i < 4 && <ChevronRight className="step-arrow" size={20}/>}</article>)}
          </div>
        </section>

        <section id="story" className="story section-pad">
          <div className="story-image"><img src={images.detail} alt="Woodworker shaping timber"/><button className="story-play"><Play fill="currentColor" size={18}/></button></div>
          <div className="story-copy"><p className="eyebrow">THE STORY</p><h2>A slower way<br/><em>to make things.</em></h2><div className="gold-line"/><p>In a world built around fast and disposable, we choose the opposite. Slow hands. Good tools. Honest materials. Pieces worth repairing, passing down, and living with.</p><a href="#contact" className="text-link">Meet the makers <ArrowUpRight size={16}/></a></div>
        </section>

        <section id="contact" className="contact">
          <div className="contact-copy reveal-left"><p className="eyebrow">START A PROJECT</p><h2>Let’s Build Something<br/><em>Meaningful Together.</em></h2><div className="gold-line"/><p>Whether it’s a single piece or a full interior, we’d love to be part of your journey.</p><div className="contact-actions"><button className="button button-gold" onClick={() => setQuoteOpen(true)}>Get in touch <ArrowUpRight size={16}/></button><a href="tel:+15551234567">or call us at <strong>(555) 123-4567</strong></a></div><div className="socials"><a href="#contact" aria-label="Instagram"><InstagramIcon size={17}/></a><a href="#contact" aria-label="Email"><Mail size={17}/></a><a href="#contact" aria-label="Message"><MessageCircle size={17}/></a></div></div>
          <div className="contact-image"><img src={images.room} alt="Sunlit wood interior"/></div>
        </section>
      </main>

      <footer className="footer"><span>© 2026 Hand &amp; Grain Woodworking Studio</span><span>Made with patience &amp; good wood.</span><a href="#home"><ArrowUp size={17}/></a></footer>

      {quoteOpen && <div className="modal-backdrop" onClick={() => setQuoteOpen(false)}><div className="quote-modal" onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setQuoteOpen(false)}><X size={19}/></button><p className="eyebrow">LET’S MAKE SOMETHING</p><h2>Tell us about<br/><em>your project.</em></h2><form onSubmit={e => {e.preventDefault(); setQuoteOpen(false); alert('Thanks! We’ll be in touch soon.')}}><input required placeholder="Your name"/><input required type="email" placeholder="Email address"/><select defaultValue=""><option value="" disabled>What are you looking for?</option><option>Custom furniture</option><option>Home interior</option><option>Restoration</option><option>Consultation</option></select><textarea required rows="4" placeholder="Tell us a little about the project..."/><button className="button button-dark" type="submit">Send inquiry <ArrowUpRight size={16}/></button></form></div></div>}
    </div>
  );
}

function Value({icon,title,sub}) { return <div className="value"><span>{icon}</span><b>{title}</b><small>{sub}</small></div> }
function Stat({number,label,icon}) { return <div className="stat"><span>{icon}</span><strong>{number}</strong><small>{label}</small></div> }

export default App;
