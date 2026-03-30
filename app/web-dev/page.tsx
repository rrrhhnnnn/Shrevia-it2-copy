import React from 'react';
import styles from './webdevelopment.module.css';
import Link from 'next/link';

// --- ULTIMATE SVG LIBRARY (Strictly Geometric, No Text-Alikes) ---
const Icons = {
  // Utility Icons
  Zap: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
  Shield: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  Mobile: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>,
  Globe: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1 4-10z"/></svg>,
  Code: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>,
  Check: () => <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
  
  // Abstract Visuals for Services (Replacing Images)
  VisualArch: () => (
    <svg width="120" height="120" viewBox="0 0 100 100" fill="none" stroke="rgba(255,255,255,0.8)" strokeWidth="1">
      <rect x="20" y="20" width="60" height="60" rx="4" />
      <path d="M20 50 h60" />
      <path d="M50 20 v60" />
      <circle cx="50" cy="50" r="10" />
    </svg>
  ),
  VisualBiz: () => (
    <svg width="120" height="120" viewBox="0 0 100 100" fill="none" stroke="rgba(255,255,255,0.8)" strokeWidth="1">
      <path d="M10 80 L30 50 L50 70 L90 20" />
      <path d="M90 20 v30" />
      <path d="M90 20 h-30" />
    </svg>
  ),
  VisualApp: () => (
    <svg width="120" height="120" viewBox="0 0 100 100" fill="none" stroke="rgba(255,255,255,0.8)" strokeWidth="1">
      <rect x="15" y="20" width="70" height="60" rx="4" />
      <path d="M15 40 h70" />
      <rect x="25" y="28" width="10" height="4" fill="rgba(255,255,255,0.5)" />
      <rect x="40" y="28" width="10" height="4" fill="rgba(255,255,255,0.5)" />
    </svg>
  )
};

const ShreviaServicePage = () => {
  return (
    <div className={styles.wrapper}>
      {/* 1. FIXED BACKGROUND LAYERS (Solves Partition Issue) */}
      <div className={styles.bgGlassyClean}></div>
      <div className={styles.noiseOverlay}></div>
      <div className={styles.orbPrimary}></div>
      <div className={styles.orbSecondary}></div>
      
      {/* 2. HERO SECTION */}
      <div className={styles.container}>
        <section className={styles.heroSection}>
          <div className={styles.badgeWrapper}>
            <div className={styles.badge}>
              <div className={styles.badgeDot}></div>
              <span className={styles.badgeText}>Accepting New Projects</span>
            </div>
          </div>
          
          <h1 className={styles.heroTitle}>
            Web Development<br />
            <span style={{opacity: 0.5}}>Re-Imagined</span>
          </h1>
          
          <p className={styles.heroSub}>
            A website is not just pixels. It's your business engine. 
            We build high-performance, scalable digital assets that dominate search engines.
          </p>
        </section>
      </div>

      {/* 3. BENTO GRID */}
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <div>
            <span className={styles.sectionLabel}>The Ecosystem</span>
            <h2 className={styles.sectionTitle}>Digital Architecture</h2>
          </div>
        </div>

        <div className={styles.bentoGrid}>
          
          {/* Card 1: Performance (Large) */}
          <div className={`${styles.card} ${styles.cardSpan2}`}>
            <div>
              <div className={styles.cardIcon}><Icons.Zap /></div>
              <h3 className={styles.cardTitle}>Instant Performance</h3>
              <p className={styles.cardDesc}>
                We obsess over milliseconds. Every website is engineered to load instantly, 
                rank higher, and convert better. No bloat, just speed.
              </p>
            </div>
            <div className={styles.tags}>
              <span className={styles.tag}>Core Vitals</span>
              <span className={styles.tag}>99/100 Score</span>
              <span className={styles.tag}>CDN Edge</span>
            </div>
          </div>

          {/* Card 2: Mobile (Tall) */}
          <div className={`${styles.card} ${styles.cardRow2}`}>
             <div>
               <div className={styles.cardIcon}><Icons.Mobile /></div>
               <h3 className={styles.cardTitle}>Mobile First</h3>
               <p className={styles.cardDesc}>
                 50% of traffic is mobile. We design for the smallest screen first.
               </p>
             </div>
             <div className={styles.tags}>
                <span className={styles.tag}>Responsive</span>
                <span className={styles.tag}>Touch</span>
             </div>
             {/* Abstract Phone Mockup (Pure CSS) */}
             <div className={styles.phoneFrame}>
                <div className={styles.phoneNotch}></div>
                <div className={styles.phoneScreen}>
                   <div className={styles.phoneAppIcon}></div>
                </div>
             </div>
          </div>

          {/* Card 3: Code */}
          <div className={styles.card}>
             <div className={styles.cardIcon}><Icons.Code /></div>
             <div>
               <h3 className={styles.cardTitle}>Clean Code</h3>
               <p className={styles.cardDesc}>
                 Semantic HTML5, modern CSS, and React. Built to scale.
               </p>
             </div>
          </div>

          {/* Card 4: SEO */}
          <div className={styles.card}>
             <div className={styles.cardIcon}><Icons.Globe /></div>
             <div>
               <h3 className={styles.cardTitle}>SEO Native</h3>
               <p className={styles.cardDesc}>
                 Search engines love our code. Structured data baked in.
               </p>
             </div>
          </div>

        </div>
      </div>

      {/* 4. TECH STACK */}
      <div className={styles.techStrip}>
        <div className={styles.techContainer}>
           <div className={styles.techItem}><Icons.Code/> NEXT.JS</div>
           <div className={styles.techItem}><Icons.Zap/> REACT</div>
           <div className={styles.techItem}><Icons.Shield/> TYPESCRIPT</div>
           <div className={styles.techItem}><Icons.Globe/> NODE</div>
        </div>
      </div>

      {/* 5. SERVICES DETAILED */}
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <div>
            <span className={styles.sectionLabel}>Capabilities</span>
            <h2 className={styles.sectionTitle}>Core Services</h2>
          </div>
          <span style={{fontSize:'3rem', fontWeight:'800', opacity:0.1, color:'#fff'}}>04</span>
        </div>

        {/* Service 1: Business */}
        <div className={styles.serviceRow}>
          <div className={styles.serviceVisual}>
             <div className={styles.meshGrid}></div>
             <Icons.VisualBiz />
          </div>
          <div className={styles.serviceContent}>
             <h3 className={styles.serviceHead}>Business Websites</h3>
             <p className={styles.cardDesc}>
               Instantly communicate trust. We create business-focused websites that represent your brand accurately while driving measurable outcomes.
             </p>
             <div className={styles.serviceList}>
                <div className={styles.listItem}><div className={styles.checkIcon}><Icons.Check/></div> Brand Authority</div>
                <div className={styles.listItem}><div className={styles.checkIcon}><Icons.Check/></div> Lead Generation</div>
                <div className={styles.listItem}><div className={styles.checkIcon}><Icons.Check/></div> SEO Dominance</div>
                <div className={styles.listItem}><div className={styles.checkIcon}><Icons.Check/></div> Visual Storytelling</div>
             </div>
          </div>
        </div>

        {/* Service 2: Custom Architecture */}
        <div className={`${styles.serviceRow} ${styles.reverse}`}>
          <div className={styles.serviceContent}>
             <h3 className={styles.serviceHead}>Custom Architecture</h3>
             <p className={styles.cardDesc}>
               When templates fail, we engineer from scratch. Tailored specifically to your business logic, workflows, and future scaling needs.
             </p>
             <div className={styles.serviceList}>
                <div className={styles.listItem}><div className={styles.checkIcon}><Icons.Check/></div> Unique Workflows</div>
                <div className={styles.listItem}><div className={styles.checkIcon}><Icons.Check/></div> API Integrations</div>
                <div className={styles.listItem}><div className={styles.checkIcon}><Icons.Check/></div> Scalable Database</div>
                <div className={styles.listItem}><div className={styles.checkIcon}><Icons.Check/></div> Cloud Infrastructure</div>
             </div>
          </div>
          <div className={styles.serviceVisual}>
             <div className={styles.meshGrid}></div>
             <Icons.VisualArch />
          </div>
        </div>

        {/* Service 3: Enterprise Web Apps */}
        <div className={styles.serviceRow}>
          <div className={styles.serviceVisual}>
             <div className={styles.meshGrid}></div>
             <Icons.VisualApp />
          </div>
          <div className={styles.serviceContent}>
             <h3 className={styles.serviceHead}>Enterprise Web Apps</h3>
             <p className={styles.cardDesc}>
               Complex operations made simple. We build dashboards, SaaS platforms, and internal tools that power your daily operations.
             </p>
             <div className={styles.serviceList}>
                <div className={styles.listItem}><div className={styles.checkIcon}><Icons.Check/></div> SaaS Platforms</div>
                <div className={styles.listItem}><div className={styles.checkIcon}><Icons.Check/></div> Admin Dashboards</div>
                <div className={styles.listItem}><div className={styles.checkIcon}><Icons.Check/></div> Client Portals</div>
                <div className={styles.listItem}><div className={styles.checkIcon}><Icons.Check/></div> Real-time Data</div>
             </div>
          </div>
        </div>
      </div>

      {/* 6. STATS HUD */}
      <div className={styles.container}>
         <div className={styles.statsContainer}>
            <div className={styles.statBox}>
               <span className={styles.statValue}>100%</span>
               <span className={styles.statLabel}>Secure</span>
            </div>
            <div className={styles.statBox}>
               <span className={styles.statValue}>&lt;1s</span>
               <span className={styles.statLabel}>Load Speed</span>
            </div>
            <div className={styles.statBox}>
               <span className={styles.statValue}>24/7</span>
               <span className={styles.statLabel}>Support</span>
            </div>
            <div className={styles.statBox}>
               <span className={styles.statValue}>A+</span>
               <span className={styles.statLabel}>Quality</span>
            </div>
         </div>
      </div>

      {/* 7. CTA FOOTER */}
      <div className={styles.container}>
         <section className={styles.ctaSection}>
            <div className={styles.ctaGlow}></div>
            <h2 className={styles.heroTitle} style={{fontSize: '3.5rem', marginBottom:'1.5rem'}}>Ready to Scale?</h2>
            <p style={{color:'#888', maxWidth:'600px', margin:'0 auto', fontSize:'1.2rem'}}>
               Join the industry leaders who trust Shrevia for their digital infrastructure.
            </p>
            <Link href="/contact" className={styles.ctaButton}>Initialize Project</Link>
         </section>
      </div>

    </div>
  );
};

export default ShreviaServicePage;