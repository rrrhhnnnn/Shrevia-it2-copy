import React from 'react';
import Link from 'next/link';
import styles from './webapp.module.css';
import { 
  ShieldCheck, 
  Zap, 
  Database, 
  Layers, 
  Code2, 
  Smartphone, 
  Globe, 
  Cpu, 
  Server, 
  ArrowRight,
  Terminal,
  Activity
} from 'lucide-react';

const ShreviaWebAppPage = () => {
  return (
    <div className={styles.pageMasterWrapper}>
      
      {/* --- RULE #1: STRICT BACKGROUND (NO BLOBS/OBJECTS) --- */}
      <div className={styles.bgGlassyClean} />
      
      {/* Subtle Grid Pattern (Optional: transparency very low for texture) */}
      <div className={styles.gridOverlayPattern} />

      {/* --- SECTION 1: THE HERO --- */}
      <section className={styles.heroSection}>
        <div className={styles.heroContainer}>
          
          <div className={`${styles.heroBadgeWrapper} ${styles.fadeInDown}`}>
            <div className={styles.badgeGlow} />
            <span className={styles.heroBadgeText}>SHREVIA DIGITAL ECOSYSTEM</span>
          </div>

          <h1 className={`${styles.heroTitle} ${styles.fadeInUp}`}>
            <span className={styles.titleRowTop}>Web App Development</span>
            <span className={styles.titleRowBottom}>Redefined.</span>
          </h1>

          <div className={`${styles.heroDescriptionBox} ${styles.fadeInUpDelay}`}>
            <div className={styles.glassShine} />
            <p className={styles.heroLeadText}>
              To thrive in the digital ecosystem, businesses need more than just a website; 
              they need a powerful <strong>Web Application</strong>. We make automation, user management, 
              and data handling seamless.
            </p>
            <div className={styles.separatorGradient} />
            <div className={styles.techStackRow}>
              <div className={styles.techIconItem}><Code2 size={20} /> <span>Next.js</span></div>
              <div className={styles.techIconItem}><Database size={20} /> <span>PostgreSQL</span></div>
              <div className={styles.techIconItem}><ShieldCheck size={20} /> <span>Auth0</span></div>
              <div className={styles.techIconItem}><Zap size={20} /> <span>Redis</span></div>
            </div>
          </div>

        </div>
      </section>


      {/* --- SECTION 2: DEFINITION (HUD Style) --- */}
      <section className={styles.definitionSection}>
        <div className={styles.container}>
          
          <div className={styles.sectionHeaderCentered}>
            <h2 className={styles.sectionTitle}>What is a Web Application?</h2>
            <p className={styles.sectionSubtitle}>It’s not just a site. It’s a functional digital engine.</p>
          </div>

          <div className={styles.hudGrid}>
            
            {/* Main HUD Box */}
            <div className={styles.hudMainBox}>
              <div className={styles.hudContent}>
                <div className={styles.hudHeader}>
                  <Activity size={28} className={styles.accentIcon} />
                  <h3>The Digital System</h3>
                </div>
                <p>
                  Web apps empower users to interact, manage data, and complete complex workflows. 
                  Unlike static sites, these are core business tools.
                </p>
                {/* Visual Fake Code/Terminal to fill space */}
                <div className={styles.codeSnippetVisual}>
                  <div className={styles.codeLine}><span className={styles.codeKeyword}>const</span> <span className={styles.codeVar}>App</span> = <span className={styles.codeFunc}>initCore()</span>;</div>
                  <div className={styles.codeLine}><span className={styles.codeKeyword}>await</span> <span className={styles.codeVar}>System</span>.<span className={styles.codeFunc}>connectDB()</span>;</div>
                  <div className={styles.codeLine}><span className={styles.codeComment}>// System Online & Secure</span></div>
                </div>
              </div>
            </div>

            {/* Modules */}
            <div className={styles.hudModules}>
              <div className={styles.moduleCard}>
                <ShieldCheck size={24} className={styles.moduleIcon} />
                <div className={styles.moduleText}>
                  <strong>User Authentication</strong>
                  <span>Secure Login & Roles</span>
                </div>
              </div>
              <div className={styles.moduleCard}>
                <Database size={24} className={styles.moduleIcon} />
                <div className={styles.moduleText}>
                  <strong>Complex Databases</strong>
                  <span>Real-time Data Sync</span>
                </div>
              </div>
              <div className={styles.moduleCard}>
                <Globe size={24} className={styles.moduleIcon} />
                <div className={styles.moduleText}>
                  <strong>API Integrations</strong>
                  <span>Third-party Connectivity</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* --- SECTION 3: WHY SHREVIA (Bento Grid - FIXED EMPTY CARD) --- */}
      <section className={styles.whySection}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitleLeft}>Why Choose Shrevia?</h2>
          
          <div className={styles.bentoGridWrapper}>
            
            {/* Large Card - Now filled with visual content */}
            <div className={`${styles.bentoCard} ${styles.cardLarge}`}>
              <div className={styles.cardHeader}>
                <Layers size={32} className={styles.cardIconMain} />
                <h3>Future-Proof Engineering</h3>
              </div>
              
              <p className={styles.largeCardText}>
                We build apps that don't fail even when traffic increases. 
                Scalability is our core principle. No shortcuts, just pure engineering.
              </p>

              {/* Visual Element to fill the card */}
              <div className={styles.cardVisualGraph}>
                <div className={styles.graphBar} style={{height: '40%'}}></div>
                <div className={styles.graphBar} style={{height: '60%'}}></div>
                <div className={styles.graphBar} style={{height: '35%'}}></div>
                <div className={styles.graphBar} style={{height: '80%'}}></div>
                <div className={styles.graphBar} style={{height: '50%'}}></div>
                <div className={styles.graphBar} style={{height: '90%'}}></div>
                <div className={styles.graphLabel}>Scalability Metric</div>
              </div>

              <div className={styles.techTagRow}>
                <span className={styles.techTag}>Scalable</span>
                <span className={styles.techTag}>Robust</span>
                <span className={styles.techTag}>Maintainable</span>
              </div>
            </div>

            {/* Right Stack */}
            <div className={styles.bentoRightStack}>
              <div className={styles.bentoCard}>
                <Zap size={24} className={styles.cardIconSmall} />
                <h3>High Performance</h3>
                <p>Speed optimization under heavy load. Every line of code is efficient.</p>
              </div>

              <div className={styles.bentoCard}>
                <ShieldCheck size={24} className={styles.cardIconSmall} />
                <h3>Security First</h3>
                <p>Data protection practices to prevent breaches from day one.</p>
              </div>

              <div className={styles.bentoCard}>
                <Smartphone size={24} className={styles.cardIconSmall} />
                <h3>Seamless UX</h3>
                <p>Smooth user journeys and intuitive interfaces for higher retention.</p>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* --- SECTION 4: SERVICES (Stacked & Detailed) --- */}
      <section className={styles.servicesSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeaderWithLine}>
            <h2>Our Expertise</h2>
            <div className={styles.headerLine} />
          </div>

          <div className={styles.servicesStack}>
            
            {/* Service 01 */}
            <div className={styles.serviceRow}>
              <div className={styles.serviceNumber}>01</div>
              <div className={styles.serviceContent}>
                <div className={styles.serviceTitleRow}>
                  <Terminal size={28} />
                  <h3 className={styles.serviceTitle}>Custom Web App Development</h3>
                </div>
                <p className={styles.serviceDesc}>
                  Every business is different. We design custom solutions tailored to your workflow 
                  so there are no limitations.
                </p>
                <ul className={styles.serviceList}>
                  <li><ArrowRight size={14} /> Custom UI/UX Design</li>
                  <li><ArrowRight size={14} /> Tailored Backend Logic</li>
                  <li><ArrowRight size={14} /> Role-based Access Control</li>
                </ul>
              </div>
            </div>

            {/* Service 02 */}
            <div className={styles.serviceRow}>
              <div className={styles.serviceNumber}>02</div>
              <div className={styles.serviceContent}>
                <div className={styles.serviceTitleRow}>
                  <Server size={28} />
                  <h3 className={styles.serviceTitle}>SaaS Web Application</h3>
                </div>
                <p className={styles.serviceDesc}>
                  Subscription-based platforms for startups. We ensure your SaaS is stable, 
                  secure, and ready for real users.
                </p>
                <ul className={styles.serviceList}>
                  <li><ArrowRight size={14} /> User Onboarding & Auth</li>
                  <li><ArrowRight size={14} /> Subscription & Billing</li>
                  <li><ArrowRight size={14} /> Admin Dashboards</li>
                </ul>
              </div>
            </div>

            {/* Service 03 */}
            <div className={styles.serviceRow}>
              <div className={styles.serviceNumber}>03</div>
              <div className={styles.serviceContent}>
                <div className={styles.serviceTitleRow}>
                  <Cpu size={28} />
                  <h3 className={styles.serviceTitle}>Enterprise Solutions</h3>
                </div>
                <p className={styles.serviceDesc}>
                  Reliability is critical for large-scale businesses. We build applications that handle 
                  complex operations and massive data.
                </p>
                <ul className={styles.serviceList}>
                  <li><ArrowRight size={14} /> CRM & ERP Systems</li>
                  <li><ArrowRight size={14} /> Internal Business Tools</li>
                  <li><ArrowRight size={14} /> Analytics Dashboards</li>
                </ul>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* --- SECTION 6: PROCESS --- */}
      <section className={styles.processSection}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Development Process</h2>
          
          <div className={styles.processStepsWrapper}>
            <div className={styles.processLine} />

            <div className={styles.stepItem}>
              <div className={styles.stepDotGlow} />
              <div className={styles.stepText}>
                <h5>Analysis</h5>
                <p>Requirement Gathering</p>
              </div>
            </div>
            
             <div className={styles.stepItem}>
              <div className={styles.stepDotGlow} />
              <div className={styles.stepText}>
                <h5>Architecture</h5>
                <p>System Design</p>
              </div>
            </div>

             <div className={styles.stepItem}>
              <div className={styles.stepDotGlow} />
              <div className={styles.stepText}>
                <h5>Development</h5>
                <p>Core Coding</p>
              </div>
            </div>

             <div className={styles.stepItem}>
              <div className={styles.stepDotGlow} />
              <div className={styles.stepText}>
                <h5>Deployment</h5>
                <p>Live & Support</p>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* --- SECTION 7: CTA --- */}
      <section className={styles.ctaSection}>
        <div className={styles.container}>
          <div className={styles.ctaCard}>
            <div className={styles.ctaCardGlowEffect} />
            
            <h2 className={styles.ctaTitle}>Ready to Upgrade?</h2>
            <p className={styles.ctaText}>
              If you are looking for a custom web app, Shrevia is ready to build a 
              tailored solution specifically for your business.
            </p>
            <Link href="/contact">
            <button className={styles.ctaButton}>
              <span>Get Started</span>
              <div className={styles.ctaBtnGlow} />
            </button>
            </Link>

            <div className={styles.ctaTaglineWrapper}>
              <span className={styles.ctaSmallText}>Shrevia — Performance. Scale. Growth.</span>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
};

export default ShreviaWebAppPage;