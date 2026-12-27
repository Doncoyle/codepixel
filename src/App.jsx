import { useState } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import { ArrowRight, Download, Mail, Menu, MessageCircle, Phone, X } from 'lucide-react';
import { contact, fullstackPrice, services } from './content.js';
import ContactForm from './ContactForm.jsx';
import mark from './logo-mark.svg';

const links = [['Services', '#services'], ['Book', '#book'], ['Contact', '#contact']];
const rise = { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } };
const Wordmark = () => <span className="wordmark"><span>Code</span><b>Pixel</b></span>;

export default function App() {
  const [open, setOpen] = useState(false);
  const [service, setService] = useState('');
  const close = () => setOpen(false);
  const whatsapp = `https://wa.me/${contact.whatsapp}`;

  return (
    <MotionConfig reducedMotion="user">
      <header className="header">
        <div className="wrap bar">
          <a href="#top" className="brand" onClick={close}><img src={mark} alt="" width="54" height="20" /><Wordmark /></a>
          <button className="menu" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="nav" aria-label="Menu">
            {open ? <X /> : <Menu />}
          </button>
          <nav id="nav" className={open ? 'open' : ''}>
            {links.map(([label, href]) => <a key={href} href={href} onClick={close}>{label}</a>)}
            <a className="btn small" href={`tel:${contact.phone}`}><Phone size={16} /> {contact.phoneLabel}</a>
          </nav>
        </div>
      </header>

      <main id="top">
        <motion.section className="hero wrap" {...rise} transition={{ duration: 0.6 }}>
          <img src={mark} alt="" className="hero-mark" width="220" height="82" />
          <h1><Wordmark /></h1>
          <p className="bydon">BY DON</p>
          <p className="tagline">Where code meets creativity.</p>
          <div className="actions">
            <a className="btn" href="#book">Book a service <ArrowRight size={18} /></a>
            <a className="btn ghost" href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={18} /> WhatsApp us</a>
          </div>
        </motion.section>
        <div className="glow" />

        <section id="services" className="wrap">
          <h2>Services Offered</h2>
          <div className="cards">
            {services.map(({ id, title, booking, price, icon: Icon, points }, i) => (
              <motion.article key={id} className="card" {...rise} transition={{ duration: 0.5, delay: 0.15 + i * 0.1 }}>
                <div className="head">
                  <span className="icon"><Icon size={24} /></span>
                  <h3>{title}</h3>
                </div>
                <ul>{points.map((p) => <li key={p}>{p}</li>)}</ul>
                <p className="price"><small>KES</small> {price}</p>
                <a className="btn ghost" href="#book" onClick={() => setService(booking)}>Book {title}</a>
              </motion.article>
            ))}
          </div>
          <p className="fullstack">Fullstack projects: <b>{fullstackPrice}</b></p>
        </section>
        <div className="glow thin" />

        <section id="book" className="wrap book">
          <div id="contact" className="contact">
            <h2>Contact</h2>
            <ul>
              <li><Phone size={18} /><a href={`tel:${contact.phone}`}>{contact.phoneLabel}</a></li>
              <li><Mail size={18} /><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
              <li><MessageCircle size={18} /><a href={whatsapp} target="_blank" rel="noreferrer">Chat on WhatsApp</a></li>
              <li><Download size={18} /><a href="/codepixel.vcf" download="CodePixel.vcf">Save our contact</a></li>
            </ul>
            <figure className="qr">
              <img src="/contact-qr.svg" alt="QR code containing CodePixel's phone number and email" width="160" height="160" />
              <figcaption>SCAN TO CONTACT</figcaption>
            </figure>
          </div>
          <div>
            <h2>Reserve your slot</h2>
            <ContactForm service={service} setService={setService} />
          </div>
        </section>
      </main>

      <footer className="wrap">
        <Wordmark />
        <p>© {new Date().getFullYear()} CodePixel by Don. Where code meets creativity.</p>
      </footer>
      <a className="float" href={whatsapp} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><MessageCircle size={24} /></a>
    </MotionConfig>
  );
}
