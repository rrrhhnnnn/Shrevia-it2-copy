import React from 'react';
import styles from './about.module.css';

/**
 * SHREVIA PREMIUM ICON SET
 * Inline SVG for maximum performance and customization.
 */
const Icons = {
  Automation: () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/><circle cx="12" cy="12" r="3"/></svg>
  ),
  AI: () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a2 2 0 0 1 2 2c0 .74-.4 1.39-1 1.73V11h-2V5.73C10.4 5.39 10 4.74 10 4a2 2 0 0 1 2-2z"/><path d="M6 8a2 2 0 0 1 2 2c0 .74-.4 1.39-1 1.73V20h-2v-8.27C4.4 11.39 4 10.74 4 10a2 2 0 0 1 2-2z"/><path d="M18 8a2 2 0 0 1 2 2c0 .74-.4 1.39-1 1.73V20h-2v-8.27C16.4 11.39 16 10.74 16 10a2 2 0 0 1 2-2z"/></svg>
  ),
  Data: () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>
  ),
  Web: () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
  ),
  Design: () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/><circle cx="11" cy="11" r="2"/></svg>
  ),
  System: () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"/><rect x="2" y="14" width="20" height="8" rx="2" ry="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>
  ),
  Chart: () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
  )
};

const AboutPage = () => {
  return (
    <div className={styles.mainWrapper}>
      {/* Background Atmospherics */}
      <div className={styles.noiseTexture}></div>
      <div className={styles.ambientGlow}></div>

      <div className={styles.container}>
        
        {/* =========================================
            SECTION 1: HERO
            Pure Typography Impact
           ========================================= */}
        <section className={styles.heroWrapper}>
          <h1 className={styles.heroTitle}>About Shrevia</h1>
          <p className={styles.heroSubtitle}>
            Building Intelligent Digital Systems for Modern Businesses.<br />
            Shrevia is a technology-driven company focused on building intelligent, scalable, and future-ready digital solutions for businesses that want to grow faster and operate smarter.
          </p>
          <hr className={styles.heroDivider} />
        </section>

        {/* =========================================
            SECTION 2: WHO WE ARE (GLASS ENGINE)
           ========================================= */}
        <div className={styles.sectionWrapper}>
           <div className={styles.splitGrid}>
             
             {/* LEFT: GLASS CARD */}
             <div className={styles.glassPanel}>
               <h2 className={styles.sectionHeader}>Who We Are</h2>
               <p className={styles.paragraph}>
                 Shrevia is a team of technologists, system thinkers, and problem solvers who believe that technology should reduce complexity, not add to it. We design and develop digital systems that are practical, reliable, and aligned with real business goals.
               </p>
               <p className={styles.paragraph}>
                 We work at the intersection of technology, data, automation, and design, helping organizations transform how they work, decide, and scale. We are not a traditional IT services company. Shrevia was built with a clear vision — to move businesses away from manual processes, disconnected systems, and outdated digital practices, and replace them with smart, efficient, and intelligent systems.
               </p>
               <p className={styles.paragraphLast}>
                  Instead of offering isolated services, we focus on building complete digital ecosystems where every component works together seamlessly.
               </p>
             </div>
             
             {/* RIGHT: TECH GRID VISUAL */}
             <div className={styles.techGrid}>
                <div className={styles.techCard}>
                   <div className={styles.techIconWrapper}><Icons.Automation /></div>
                   <span className={styles.techLabel}>Automation</span>
                </div>
                <div className={styles.techCard}>
                   <div className={styles.techIconWrapper}><Icons.AI /></div>
                   <span className={styles.techLabel}>AI & ML</span>
                </div>
                <div className={styles.techCard}>
                   <div className={styles.techIconWrapper}><Icons.Data /></div>
                   <span className={styles.techLabel}>Analytics</span>
                </div>
                <div className={styles.techCard}>
                   <div className={styles.techIconWrapper}><Icons.Web /></div>
                   <span className={styles.techLabel}>Development</span>
                </div>
             </div>

           </div>
        </div>

        {/* =========================================
            SECTION 3: EXPERTISE (BENTO GRID)
           ========================================= */}
        <div className={styles.expertiseContainer}>
           <div className={styles.centerAlign}>
             <h2 className={styles.sectionHeader}>Our Expertise</h2>
             <p className={styles.paragraph}>
               Shrevia has built expertise across multiple domains, allowing us to support businesses at different stages of digital maturity.
             </p>
           </div>

           <div className={styles.cardsGrid}>
              <div className={styles.expertiseCard}>
                 <div className={styles.techIconWrapper}><Icons.Automation /></div>
                 <h3 className={styles.cardTitle}>Automation Systems</h3>
                 <p className={styles.cardDesc}>Reducing manual work and increasing operational efficiency through logic-driven workflows.</p>
              </div>
              
              <div className={styles.expertiseCard}>
                 <div className={styles.techIconWrapper}><Icons.AI /></div>
                 <h3 className={styles.cardTitle}>AI & Machine Learning</h3>
                 <p className={styles.cardDesc}>Implementing intelligent solutions that learn and adapt to business needs.</p>
              </div>

              <div className={styles.expertiseCard}>
                 <div className={styles.techIconWrapper}><Icons.Data /></div>
                 <h3 className={styles.cardTitle}>Data Analytics & BI</h3>
                 <p className={styles.cardDesc}>Turning raw data into actionable insights for smarter decision making.</p>
              </div>

              <div className={styles.expertiseCard}>
                 <div className={styles.techIconWrapper}><Icons.Web /></div>
                 <h3 className={styles.cardTitle}>Web & Mobile App</h3>
                 <p className={styles.cardDesc}>Building scalable applications with clean system architecture and future-ready code.</p>
              </div>

              <div className={styles.expertiseCard}>
                 <div className={styles.techIconWrapper}><Icons.Design /></div>
                 <h3 className={styles.cardTitle}>UI/UX Design</h3>
                 <p className={styles.cardDesc}>Thoughtful design that balances aesthetics with functionality.</p>
              </div>
           </div>
        </div>

        {/* =========================================
            SECTION 4: APPROACH (REVERSE GRID)
           ========================================= */}
        <div className={styles.sectionWrapper}>
           <div className={styles.glassPanel}>
             <div className={styles.splitGridReverse}>
                
                {/* LEFT CONTENT */}
                <div>
                   <h2 className={styles.sectionHeader}>Our Approach</h2>
                   <p className={styles.paragraph}>
                      At Shrevia, we don’t start with tools or technologies — we start with understanding the business.
                   </p>
                   <p className={styles.paragraph}>
                      Every project begins with a deep analysis of how a business currently operates, where inefficiencies exist, and how technology can create measurable improvement. Based on this understanding, we design solutions that are not just technically sound but also strategically valuable.
                   </p>
                   
                   <div className={styles.principlesRow}>
                      <div className={styles.principleItem}>
                         <span className={styles.principleHead}>Clarity over complexity</span>
                         <span className={styles.principleSub}>Simplifying operations.</span>
                      </div>
                      <div className={styles.principleItem}>
                         <span className={styles.principleHead}>Systems over shortcuts</span>
                         <span className={styles.principleSub}>Building foundations.</span>
                      </div>
                      <div className={styles.principleItem}>
                         <span className={styles.principleHead}>Scalability</span>
                         <span className={styles.principleSub}>Future-proof growth.</span>
                      </div>
                   </div>
                   <p className={styles.paragraph} style={{marginTop: '2rem'}}>
                      This ensures that everything we build continues to deliver value as businesses grow.
                   </p>
                </div>

                {/* RIGHT VISUAL (SPINNER) */}
                <div style={{display:'flex', justifyContent:'center'}}>
                    <div className={styles.spinnerWrapper}>
                       <div className={styles.spinnerOuter}></div>
                       <div className={styles.spinnerInner}></div>
                       <div className={styles.spinnerText}>SYSTEM</div>
                       <div style={{position:'absolute'}}><Icons.System /></div>
                    </div>
                </div>

             </div>
           </div>
        </div>

        {/* =========================================
            SECTION 5: DIFFERENTIATION
           ========================================= */}
        <div className={styles.sectionWrapper}>
           <div className={styles.splitGrid}>
             
             <div className={styles.glassPanel}>
                <div style={{marginBottom:'1rem', color:'#fff'}}><Icons.Chart /></div>
                <h3 className={styles.cardTitle}>Outcomes over Features</h3>
                <p className={styles.paragraph}>
                  Most companies focus on delivering features. Shrevia focuses on delivering outcomes. We don’t believe in generic solutions or one-size-fits-all systems.
                </p>
                <p className={styles.paragraphLast}>
                  Every solution we build is custom-designed to match specific workflows, data structures, and business objectives.
                </p>
             </div>
             
             <div style={{paddingTop: '3rem'}}>
                <h2 className={styles.sectionHeader}>What Makes Shrevia Different</h2>
                <p className={styles.paragraph}>What truly sets us apart is our ability to combine:</p>
                
                <ul className={styles.featureList}>
                   <li className={styles.featureItem}>Automation logic</li>
                   <li className={styles.featureItem}>Artificial intelligence</li>
                   <li className={styles.featureItem}>Data-driven insights</li>
                   <li className={styles.featureItem}>Clean system architecture</li>
                   <li className={styles.featureItem}>Thoughtful design</li>
                </ul>
                
                <p className={styles.paragraph} style={{marginTop:'2rem'}}>
                   This allows us to create solutions that are not only powerful but also sustainable and easy to manage.
                </p>
             </div>

           </div>
        </div>

        {/* =========================================
            SECTION 6: CORE PHILOSOPHY
           ========================================= */}
        <div className={styles.philosophyWrapper}>
           <div className={styles.decoLine}></div>
           <h2 className={styles.sectionHeader} style={{fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.2em', opacity: 0.5}}>Our Core Philosophy</h2>
           <p className={styles.philosophyQuote}>
              "Technology should work quietly in the background while businesses focus on growth."
           </p>
           
           <div className={styles.tagContainer}>
              <span className={styles.tagPill}>Reduce manual work</span>
              <span className={styles.tagPill}>Improve decision-making</span>
              <span className={styles.tagPill}>Increase operational efficiency</span>
              <span className={styles.tagPill}>Enable scalability without chaos</span>
           </div>
           
           <p className={styles.paragraph} style={{marginTop: '3rem', maxWidth: '700px', marginInline: 'auto'}}>
             We believe that when systems are designed correctly, businesses can operate with fewer resources and greater impact.
           </p>
        </div>

        {/* =========================================
            SECTION 7: QUALITY & INDUSTRIES (DARK MODE)
           ========================================= */}
        <div className={styles.darkCardGrid}>
           <div className={styles.darkCard}>
              <h3 className={styles.cardTitle}>Focus on Quality & Scalability</h3>
              <p className={styles.paragraph}>
                Quality is non-negotiable at Shrevia. Every system we build is designed with:
              </p>
              <ul className={styles.featureList}>
                 <li className={styles.featureItem}>Clean and maintainable architecture</li>
                 <li className={styles.featureItem}>High performance standards</li>
                 <li className={styles.featureItem}>Security best practices</li>
                 <li className={styles.featureItem}>Scalability in mind</li>
              </ul>
              <p className={styles.paragraphLast}>
                 We ensure that solutions remain reliable even as data volumes, users, and complexity increase.
              </p>
           </div>

           <div className={styles.darkCard}>
               <h3 className={styles.cardTitle}>Industries We Serve</h3>
               <p className={styles.paragraph}>
                 Shrevia works across multiple industries, supporting businesses that rely on data, systems, and digital operations.
               </p>
               <p className={styles.paragraph}>
                 We work with:
               </p>
               <ul className={styles.featureList}>
                 <li className={styles.featureItem}>Startups building their first digital products</li>
                 <li className={styles.featureItem}>Growing businesses optimizing operations</li>
                 <li className={styles.featureItem}>Enterprises modernizing complex systems</li>
               </ul>
               <p className={styles.paragraphLast}>
                  Our solutions are adaptable, making them suitable for a wide range of use cases and industries without being limited to a single domain.
               </p>
           </div>
        </div>

        {/* =========================================
            SECTION 8: CLIENT MINDSET
           ========================================= */}
        <div className={styles.sectionWrapper} style={{marginTop: '8rem'}}>
           <div className={styles.glassPanel}>
             <div className={styles.splitGrid} style={{gap: '5rem'}}>
                <div>
                   <h3 className={styles.cardTitle}>Client-Centric Mindset</h3>
                   <p className={styles.paragraphLast}>
                      We see our clients as long-term partners, not short-term projects. Shrevia works closely with clients throughout the entire journey — from strategy and planning to execution and optimization. Clear communication, transparency, and accountability are core to how we operate. Our success is measured by how well our solutions support our clients’ growth and efficiency.
                   </p>
                </div>
                <div>
                   <h3 className={styles.cardTitle}>Innovation with Purpose</h3>
                   <p className={styles.paragraphLast}>
                      Innovation at Shrevia is always purpose-driven. We don’t adopt technology because it is trending — we adopt it because it solves real problems. Whether it’s AI, automation, analytics, or system design, every innovation we implement is aligned with practical business outcomes.
                   </p>
                </div>
             </div>
           </div>
        </div>

        {/* =========================================
            SECTION 9: VISION & MISSION
           ========================================= */}
        <div className={styles.darkCardGrid}>
            <div className={styles.glassPanel} style={{textAlign: 'center', alignItems: 'center'}}>
               <div className={styles.techIconWrapper}><Icons.Web /></div>
               <h2 className={styles.cardTitle}>Our Vision</h2>
               <p className={styles.paragraphLast}>
                  Our vision is to become a trusted technology partner for businesses looking to build intelligent digital infrastructure. We aim to help organizations move from manual, fragmented operations to smart, connected, and scalable systems that support long-term success.
               </p>
            </div>
            <div className={styles.glassPanel} style={{textAlign: 'center', alignItems: 'center'}}>
               <div className={styles.techIconWrapper}><Icons.System /></div>
               <h2 className={styles.cardTitle}>Our Mission</h2>
               <p className={styles.paragraph}>
                  Our mission is to design and deliver digital solutions that:
               </p>
               <div className={styles.tagContainer} style={{marginTop:0}}>
                  <span className={styles.tagPill}>Simplify complex operations</span>
                  <span className={styles.tagPill}>Enable smarter decisions</span>
                  <span className={styles.tagPill}>Reduce operational friction</span>
                  <span className={styles.tagPill}>Support sustainable growth</span>
               </div>
               <p className={styles.paragraphLast} style={{marginTop:'1.5rem'}}>
                  We are committed to building technology that creates real impact.
               </p>
            </div>
        </div>

        {/* =========================================
            SECTION 10: CTA FOOTER
           ========================================= */}
        <section className={styles.ctaSection}>
           <div className={styles.container}>
              <h2 className={styles.sectionHeader}>Why Businesses Trust Shrevia</h2>
              <div className={styles.tagContainer} style={{marginBottom: '3rem'}}>
                 <span className={styles.tagPill}>Think in systems, not features</span>
                 <span className={styles.tagPill}>Build custom, business-aligned solutions</span>
                 <span className={styles.tagPill}>Combine strategy with execution</span>
                 <span className={styles.tagPill}>Focus on long-term value</span>
              </div>
              <p className={styles.paragraph} style={{maxWidth:'600px', margin:'0 auto'}}>
                 We don’t just deliver projects — we deliver digital foundations.
              </p>

              <div style={{marginTop: '10rem'}}>
                 <h2 className={styles.ctaTitle}>Let’s Build the Future Together</h2>
                 <p className={styles.ctaDesc}>
                    Shrevia is more than a technology company — it is a partner in digital transformation.
                 </p>
                 <p className={styles.ctaDesc}>
                    If your business is looking to move faster, work smarter, and scale efficiently, Shrevia is ready to help you build systems that support your vision.
                 </p>
                 <div className={styles.brandSignature}>
                    Shrevia — Building Intelligent Digital Systems for the Future of Business.
                 </div>
              </div>
           </div>
        </section>

      </div>
    </div>
  );
};

export default AboutPage;