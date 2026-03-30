import React from 'react';
import styles from './ui-uxdesign.module.css';
import Link from 'next/link';
import { 
  Palette, Layout, Search, PenTool, Layers, Monitor, 
  Smartphone, TrendingUp, Grid, RefreshCw, Accessibility, 
  ShieldCheck, CheckCircle2, Sparkles, MoveRight
} from 'lucide-react';

const ServicePage = () => {
  return (
    <div className={styles.mainWrapper}>
      <div className={styles.bgGlassyClean}></div>
      
      <div className={styles.contentContainer}>
        
        {/* HERO SECTION: Ultra Clean */}
        <section className={styles.heroSection}>
          <div className={styles.heroBadge}>
            <span className={styles.pulseDot}></span>
            Shrevia Design Studio
          </div>
          <h1 className={styles.heroTitle}>
            UI/UX Design Services <br />
            <span className={styles.textGradient}>by Shrevia</span>
          </h1>
          <p className={styles.heroSubtitle}>
            Design That Converts Users into Customers
          </p>
        </section>

        {/* NEW DESIGN: Split Editorial Layout (No Box) */}
        <section className={styles.introLayout}>
          <div className={styles.introTextColumn}>
            <p>
              In the digital world, design is not just about how something looks — it is about how it works, how it feels, and how effectively it guides users toward action. At Shrevia, we provide professional UI/UX design services that focus on usability, clarity, and conversion. Our goal is to design digital experiences that users understand instantly and enjoy using repeatedly.
            </p>
          </div>
          
          {/* Glowing Vertical Divider */}
          <div className={styles.introVerticalLine}></div>
          
          <div className={styles.introTextColumn}>
             <p>
              We create user-centric UI/UX designs for websites, web applications, mobile apps, SaaS platforms, and enterprise systems. Every design decision is driven by user behavior, business goals, and real-world usability.
            </p>
          </div>
        </section>

        {/* DEFINITION SECTION: Large Integrated Glass Pane */}
        <section className={styles.sectionLargePane}>
          <div className={styles.glassPane}>
            <div className={styles.paneHeader}>
              <h2>What UI/UX Design Means at Shrevia</h2>
              <p>UI (User Interface) and UX (User Experience) are often confused, but at Shrevia, both are treated as equally critical parts of a single system.</p>
            </div>
            
            <div className={styles.dualGrid}>
              <div className={styles.dualCard}>
                <div className={styles.iconGlow}><Palette size={32} /></div>
                <h3>UI (User Interface)</h3>
                <p>UI focuses on visual design, layout, typography, colors, and interaction elements.</p>
              </div>
              <div className={styles.verticalLine}></div>
              <div className={styles.dualCard}>
                <div className={styles.iconGlow}><Layout size={32} /></div>
                <h3>UX (User Experience)</h3>
                <p>UX focuses on user flow, usability, logic, accessibility, and overall experience.</p>
              </div>
            </div>
            
            <div className={styles.bottomHighlight}>
              <Sparkles className={styles.smallSparkle} size={16} />
              <p>We design interfaces that are visually clean and experiences that are intuitive, frictionless, and purpose-driven. Our designs don’t just look good — they work efficiently.</p>
            </div>
          </div>
        </section>

        {/* IMPACT SECTION: Minimalist Row (No Boxes) */}
        <section className={styles.sectionImpact}>
          <div className={styles.impactContent}>
            <h2>Why UI/UX Design is Critical for Business Growth</h2>
            <p className={styles.impactLead}>
              A poorly designed interface increases bounce rates, reduces engagement, and kills conversions. Even the best software or application fails if users find it confusing or frustrating.
            </p>
            
            <div className={styles.statsRow}>
              {["Improve user engagement", "Increase conversion rates", "Reduce user drop-offs", "Build trust and credibility", "Improve product adoption"].map((item, index) => (
                <div key={index} className={styles.statItem}>
                  <CheckCircle2 size={20} className={styles.checkIcon} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <p className={styles.impactFooter}>At Shrevia, we design experiences that guide users naturally toward desired actions.</p>
          </div>
        </section>

        {/* SERVICES SECTION: Reduced to 4 Major Blocks instead of 12 Cards */}
        <section className={styles.sectionServices}>
          <h2 className={styles.sectionHeading}>UI/UX Design Services We Offer</h2>
          <p className={styles.sectionSubHeading}>Shrevia provides end-to-end UI/UX design services, covering every stage of the design lifecycle.</p>
          
          <div className={styles.megaGrid}>
            
            {/* BLOCK 1: Core Interface Design */}
            <div className={styles.megaCard}>
              <div className={styles.cardHeader}>
                <h3>Core Interface Design</h3>
                <p>Crafting clean, modern, and visually consistent interfaces.</p>
              </div>
              <div className={styles.cardBodyList}>
                <div className={styles.serviceRow}>
                  <div className={styles.iconBox}><Palette /></div>
                  <div>
                    <h4>UI Design Services</h4>
                    <p>Website UI, Web Apps, Mobile Apps, SaaS Platforms, Dashboards.</p>
                  </div>
                </div>
                <div className={styles.serviceRow}>
                  <div className={styles.iconBox}><Smartphone /></div>
                  <div>
                    <h4>Mobile App UI/UX</h4>
                    <p>Thumb-friendly navigation, reduced cognitive load, natural feel on small screens.</p>
                  </div>
                </div>
                <div className={styles.serviceRow}>
                  <div className={styles.iconBox}><Monitor /></div>
                  <div>
                    <h4>Web & SaaS Platforms</h4>
                    <p>Logical feature placement, scalable UX architecture for complex operations.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* BLOCK 2: Strategic UX & Research */}
            <div className={styles.megaCard}>
              <div className={styles.cardHeader}>
                <h3>Strategic Experience & Research</h3>
                <p>Ensuring users reach their goals quickly without confusion.</p>
              </div>
              <div className={styles.cardBodyList}>
                <div className={styles.serviceRow}>
                  <div className={styles.iconBox}><Layout /></div>
                  <div>
                    <h4>UX Design Services</h4>
                    <p>User flows, Information Architecture, Interaction Design, Usability Optimization.</p>
                  </div>
                </div>
                <div className={styles.serviceRow}>
                  <div className={styles.iconBox}><Search /></div>
                  <div>
                    <h4>User Research & Discovery</h4>
                    <p>Identify real needs, reduce assumptions, build data-driven designs.</p>
                  </div>
                </div>
                <div className={styles.serviceRow}>
                  <div className={styles.iconBox}><TrendingUp /></div>
                  <div>
                    <h4>Conversion Optimization</h4>
                    <p>Optimizing CTAs, page hierarchy, and decision paths to drive results.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* BLOCK 3: The Design Lifecycle (Merged) */}
            <div className={`${styles.megaCard} ${styles.fullWidthCard}`}>
              <div className={styles.cardHeaderCenter}>
                <h3>Prototyping & Systems</h3>
                <p>From skeleton to pixel-perfect reality.</p>
              </div>
              <div className={styles.gridThree}>
                <div className={styles.subItem}>
                  <PenTool className={styles.subIcon} />
                  <h4>Wireframing</h4>
                  <p>Validate flows and test structure before visual design to reduce risk.</p>
                </div>
                <div className={styles.subItem}>
                  <Layers className={styles.subIcon} />
                  <h4>High-Fidelity Prototyping</h4>
                  <p>Pixel-perfect screens and interactive prototypes for clear visualization.</p>
                </div>
                <div className={styles.subItem}>
                  <Grid className={styles.subIcon} />
                  <h4>Design Systems</h4>
                  <p>Reusable components and guidelines to maintain consistency at scale.</p>
                </div>
              </div>
            </div>

             {/* BLOCK 4: Audits & Specialized (Merged) */}
             <div className={`${styles.megaCard} ${styles.fullWidthCard}`}>
              <div className={styles.gridThree}>
                 <div className={styles.subItem}>
                  <RefreshCw className={styles.subIcon} />
                  <h4>UX Audits & Redesign</h4>
                  <p>Analyze behavior and fix conversion bottlenecks in underperforming products.</p>
                </div>
                <div className={styles.subItem}>
                  <Accessibility className={styles.subIcon} />
                  <h4>Accessibility</h4>
                  <p>Inclusive design ensuring interfaces are usable by everyone.</p>
                </div>
                <div className={styles.subItem}>
                  <ShieldCheck className={styles.subIcon} />
                  <h4>Branding & Trust</h4>
                  <p>Aligning UI with brand identity to build credibility.</p>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* PROCESS SECTION: Connected Timeline */}
        <section className={styles.sectionProcess}>
          <h2 className={styles.sectionHeading}>Our UI/UX Design Process</h2>
          <p className={styles.sectionSubHeading}>Shrevia follows a structured UI/UX design process:</p>
          
          <div className={styles.timelineContainer}>
            <div className={styles.timelineLine}></div> {/* The Connector Line */}
            
            {[
              "Research and discovery",
              "UX strategy and user flows",
              "Wireframing",
              "UI design and prototyping",
              "Feedback and refinement",
              "Design handoff for development"
            ].map((step, index) => (
              <div key={index} className={styles.timelineStep}>
                <div className={styles.stepCircle}>
                  <span className={styles.stepNumber}>{index + 1}</span>
                </div>
                <p className={styles.stepText}>{step}</p>
              </div>
            ))}
          </div>
          <p className={styles.processFooter}>This ensures clarity, quality, and efficiency at every stage.</p>
        </section>

        {/* AUDIENCE & CTA */}
        <section className={styles.sectionFinal}>
          <div className={styles.finalGlass}>
            <div className={styles.audienceBox}>
              <h3>Who Needs UI/UX Design Services?</h3>
              <div className={styles.tagsWrapper}>
                <span>Startups</span>
                <span>SaaS Companies</span>
                <span>Enterprises</span>
                <span>Mobile App Businesses</span>
                <span>Digital Platforms</span>
              </div>
              <p className={styles.subText}>If your product has users, UI/UX design is essential.</p>
            </div>
            
            <div className={styles.whyUsBox}>
              <h3>Why Choose Shrevia?</h3>
              <ul>
                <li>Design for users and business goals</li>
                <li>Combine strategy with creativity</li>
                <li>Focus on usability and conversion</li>
                <li>Deliver scalable design systems</li>
              </ul>
            </div>
          </div>

          <div className={styles.ctaBox}>
            <h2>Let’s Design Better Experiences</h2>
            <p>
              From websites and mobile apps to complex SaaS platforms, we design experiences that are intuitive, scalable, and conversion-focused.
            </p>
            <Link href="/contact">
            <button className={styles.premiumBtn}>
              Start Your Project <MoveRight size={20} />
            </button>
            </Link>
            <span className={styles.brandSignature}>Shrevia — UI/UX Design That Turns Ideas into Powerful Digital Experiences.</span>
          </div>
        </section>

      </div>
    </div>
  );
};

export default ServicePage;