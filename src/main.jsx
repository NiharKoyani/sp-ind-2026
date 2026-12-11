import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { motion, AnimatePresence, MotionConfig, useReducedMotion } from 'motion/react';
import { products } from './products';
import './style.css';

const email = 'info@sp-ind.in';
const phone = '+91 94282 73259';
const whatsappNumber = phone.replace(/\D/g, '');
const nav = [['Home', '#/'], ['Products', '#/products'], ['About', '#/about'], ['Quality', '#/quality'], ['Contact', '#/contact']];
function image(name) {
  return import.meta.env.BASE_URL + 'images/' + name + '.jpg';
}
function quoteLink(product) {
  return product ? '#/contact/' + product.id : '#/contact';
}
function Brand() {
  return <a className="brand" href="#/" aria-label="S P Industries home"><img className="brand-logo" src={import.meta.env.BASE_URL + 'images/sp-logo.png'} alt="" width="45" height="45" /><span>S P INDUSTRIES<small>PRECISION BRASS COMPONENTS</small></span></a>;
}
function Header({ route }) {
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [route]);
  const active = route.split('/')[1] || '';
  return <header><div className="wrap header-inner">
    <Brand />
    <button className="menu" type="button" aria-controls="main-nav" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
    <nav id="main-nav" aria-label="Main navigation" className={open ? 'open' : ''}>
      {nav.map(([name, href]) => <a key={name} href={href} aria-current={href.slice(2) === active ? 'page' : undefined} onClick={() => setOpen(false)}>{name}</a>)}
      <a className="button nav-cta" href="#/contact" onClick={() => setOpen(false)}>Request a quote</a>
    </nav>
  </div></header>;
}
function Footer() {
  return <footer><div className="wrap footer-grid"><Brand /><div><strong>Explore</strong><a href="#/products">Product catalogue</a><a href="#/about">About S P Industries</a><a href="#/quality">Quality</a></div><div><strong>Get in touch</strong><a href={'mailto:' + email}>{email}</a><a href="tel:+919428273259">{phone}</a><span>Jamnagar, Gujarat, India</span></div></div><div className="wrap copyright">© {new Date().getFullYear()} S P Industries</div></footer>;
}
function ProductImage({ product, loading }) {
  const url = product.image;
  return <div className="product-image"><img src={url} alt={product.name} loading={loading} /></div>;
}
function ProductGallery({ product }) {
  const [selected, setSelected] = useState(0);
  const photos = product.images;
  const reduceMotion = useReducedMotion();
  return <div className="product-gallery">
    <div className="product-image">
      <AnimatePresence mode="wait" initial={false}>
        <motion.img key={photos[selected]} src={photos[selected]} alt={product.name + ' — view ' + (selected + 1)}
          initial={{ opacity: reduceMotion ? 1 : 0 }} animate={{ opacity: 1 }} exit={{ opacity: reduceMotion ? 1 : 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.16 }} />
      </AnimatePresence>
    </div>
    {photos.length > 1 && <div className="gallery-thumbnails" role="group" aria-label="Product photos">
      {photos.map((photo, index) => (
        <button key={photo} type="button" aria-label={'View photo ' + (index + 1)}
          aria-pressed={selected === index} onClick={() => setSelected(index)}>
          <img src={photo} alt="" loading="lazy" />
        </button>
      ))}
    </div>}
  </div>;
}
function Cards({ items }) {
  const reduceMotion = useReducedMotion();
  return <motion.div className="grid" layout={!reduceMotion}>
    {items.map((product, index) => (
      <motion.a className="card" key={product.id} href={'#/products/' + product.id}
        layout={!reduceMotion} initial={reduceMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={reduceMotion ? undefined : { y: -4 }}
        whileTap={reduceMotion ? undefined : { scale: 0.985 }}
        transition={{ duration: reduceMotion ? 0 : 0.3, delay: reduceMotion ? 0 : Math.min(index, 6) * 0.035, layout: { duration: 0.25 } }}>
        <ProductImage product={product} loading="lazy" />
        <div className="card-copy"><span className="eyebrow">{product.category}</span><h3>{product.name}</h3><span className="text-link">View details</span></div>
      </motion.a>
    ))}
  </motion.div>;
}
function Home() {
  const reduceMotion = useReducedMotion();
  return <>
    <section className="hero"><div className="wrap hero-grid"><motion.div className="hero-copy" initial={reduceMotion ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
      <p className="eyebrow">Manufacturer &amp; exporter · Jamnagar, India</p>
      <h1>Precision brass<br /><em>components.</em></h1>
      <p>Explore brass components for electrical, plumbing and industrial applications, including parts made to your requirements.</p>
      <div className="actions"><a className="button" href="#/products">Explore products</a><a className="button outline" href="#/contact">Request a quote</a></div>
    </motion.div><motion.div className="hero-image" initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: reduceMotion ? 0 : 0.12 }}><img src={image('hero')} alt="Brass cable glands and machined components" /></motion.div></div></section>
    <section className="wrap section"><div className="section-heading"><div><p className="eyebrow">Product catalogue</p><h2>Explore our range</h2></div><a className="button secondary" href="#/products">View all products</a></div><Cards items={products.slice(0, 3)} /></section>
    <section className="feature"><div className="wrap feature-grid"><div><p className="eyebrow">Custom manufacturing</p><h2>Have a part drawing?</h2></div><div><p>Share your drawing, quantity and finish requirements so we can discuss the right component for your application.</p><a className="button" href="#/contact">Discuss your requirements</a></div></div></section>
  </>;
}
function PageIntro({ label, title, children }) {
  return <section className="page-intro"><div className="wrap"><p className="eyebrow">{label}</p><h1>{title}</h1>{children && <p className="intro-copy">{children}</p>}</div></section>;
}
function Catalogue() {
  const [category, setCategory] = useState('All products');
  const [query, setQuery] = useState('');
  const categories = ['All products', ...new Set(products.map(product => product.category))];
  const results = products.filter(product =>
    (category === 'All products' || product.category === category) &&
    [product.name, product.category, product.description].some(text => text.toLowerCase().includes(query.trim().toLowerCase()))
  );
  return <><PageIntro label="Catalogue" title="Brass components">Browse the range or search for a specific component.</PageIntro><section className="wrap section">
    <div className="filters"><div aria-label="Filter products by category" role="group">{categories.map(item => <button key={item} type="button" aria-pressed={item === category} onClick={() => setCategory(item)}>{item}</button>)}</div><input type="search" aria-label="Search products" placeholder="Search products" value={query} onChange={event => setQuery(event.target.value)} /></div>
    <p className="result-count" aria-live="polite">{results.length} {results.length === 1 ? 'product' : 'products'}</p>
    {results.length ? <Cards items={results} /> : <p>Try another search or choose a different category.</p>}
  </section></>;
}
function Detail({ product }) {
  const related = products.filter(item => item.id !== product.id && item.category === product.category).slice(0, 3);
  return <><section className="wrap section">
    <a className="text-link" href="#/products">Back to products</a>
    <div className="detail"><ProductGallery key={product.id} product={product} /><div><p className="eyebrow">{product.category}</p><h1>{product.name}</h1><p>{product.description}</p>
    <dl>{Object.entries({ Material: product.category === 'Door Hardware' ? 'Confirm with enquiry' : 'Brass', ...product.options }).map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
    <a className="button" href={quoteLink(product)}>Request a quote</a></div></div>
  </section>{related.length > 0 && <section className="wrap section related"><h2>Related products</h2><Cards items={related} /></section>}</>;
}
function Company({ quality }) {
  return <><PageIntro label={quality ? 'Manufacturing standards' : 'About us'} title={quality ? 'Quality in manufacturing' : 'S P Industries'}>{quality ? 'Our quality policy covers machined components, forgings and fasteners.' : 'A manufacturer and exporter of precision brass components based in Jamnagar, Gujarat.'}</PageIntro>
    <section className="wrap section company"><div><h2>{quality ? 'From material to finished part' : 'Standard and custom brass parts'}</h2><p>{quality ? 'S P Industries focuses on raw material selection and quality control throughout production. For application-specific tolerances, test documentation or finish requirements, include the details with your enquiry.' : 'Our range includes cable glands, pipe inserts, sanitary fittings, fasteners and forged components. We also work with customers on custom parts based on their drawings and specifications.'}</p><a className="button" href={quality ? '#/contact' : '#/products'}>{quality ? 'Ask about requirements' : 'Browse the catalogue'}</a></div><ProductImage product={products[0]} /></section>
  </>;
}
function Contact({ product }) {
  function compose(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const selected = data.get('product') || 'Custom component / general enquiry';
    const body = ['Hello S P Industries, I would like to request a quote.', '', 'Name: ' + data.get('name'), 'Email: ' + (data.get('email') || 'Not provided'), 'Product: ' + selected, 'Quantity: ' + (data.get('quantity') || 'To be discussed'), '', data.get('message')].join('\n');
    window.location.href = 'https://wa.me/' + whatsappNumber + '?text=' + encodeURIComponent(body);
  }
  return <><PageIntro label="Contact" title="Request a quote">Tell us what you need and include any requirements for the part.</PageIntro><section className="wrap section contact">
    <div><h2>Speak with our team</h2><p>Rohit Patel<br /><a href="tel:+919428273259">{phone}</a><br /><a href={'mailto:' + email}>{email}</a></p><address>Plot No. 569, GIDC, Phase 2<br />Jamnagar 361004, Gujarat, India</address></div>
    <form onSubmit={compose}><div className="form-row"><label>Your name<input name="name" autoComplete="name" required /></label><label>Email (optional)<input name="email" type="email" autoComplete="email" /></label></div>
    <div className="form-row"><label>Product<select name="product" defaultValue={product?.name || ''}><option value="">Custom component / general enquiry</option>{products.map(item => <option key={item.id}>{item.name}</option>)}</select></label><label>Quantity<input name="quantity" type="number" min="1" /></label></div>
    <label>Requirements<textarea name="message" rows="5" required /></label><p>Review your message in WhatsApp, attach any drawings, and tap Send.</p><button className="button" type="submit">Continue to WhatsApp</button></form>
  </section></>;
}
function getRoute() {
  return (window.location.hash.slice(1) || '/').replace(/\/+$/, '') || '/';
}
function App() {
  const reduceMotion = useReducedMotion();
  const [route, setRoute] = useState(getRoute);
  useEffect(() => {
    const handleChange = () => setRoute(getRoute());
    window.addEventListener('hashchange', handleChange);
    return () => window.removeEventListener('hashchange', handleChange);
  }, []);
  const [, page, id] = route.split('/');
  const product = products.find(item => item.id === id);
  useEffect(() => {
    const label = product && page === 'products' ? product.name : ({ products: 'Products', about: 'About', quality: 'Quality', contact: 'Contact' })[page];
    document.title = 'S P Industries | ' + (label || 'Precision Brass Components');
    window.scrollTo(0, 0);
    document.getElementById('main')?.focus({ preventScroll: true });
  }, [route, page, product]);
  let content = <PageIntro label="Catalogue" title="Page not found"><a href="#/products">Browse products</a></PageIntro>;
  if (route === '/') content = <Home />;
  if (route === '/products') content = <Catalogue />;
  if (page === 'products' && product && route === '/products/' + id) content = <Detail product={product} />;
  if (route === '/about' || route === '/quality') content = <Company quality={page === 'quality'} />;
  if (route === '/contact' || (page === 'contact' && product && route === '/contact/' + id)) content = <Contact key={route} product={product} />;
  return <><a className="skip" href="#main" onClick={event => { event.preventDefault(); document.getElementById('main').focus(); }}>Skip to content</a><Header route={route} /><motion.main id="main" tabIndex="-1" key={route} initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: reduceMotion ? 0 : 0.3 }}>{content}</motion.main><Footer /></>;
}
createRoot(document.getElementById('root')).render(<MotionConfig reducedMotion="user"><App /></MotionConfig>);
