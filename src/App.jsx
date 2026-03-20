import React, { useEffect } from 'react';
// Ensure these icons are installed: npm install lucide-react
import { Camera, Server, Smartphone, Phone, Mail, Globe } from 'lucide-react';

export default function App() {
  // Register Service Worker for PWA functionality
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('/service-worker.js')
          .then(reg => console.log('SW Registered!', reg))
          .catch(err => console.log('SW Registration Failed', err));
      });
    }
  }, []);

  return (
    <div style={styles.pageWrapper}>
      {/* Circuit Layer Background */}
      <div style={styles.circuitLayer}>
        <svg width="100%" height="100%" opacity="0.45">
          <pattern id="finalCircuit" x="0" y="0" width="300" height="300" patternUnits="userSpaceOnUse">
            <path d="M0 120 l120 0 l40 40 l140 0 M220 0 l0 90 l-30 30 M80 300 l0 -60 l-60 -60" 
                  stroke="#00a3e0" strokeWidth="0.6" fill="none" />
            <circle cx="120" cy="120" r="2" fill="#00a3e0" />
            <circle cx="190" cy="120" r="2" fill="#00a3e0" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#finalCircuit)" />
        </svg>
      </div>

      <div style={styles.content}>
        {/* Logo Section */}
        <header style={styles.header}>
          <div style={styles.logoGraphics}>
             <div style={styles.pixelBox}>
                {[...Array(9)].map((_, i) => (
                  <div key={i} style={{
                    width: 13, height: 13, 
                    backgroundColor: [1, 4, 5].includes(i) ? '#00a3e0' : '#888',
                    opacity: [0, 2, 3, 6, 7, 8].includes(i) ? 0.35 : 1
                  }} />
                ))}
             </div>
             <div style={styles.bracketIcon}>{'</>'}</div>
          </div>
          <h1 style={styles.brandName}>Code<span style={{color: '#00a3e0'}}>Pixel</span></h1>
          <div style={styles.donDivider}>
            <div style={styles.hairline} /> 
            <span style={styles.donText}>BY DON</span> 
            <div style={styles.hairline} />
          </div>
          <p style={styles.tagline}>Where code meets creativity.</p>
        </header>

        {/* Neon Divider */}
        <div style={styles.neonGlow} />
        <h2 style={styles.servicesTitle}>Services Offered</h2>

        {/* Services List */}
        <div style={styles.serviceStack}>
          <ServiceBlock 
            icon={<Camera size={18} color="white" />} 
            title="Photography" 
            points={["Professional photoshoots (events, portraits, products)", "Photo editing & retouching", "Creative concept shoots", "Brand photography"]} 
          />
          <ServiceBlock 
            icon={<Globe size={18} color="white" />} 
            title="Web Hosting" 
            points={["Secure website hosting", "Domain setup & configuration", "Server maintenance", "Performance optimization"]} 
          />
          <ServiceBlock 
            icon={<Smartphone size={18} color="white" />} 
            title="App Development" 
            points={["Custom mobile app development", "Web application development", "UI/UX design integration", "API & backend integration", "App testing & deployment"]} 
          />
        </div>

        {/* Footer: Contact and QR */}
        <footer style={styles.footer}>
          <div style={styles.contactSection}>
            <h3 style={styles.footerHeading}>Contact</h3>
            <div style={styles.contactLink}><Phone size={16} color="#00a3e0" /> 0702311838</div>
            <div style={styles.contactLink}><Mail size={16} color="#00a3e0" /> codepixelbydon@gmail.com</div>
          </div>

          <div style={styles.qrSection}>
            <div style={styles.qrWhiteFrame}>
              <img 
                src="https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=tel:0702311838" 
                alt="QR" 
                style={{ width: '100%', display: 'block' }} 
              />
            </div>
            <span style={styles.qrCaption}>SCAN TO CONTACT</span>
          </div>
        </footer>
      </div>
    </div>
  );
}

function ServiceBlock({ icon, title, points }) {
  return (
    <div style={styles.serviceItem}>
      <div style={styles.itemHeader}>
        <div style={styles.iconCircle}>{icon}</div>
        <span style={styles.itemTitle}>{title}</span>
      </div>
      <ul style={styles.bulletList}>
        {points.map((p, i) => (
          <li key={i} style={styles.listItem}>
            <span style={styles.pixelSquare}>■</span> {p}
          </li>
        ))}
      </ul>
    </div>
  );
}

const styles = {
  pageWrapper: {
    backgroundColor: '#040912',
    backgroundImage: 'radial-gradient(circle at 50% 15%, #0d1e36 0%, #040912 75%)',
    minHeight: '100vh',
    color: '#fff',
    fontFamily: '"Inter", "Segoe UI", sans-serif',
    display: 'flex',
    justifyContent: 'center',
    position: 'relative'
  },
  circuitLayer: { position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none' },
  content: { position: 'relative', zIndex: 1, width: '100%', maxWidth: '500px', padding: '50px 20px' },
  header: { textAlign: 'center', marginBottom: '35px' },
  logoGraphics: { display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '18px', marginBottom: '8px' },
  pixelBox: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '4px' },
  bracketIcon: { fontSize: '3.6rem', fontWeight: '100', color: '#777', fontFamily: 'monospace', lineHeight: 0.7 },
  brandName: { fontSize: '3.2rem', margin: 0, fontWeight: 'bold', letterSpacing: '-1px' },
  donDivider: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', marginTop: '4px' },
  hairline: { height: '1px', width: '60px', backgroundColor: '#333' },
  donText: { fontSize: '0.75rem', letterSpacing: '4px', color: '#888' },
  tagline: { fontStyle: 'italic', color: '#999', marginTop: '14px', fontSize: '0.95rem' },
  neonGlow: {
    height: '1px', width: '100%',
    background: 'linear-gradient(90deg, transparent, #00a3e0 50%, transparent)',
    boxShadow: '0 0 12px #00a3e0',
    margin: '30px 0 10px 0'
  },
  servicesTitle: { textAlign: 'center', fontWeight: '500', marginBottom: '35px', fontSize: '1.6rem', letterSpacing: '0.5px' },
  serviceStack: { display: 'flex', flexDirection: 'column', gap: '30px' },
  serviceItem: { width: '100%' },
  itemHeader: { display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '10px' },
  iconCircle: { background: '#00a3e0', padding: '9px', borderRadius: '50%', display: 'flex' },
  itemTitle: { fontSize: '1.3rem', fontWeight: 'bold' },
  bulletList: { listStyle: 'none', paddingLeft: '56px', margin: 0 },
  listItem: { display: 'flex', alignItems: 'flex-start', color: '#ccd6f6', fontSize: '0.92rem', marginBottom: '7px', lineHeight: 1.4 },
  pixelSquare: { color: '#00a3e0', marginRight: '10px', fontSize: '9px', marginTop: '4px' },
  footer: { 
    borderTop: '1px solid #1a2a3a', paddingTop: '30px', marginTop: '50px',
    display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end'
  },
  footerHeading: { margin: '0 0 12px 0', fontSize: '1.4rem', fontWeight: '500' },
  contactLink: { display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px', color: '#8892b0', fontSize: '0.95rem' },
  qrSection: { textAlign: 'center' },
  qrWhiteFrame: { background: '#fff', padding: '5px', borderRadius: '2px', width: '85px', height: '85px' },
  qrCaption: { fontSize: '0.6rem', letterSpacing: '1px', marginTop: '8px', color: '#8892b0', fontWeight: 'bold', display: 'block' }
};