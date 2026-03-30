import React from 'react';
import styles from './mobileapp.module.css';
import Link from 'next/link'

import { 
  Smartphone, Tablet, Monitor, Layers, Zap, ShieldCheck, 
  Rocket, Code2, Globe, Database, Cpu, Fingerprint, 
  Activity, ArrowUpRight, Gem, MousePointer2,
  LayoutGrid, Infinity, Command
} from 'lucide-react';

// Helper components for icons to keep main code clean
const BriefcaseIcon = (props: any) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>;
const ShoppingCartIcon = (props: any) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>;

const MobileAppService = () => {
  return (
    <div className={styles.pageWrapper}>
      {/* Background Ambience - Preserving User's Theme */}
      <div className={styles.bgGlassyClean}></div>
      <div className={styles.noiseOverlay}></div>
      <div className={styles.ambientGlowPrimary}></div>
      <div className={styles.ambientGlowSecondary}></div>
      <div className={styles.gridPattern}></div>

      <div className={styles.mainContainer}>
        
        {/* --- HERO SECTION --- */}
        <section className={styles.heroSection}>
          <div className={styles.heroTopTag}>
            <span className={styles.pulsingDot}></span>
            Shrevia Mobile Engineering
          </div>
          
          <h1 className={styles.heroTitle}>
            <span className={styles.dimText}>We Architect</span><br />
            Digital Dominance.
          </h1>
          
          <div className={styles.heroSplit}>
            <p className={styles.heroDescription}>
              Mobile applications are no longer optional. They are the 
              <span className={styles.highlight}> most powerful tools </span> 
              to scale operations and build long-term engagement. At Shrevia, we engineer 
              performance-driven mobile solutions for startups and enterprises.
            </p>
            <div className={styles.heroStats}>
               <div className={styles.statItem}>
                 <Zap size={18} className={styles.iconGold}/>
                 <span>High Performance</span>
               </div>
               <div className={styles.statItem}>
                 <ShieldCheck size={18} className={styles.iconBlue}/>
                 <span>Bank-Grade Security</span>
               </div>
            </div>
          </div>
        </section>

        {/* --- VISUAL DIVIDER --- */}
        <div className={styles.dividerLine}>
           <div className={styles.dividerIcon}><Command size={16} /></div>
        </div>

        {/* --- WHY MATTERS (BENTO GRID) --- */}
        <section className={styles.sectionBlock}>
          <div className={styles.gridHeader}>
             <h2 className={styles.sectionHeading}>The Mobile Advantage</h2>
             <p className={styles.sectionSub}>Why businesses switch to mobile-first strategies.</p>
          </div>

          <div className={styles.bentoGrid}>
            {/* Big Card */}
            <div className={`${styles.glassCard} ${styles.cardLarge}`}>
              <div className={styles.cardGlow}></div>
              <Activity size={36} className={styles.cardIconMain} />
              <h3>Direct User Connection</h3>
              <p>Unlike websites, apps offer deeper engagement. A well-built mobile app increases customer retention and opens new revenue channels tailored to user behavior.</p>
              <div className={styles.techBadge}>Retention Booster</div>
            </div>

            {/* Tall Card */}
            <div className={`${styles.glassCard} ${styles.cardTall}`}>
              <div className={styles.iconStack}>
                 <Layers size={24} />
                 <Fingerprint size={24} />
                 <Database size={24} />
              </div>
              <h3>Why Shrevia?</h3>
              <p>Most apps fail due to weak architecture. We follow a strategy-first approach.</p>
              <ul className={styles.checkList}>
                <li><Gem size={14} className={styles.listIcon}/> Clean Architecture</li>
                <li><Zap size={14} className={styles.listIcon}/> 60fps Smooth UX</li>
                <li><ShieldCheck size={14} className={styles.listIcon}/> Strong Security</li>
                <li><Infinity size={14} className={styles.listIcon}/> Long-term Scale</li>
              </ul>
            </div>

            {/* Wide Card */}
            <div className={`${styles.glassCard} ${styles.cardWide}`}>
              <div className={styles.cardHeaderRow}>
                <h3>Business Driven Logic</h3>
                <MousePointer2 size={22} className={styles.cursorIcon}/>
              </div>
              <p>We don’t build apps just to exist on app stores. We build applications that solve real problems, improve efficiency, and support scalability.</p>
            </div>
          </div>
        </section>

        {/* --- PLATFORM PILLARS (Vertical Monoliths) --- */}
        <section className={styles.sectionBlock}>
           <h2 className={styles.sectionHeading}>Core Ecosystems</h2>
           <div className={styles.pillarGrid}>
              
              {/* Android */}
              <div className={styles.pillarCard}>
                 <div className={styles.pillarGlow}></div>
                 <div className={styles.pillarIcon}><Smartphone size={32} /></div>
                 <div className={styles.pillarContent}>
                    <h3>Android <br/>Development</h3>
                    <p>Dominating the global market with custom Android solutions.</p>
                    <div className={styles.tagsContainer}>
                       <span>Fast & Responsive</span>
                       <span>Device Compatible</span>
                       <span>Optimized Core</span>
                    </div>
                 </div>
                 <div className={styles.pillarBgText}>APK</div>
              </div>

              {/* iOS */}
              <div className={styles.pillarCard}>
                 <div className={styles.pillarGlow}></div>
                 <div className={styles.pillarIcon}><Code2 size={32} /></div>
                 <div className={styles.pillarContent}>
                    <h3>iOS <br/>Development</h3>
                    <p>Premium standards for performance-driven businesses.</p>
                    <div className={styles.tagsContainer}>
                       <span>Intuitive UX</span>
                       <span>High Security</span>
                       <span>Clean Code</span>
                    </div>
                 </div>
                 <div className={styles.pillarBgText}>IOS</div>
              </div>

              {/* Cross Platform */}
              <div className={styles.pillarCard}>
                 <div className={styles.pillarGlow}></div>
                 <div className={styles.pillarIcon}><Globe size={32} /></div>
                 <div className={styles.pillarContent}>
                    <h3>Cross-Platform <br/>Solutions</h3>
                    <p>Faster time-to-market with a single robust codebase.</p>
                    <div className={styles.tagsContainer}>
                       <span>Consistent UI</span>
                       <span>Cost Efficient</span>
                       <span>React Native / Flutter</span>
                    </div>
                 </div>
                 <div className={styles.pillarBgText}>WEB</div>
              </div>

           </div>
        </section>

        {/* --- SPECIALIZED SOLUTIONS (Interactive Rows) --- */}
        <section className={styles.sectionBlock}>
          <div className={styles.stickyHeader}>
            <h2 className={styles.sectionHeading}>Specialized Engineering</h2>
            <p className={styles.sectionSub}>Tailored logic for complex needs.</p>
          </div>

          <div className={styles.featureList}>
             
             <div className={styles.featureRow}>
                <div className={styles.featureIconBox}><LayoutGrid size={22}/></div>
                <div className={styles.featureInfo}>
                   <h3>Custom Mobile App Development</h3>
                   <p>Building from scratch based on specific workflows. Includes Custom UI/UX, API connectivity, and role-based access.</p>
                </div>
                <div className={styles.arrowBox}><ArrowUpRight size={18}/></div>
             </div>

             <div className={styles.featureRow}>
                <div className={styles.featureIconBox}><Rocket size={22}/></div>
                <div className={styles.featureInfo}>
                   <h3>Startup App Development</h3>
                   <p>Helping founders turn ideas into products. Focused on MVP development, scalability, and feature prioritization.</p>
                </div>
                <div className={styles.arrowBox}><ArrowUpRight size={18}/></div>
             </div>

             <div className={styles.featureRow}>
                <div className={styles.featureIconBox}><BriefcaseIcon size={22}/></div>
                <div className={styles.featureInfo}>
                   <h3>Enterprise Solutions</h3>
                   <p>For large-scale operations. Supporting internal workflows, employee management, and secure data handling.</p>
                </div>
                <div className={styles.arrowBox}><ArrowUpRight size={18}/></div>
             </div>

             <div className={styles.featureRow}>
                <div className={styles.featureIconBox}><ShoppingCartIcon size={22}/></div>
                <div className={styles.featureInfo}>
                   <h3>E-Commerce Applications</h3>
                   <p>Seamless shopping experiences. Product catalogs, secure payments, and conversion-focused design.</p>
                </div>
                <div className={styles.arrowBox}><ArrowUpRight size={18}/></div>
             </div>

          </div>
        </section>

        {/* --- TECH SPECS (Grid of Details) --- */}
        <section className={styles.gridDetails}>
           <div className={styles.detailBox}>
              <Monitor size={28} className={styles.detailIcon}/>
              <h4>UI/UX Design</h4>
              <p>Simple navigation, clear interactions, and mobile-first usability.</p>
           </div>
           <div className={styles.detailBox}>
              <Database size={28} className={styles.detailIcon}/>
              <h4>Backend & API</h4>
              <p>Scalable storage, processing, and complex 3rd-party integrations.</p>
           </div>
           <div className={styles.detailBox}>
              <ShieldCheck size={28} className={styles.detailIcon}/>
              <h4>Secure Core</h4>
              <p>Encrypted data handling and protection against vulnerabilities.</p>
           </div>
           <div className={styles.detailBox}>
              <Cpu size={28} className={styles.detailIcon}/>
              <h4>Scalability</h4>
              <p>Optimized to handle increasing users without performance lag.</p>
           </div>
        </section>

        {/* --- PROCESS & CTA --- */}
        <section className={styles.finalZone}>
           
           <div className={styles.processStrip}>
              <div className={styles.processItem}>Requirement</div>
              <div className={styles.processLine}></div>
              <div className={styles.processItem}>UI/UX</div>
              <div className={styles.processLine}></div>
              <div className={styles.processItem}>Dev</div>
              <div className={styles.processLine}></div>
              <div className={styles.processItem}>Test</div>
              <div className={styles.processLine}></div>
              <div className={styles.processItem}>Launch</div>
           </div>

           <div className={styles.ctaContainer}>
              <div className={styles.ctaGlow}></div>
              <div className={styles.ctaContent}>
                 <h2 className={styles.ctaTitle}>Ready to Scale?</h2>
                 <p className={styles.ctaDesc}>
                    Clients trust Shrevia for professional-quality apps and scalable architecture. 
                    We don’t just build apps — we build long-term digital assets.
                 </p>
                 <div className={styles.brandBadge}>
                  <Link href="/contact">
                    <span>Shrevia Mobile</span>
                  </Link>
                 </div>
              </div>
           </div>

        </section>

      </div>
    </div>
  );
};

export default MobileAppService;