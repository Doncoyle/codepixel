import React, { useState, useRef } from 'react';
import { Camera, Smartphone, Globe, Send, Loader2, ChevronDown, Phone, Mail, Box } from 'lucide-react';
import emailjs from '@emailjs/browser';

export default function App() {
  const form = useRef();
  const pageTwoRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');

  const scrollToBooking = () => {
    pageTwoRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs.sendForm(
      'service_nu20nen', 
      'YOUR_TEMPLATE_ID', 
      form.current, 
      'IITdeNrMTRhzx63z1' 
    )
      .then(() => {
        setStatus('Booking Request Sent! ✅');
        setLoading(false);
        e.target.reset();
      }, (error) => {
        setStatus('Error: Check Template ID. ❌');
        setLoading(false);
      });
  };

  return (
    <div style={styles.pageWrapper}>
      {/* BACKGROUND PATTERN */}
      <div style={styles.circuitLayer}>
        <svg width="100%" height="100%" opacity="0.15">
          <pattern id="grid" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
            <path d="M0 50 h30 l10 10 h60 M50 0 v30 l-10 10 v60" stroke="#00eaff" fill="none" strokeWidth="0.5" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* PAGE 1: BRAND & FULL SERVICE LIST */}
      <section style={styles.section}>
        <div style={styles.container}>
          <header style={styles.header}>
            <div style={styles.logoRow}>
              <div style={styles.pixelGrid}>
                {[...Array(9)].map((_, i) => (
                  <div key={i} style={{
                    width: 12, height: 12, 
                    backgroundColor: [1, 4, 5].includes(i) ? '#00eaff' : '#444'
                  }} />
                ))}
              </div>
              <div style={styles.brackets}>{'</>'}</div>
            </div>
            <h1 style={styles.brandTitle}>Code<span style={styles.cyanText}>Pixel</span></h1>
            <div style={styles.donDivider}>
               <div style={styles.line} /> <span style={styles.donText}>BY DON</span> <div style={styles.line} />
            </div>
            <p style={styles.tagline}>Where code meets creativity.</p>
          </header>

          <h2 style={styles.sectionHeading}>Services Offered</h2>
          <div style={styles.serviceStack}>
            {/* SERVICE 1 */}
            <div style={styles.flyerItem}>
              <div style={styles.iconBox}><Camera size={20} /></div>
              <div>
                <h3 style={styles.itemTitle}>Photography</h3>
                <ul style={styles.flyerList}>
                  <li>Professional photoshoots (events, portraits, products)</li>
                  <li>Photo editing & retouching</li>
                  <li>Creative concept shoots</li>
                  <li>Brand photography</li>
                </ul>
              </div>
            </div>

            {/* SERVICE 2 */}
            <div style={styles.flyerItem}>
              <div style={styles.iconBox}><Globe size={20} /></div>
              <div>
                <h3 style={styles.itemTitle}>Website Development</h3>
                <ul style={styles.flyerList}>
                  <li>Secure website hosting</li>
                  <li>Domain setup & configuration</li>
                  <li>Server maintenance</li>
                  <li>Performance optimization</li>
                </ul>
              </div>
            </div>

            {/* SERVICE 3 */}
            <div style={styles.flyerItem}>
              <div style={styles.iconBox}><Smartphone size={20} /></div>
              <div>
                <h3 style={styles.itemTitle}>App Development</h3>
                <ul style={styles.flyerList}>
                  <li>Custom mobile UI/UX</li>
                  <li>API development & integration</li>
                  <li>System Architecture</li>
                </ul>
              </div>
            </div>
          </div>

          <button onClick={scrollToBooking} style={styles.primaryBtn}>
            Check Pricing & Book <ChevronDown size={18} />
          </button>
        </div>
      </section>

      {/* PAGE 2: PRICING, BOOKING & QR */}
      <section ref={pageTwoRef} style={styles.section}>
        <div style={styles.container}>
          <h2 style={styles.sectionHeading}>Investment Tiers</h2>
          
          <div style={styles.priceCard}>
            <div style={styles.priceRow}>
              <span>Photography</span>
              <span style={styles.cyanPrice}>60k – 120k KES</span>
            </div>
            <div style={styles.priceRow}>
              <span>Web Development</span>
              <span style={styles.cyanPrice}>65k – 80k KES</span>
            </div>
            <div style={styles.priceRow}>
              <span>App Development</span>
              <span style={styles.cyanPrice}>150k – 400k KES</span>
            </div>
            <div style={styles.fullstackNote}>
              Fullstack Projects: <span style={styles.cyanPrice}>Up to 2.4M KES</span>
            </div>
          </div>

          <div style={styles.bookingCard}>
            <h3 style={{textAlign:'center', marginBottom:'15px', fontSize:'1.1rem'}}>Reserve Your Slot</h3>
            <form ref={form} onSubmit={sendEmail} style={styles.form}>
              <input type="text" name="from_name" placeholder="Full Name" required style={styles.input} />
              <select name="service" required style={styles.input}>
                <option value="">Select Service</option>
                <option value="Photography">Photography</option>
                <option value="Web Development">Website Development</option>
                <option value="App Development">App Development</option>
              </select>
              <textarea name="message" placeholder="Briefly describe your project..." rows="3" required style={styles.textarea} />
              <button type="submit" disabled={loading} style={styles.submitBtn}>
                {loading ? <Loader2 className="animate-spin" /> : "Send Booking Request"}
              </button>
            </form>
            {status && <p style={styles.status}>{status}</p>}
          </div>

          <footer style={styles.footer}>
            <div style={styles.contactSide}>
              <div style={styles.contactLink}><Phone size={14} color="#00eaff" /> 0702311838</div>
              <div style={styles.contactLink}><Mail size={14} color="#00eaff" /> codepixelbydon@gmail.com</div>
            </div>
            <div style={styles.qrSide}>
              <div style={styles.qrFrame}>
                {/* QR Code for scanning to contact */}
                <img src="https://api.qrserver.com/v1/create-qr-code/?size=70x70&data=tel:0702311838" alt="QR" />
              </div>
              <span style={styles.qrText}>SCAN TO CONTACT</span>
            </div>
          </footer>
        </div>
      </section>
    </div>
  );
}

const styles = {
  pageWrapper: { backgroundColor: '#050c1a', color: '#fff', fontFamily: 'Inter, sans-serif' },
  circuitLayer: { position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 },
  section: { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', zIndex: 1, padding: '60px 20px' },
  container: { maxWidth: '420px', width: '100%' },
  header: { textAlign: 'center', marginBottom: '40px' },
  logoRow: { display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '15px' },
  pixelGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '4px' },
  brackets: { fontSize: '3.5rem', color: '#1a2a3a', fontWeight: '100' },
  brandTitle: { fontSize: '3rem', margin: 0, fontWeight: 'bold' },
  cyanText: { color: '#00eaff', textShadow: '0 0 10px rgba(0,234,255,0.4)' },
  donDivider: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' },
  line: { height: '1px', width: '40px', backgroundColor: '#333' },
  donText: { fontSize: '0.7rem', letterSpacing: '4px', color: '#666' },
  tagline: { fontStyle: 'italic', color: '#8892b0', marginTop: '10px' },
  sectionHeading: { textAlign: 'center', textTransform: 'uppercase', fontSize: '1.4rem', letterSpacing: '2px', marginBottom: '30px', color: '#00eaff' },
  serviceStack: { display: 'flex', flexDirection: 'column', gap: '20px' },
  flyerItem: { background: 'rgba(255,255,255,0.02)', padding: '20px', borderRadius: '15px', border: '1px solid #1a2a3a', display: 'flex', gap: '15px' },
  iconBox: { minWidth: '40px', height: '40px', borderRadius: '50%', border: '1px solid #00eaff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#00eaff', background: 'rgba(0,234,255,0.05)' },
  itemTitle: { margin: '0 0 8px 0', fontSize: '1.2rem', fontWeight: 'bold' },
  flyerList: { paddingLeft: '18px', margin: 0, color: '#8892b0', fontSize: '0.85rem', lineHeight: '1.6' },
  primaryBtn: { width: '100%', marginTop: '30px', background: 'transparent', border: '1px solid #00eaff', color: '#00eaff', padding: '15px', borderRadius: '30px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', fontWeight: 'bold' },
  priceCard: { background: 'rgba(0,234,255,0.04)', padding: '25px', borderRadius: '15px', border: '1px solid #1a2a3a', marginBottom: '30px' },
  priceRow: { display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid #1a2a3a', fontSize: '0.9rem' },
  cyanPrice: { color: '#00eaff', fontWeight: 'bold' },
  fullstackNote: { textAlign: 'center', marginTop: '15px', fontSize: '0.85rem', color: '#8892b0' },
  bookingCard: { background: '#0a192f', padding: '25px', borderRadius: '15px', border: '1px solid #1a2a3a' },
  form: { display: 'flex', flexDirection: 'column', gap: '12px' },
  input: { padding: '12px', background: '#050c1a', border: '1px solid #1a2a3a', borderRadius: '8px', color: '#fff' },
  textarea: { padding: '12px', background: '#050c1a', border: '1px solid #1a2a3a', borderRadius: '8px', color: '#fff', resize: 'none' },
  submitBtn: { padding: '15px', background: '#00eaff', border: 'none', borderRadius: '8px', color: '#000', fontWeight: 'bold', cursor: 'pointer' },
  status: { textAlign: 'center', marginTop: '15px', fontSize: '0.85rem' },
  footer: { marginTop: '40px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderTop: '1px solid #1a2a3a', paddingTop: '20px' },
  contactSide: { display: 'flex', flexDirection: 'column', gap: '10px' },
  contactLink: { display: 'flex', alignItems: 'center', gap: '10px', color: '#8892b0', fontSize: '0.85rem' },
  qrSide: { textAlign: 'center' },
  qrFrame: { background: '#fff', padding: '5px', borderRadius: '5px', width: '70px', height: '70px', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  qrText: { fontSize: '0.55rem', color: '#8892b0', marginTop: '8px', display: 'block', fontWeight: 'bold' }
};