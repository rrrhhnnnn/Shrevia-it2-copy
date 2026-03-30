import React from 'react';
import styles from './dataanalytics.module.css';
import Link from 'next/link';
import { 
  BarChart2, 
  PieChart, 
  Database, 
  Layers, 
  FileText, 
  TrendingUp, 
  ShieldCheck, 
  Activity, 
  Cpu,
  ArrowRightCircle,
  Check,
  Zap
} from 'lucide-react';

const DataAnalytics = () => {
  return (
    <div className={styles.masterContainer}>
      {/* Background Layer - Strict Rule Compliance */}
      <div className={styles.bgGlassyClean}></div>
      
      {/* NOISE & LIGHTING REMOVED AS REQUESTED */}

      <div className={styles.contentFrame}>
        
        {/* HERO SECTION */}
        <section className={styles.heroSection}>
          <div className={styles.heroBadge}>
            <span className={styles.badgeDot}></span>
            Business Intelligence
          </div>
          
          <h1 className={styles.heroTitle}>
            Data Analytics <br />
            <span className={styles.heroSubtitleBlock}>Services by Shrevia</span>
          </h1>
          
          <div className={styles.heroSeparator}>
            <div className={styles.separatorLine}></div>
          </div>
          
          <h2 className={styles.heroTagline}>Transforming Raw Data into Clear Business Intelligence</h2>
          
          <div className={styles.glassSlab}>
            <p className={styles.heroText}>
              In today’s digital economy, data is not just information — it is the foundation of smart decision-making. 
              Businesses generate massive amounts of data every day, but without proper analytics, that data remains unused and ineffective. 
              At <strong className={styles.textHighlight}>Shrevia</strong>, we provide professional data analytics services that convert raw data into meaningful insights, 
              actionable reports, and intelligent dashboards that support growth and strategic decisions.
            </p>
            <div className={styles.dividerSubtle}></div>
            <p className={styles.heroText}>
              Our data analytics solutions are designed for scale, accuracy, and clarity. From Power BI and Tableau dashboards to automated 
              reporting systems and data pipelines, we help businesses understand what is happening, why it is happening, and what to do next.
            </p>
          </div>
        </section>

        {/* PHILOSOPHY */}
        <section className={styles.sectionBlock}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionNumber}>01</span>
            <div className={styles.headerTextWrapper}>
              <h3>What Data Analytics Means at Shrevia</h3>
            </div>
          </div>
          
          <div className={styles.bentoContainer}>
            <div className={styles.bentoLarge}>
              <p className={styles.leadText}>
                Data analytics at Shrevia is not about charts alone. It is about building a complete analytics ecosystem where data flows smoothly 
                from multiple sources, gets cleaned and processed correctly, and is presented in a way that decision-makers can understand instantly.
              </p>
              <p className={styles.subText}>
                Our analytics systems are built to support real business decisions, not just technical metrics.
              </p>
            </div>
            <div className={styles.bentoList}>
              <div className={styles.checkItem}><div className={styles.iconCircle}><Check size={14} /></div> Data accuracy</div>
              <div className={styles.checkItem}><div className={styles.iconCircle}><Check size={14} /></div> Data consistency</div>
              <div className={styles.checkItem}><div className={styles.iconCircle}><Check size={14} /></div> Business relevance</div>
              <div className={styles.checkItem}><div className={styles.iconCircle}><Check size={14} /></div> Clear visualization</div>
              <div className={styles.checkItem}><div className={styles.iconCircle}><Check size={14} /></div> Reliable reporting</div>
            </div>
          </div>
        </section>

        {/* PLATFORMS */}
        <section className={styles.sectionBlock}>
           <div className={styles.sectionHeader}>
            <span className={styles.sectionNumber}>02</span>
            <div className={styles.headerTextWrapper}>
              <h3>Core Platforms</h3>
            </div>
          </div>

          {/* Power BI */}
          <div className={styles.cinematicCard}>
            <div className={styles.cardContentWrapper}>
              <div className={styles.cardIconBox}>
                <BarChart2 size={42} strokeWidth={1} className={styles.reactiveIcon} />
              </div>
              <div className={styles.cardContent}>
                <h4>Power BI Analytics Solutions</h4>
                <p>
                  Power BI is one of the most powerful business intelligence tools when implemented correctly. Shrevia provides Power BI analytics services that help organizations visualize data clearly and interactively.
                </p>
                <div className={styles.pillGrid}>
                  <span className={styles.pill}>Combine multiple sources</span>
                  <span className={styles.pill}>Real-time insights</span>
                  <span className={styles.pill}>Drill-down analysis</span>
                  <span className={styles.pill}>Executive reporting</span>
                </div>
                <p className={styles.metaText}>
                  Our Power BI solutions are designed to be user-friendly, fast, and scalable, making them ideal for management teams, analysts, and business owners.
                </p>
              </div>
            </div>
          </div>

          {/* Tableau */}
          <div className={styles.cinematicCard}>
            <div className={styles.cardContentWrapper}>
              <div className={styles.cardIconBox}>
                <PieChart size={42} strokeWidth={1} className={styles.reactiveIcon} />
              </div>
              <div className={styles.cardContent}>
                <h4>Tableau Analytics & Visualization</h4>
                <p>
                  Tableau is widely used for advanced data visualization and exploratory analytics. Shrevia offers Tableau development services that transform complex datasets into clear and insightful visual stories.
                </p>
                <div className={styles.pillGrid}>
                  <span className={styles.pill}>Interactive dashboards</span>
                  <span className={styles.pill}>Advanced visualization</span>
                  <span className={styles.pill}>Trend analysis</span>
                  <span className={styles.pill}>Performance tracking</span>
                </div>
                <p className={styles.metaText}>
                  We ensure Tableau dashboards are not only visually appealing but also aligned with business KPIs and decision-making requirements.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* INFRASTRUCTURE */}
        <section className={styles.sectionBlock}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionNumber}>03</span>
            <div className={styles.headerTextWrapper}>
              <h3>Infrastructure & Reporting</h3>
            </div>
          </div>

          <div className={styles.gridMosaic}>
            {/* Reporting */}
            <div className={styles.mosaicTileLarge}>
              <div className={styles.tileHeader}>
                <div className={styles.iconSquare}><FileText size={22} /></div>
                <h3>Reporting Systems & Business Reporting</h3>
              </div>
              <p>Reports are the backbone of business analysis. Shrevia builds custom reporting systems that provide consistent, automated, and reliable reports across teams and departments.</p>
              <ul className={styles.minimalList}>
                <li><span className={styles.bullet}></span>Management & Operational reports</li>
                <li><span className={styles.bullet}></span>Financial and performance reports</li>
                <li><span className={styles.bullet}></span>Scheduled and real-time reporting</li>
              </ul>
              <div className={styles.tileFooter}>
                <Zap size={14} className={styles.footerIcon} />
                We eliminate manual reporting processes and replace them with automated reporting systems that deliver accurate insights on time.
              </div>
            </div>

            {/* ETL */}
            <div className={styles.mosaicTileSmall}>
              <div className={styles.iconFloat}><Database size={28} /></div>
              <h3>ETL & Data Pipelines</h3>
              <p>Data analytics depends heavily on clean and structured data. We provide ETL services ensuring data flows smoothly.</p>
              <div className={styles.codeBlock}>EXTRACT &rarr; TRANSFORM &rarr; LOAD</div>
              <p className={styles.tinyText}>Optimized for performance, reliability, and scalability.</p>
            </div>

            {/* Integration */}
            <div className={styles.mosaicTileSmall}>
              <div className={styles.iconFloat}><Layers size={28} /></div>
              <h3>Data Integration</h3>
              <p>Shrevia specializes in data integration services that unify data from different systems into a single analytics layer.</p>
              <div className={styles.keywords}>
                <span>Web</span><span>CRM</span><span>ERP</span>
              </div>
              <p className={styles.tinyText}>Unified data view enables holistic performance analysis.</p>
            </div>
          </div>
        </section>

        {/* VISUALIZATION & REAL TIME */}
        <section className={styles.sectionBlock}>
          <div className={styles.featureRow}>
            <div className={styles.glassPanel}>
              <div className={styles.panelTitle}>Dashboard Design & Visualization</div>
              <p>
                A good dashboard simplifies complexity. Shrevia designs custom data dashboards that present key metrics in a clear, intuitive, and visually structured way.
              </p>
              <div className={styles.bulletRow}>
                <span className={styles.featureTag}>Highlight critical KPIs</span>
                <span className={styles.featureTag}>Enable quick insights</span>
                <span className={styles.featureTag}>Support data-driven decisions</span>
                <span className={styles.featureTag}>Reduce analysis time</span>
              </div>
              <p className={styles.panelNote}>We focus on clarity and usability, ensuring stakeholders can understand insights without technical expertise.</p>
            </div>

            <div className={styles.glassPanel}>
              <div className={styles.panelTitle}>Real-Time Analytics Solutions</div>
              <p>
                For businesses that require instant insights, Shrevia offers real-time data analytics solutions. These systems allow decision-makers to monitor performance as it happens.
              </p>
              <div className={styles.bulletRow}>
                <span className={styles.featureTag}>Operations monitoring</span>
                <span className={styles.featureTag}>Sales performance tracking</span>
                <span className={styles.featureTag}>System monitoring</span>
              </div>
              <p className={styles.panelNote}>We design real-time analytics systems that are reliable and responsive, even under high data volumes.</p>
            </div>
          </div>
        </section>

        {/* ADVANCED SERVICES */}
        <section className={styles.sectionBlock}>
          <h3 className={styles.stripTitle}>Advanced Strategy & Governance</h3>
          <div className={styles.stripContainer}>
            <div className={styles.stripItem}>
              <div className={styles.stripIconWrapper}><TrendingUp className={styles.stripIcon} /></div>
              <h4>Advanced Analytics</h4>
              <p>Trend analysis, Benchmarking, Root-cause analysis, and Data-driven insights enabling insight-led decision-making.</p>
            </div>
            <div className={styles.stripItem}>
              <div className={styles.stripIconWrapper}><ShieldCheck className={styles.stripIcon} /></div>
              <h4>Data Quality & Governance</h4>
              <p>Data validation, Error detection, Consistency rules, and Structured data management for long-term reliability.</p>
            </div>
            <div className={styles.stripItem}>
              <div className={styles.stripIconWrapper}><Activity className={styles.stripIcon} /></div>
              <h4>Business Decision-Making</h4>
              <p>Aligns analytics with business objectives. What is performing well? Where are losses? Which actions drive results?</p>
            </div>
            <div className={styles.stripItem}>
              <div className={styles.stripIconWrapper}><Cpu className={styles.stripIcon} /></div>
              <h4>Scalable & Secure Architecture</h4>
              <p>Systems built to handle increasing data volumes with controlled access, secure handling, and role-based permissions.</p>
            </div>
          </div>
        </section>

        {/* PROCESS FLOW */}
        <section className={styles.sectionBlock}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionNumber}>04</span>
            <div className={styles.headerTextWrapper}>
              <h3>Our Data Analytics Process</h3>
            </div>
          </div>
          <div className={styles.processTrack}>
            <div className={styles.processNode}>
              <div className={styles.nodeNumber}>01</div>
              <div className={styles.nodeContent}>Business requirement analysis</div>
            </div>
            <div className={styles.processLine}></div>
            <div className={styles.processNode}>
              <div className={styles.nodeNumber}>02</div>
              <div className={styles.nodeContent}>Data source assessment</div>
            </div>
            <div className={styles.processLine}></div>
            <div className={styles.processNode}>
              <div className={styles.nodeNumber}>03</div>
              <div className={styles.nodeContent}>Data integration and ETL</div>
            </div>
            <div className={styles.processLine}></div>
            <div className={styles.processNode}>
              <div className={styles.nodeNumber}>04</div>
              <div className={styles.nodeContent}>Dashboard development</div>
            </div>
            <div className={styles.processLine}></div>
            <div className={styles.processNode}>
              <div className={styles.nodeNumber}>05</div>
              <div className={styles.nodeContent}>Validation and optimization</div>
            </div>
            <div className={styles.processLine}></div>
            <div className={styles.processNode}>
              <div className={styles.nodeNumber}>06</div>
              <div className={styles.nodeContent}>Ongoing support</div>
            </div>
          </div>
        </section>

        {/* AUDIENCE & CTA */}
        <section className={styles.finalSection}>
          <div className={styles.audienceBlock}>
            <h4>Who Needs Data Analytics?</h4>
            <p>Growing businesses, Enterprises, Startups, Data-driven teams, Organizations with complex data.</p>
            <div className={styles.dividerSubtle}></div>
            <h4>Why Choose Shrevia?</h4>
            <p>We focus on business insights, build scalable systems, deliver actionable dashboards, and automate flows. We don’t just show data — we explain what it means.</p>
          </div>

          <div className={styles.ctaCard}>
            {/* CTA Glow removed as requested, keeping only content */}
            <h2>Let’s Turn Your Data into Insights</h2>
            <p>
              If you’re looking for professional data analytics services, Shrevia is ready to help you unlock the full value of your data.
              From Power BI and Tableau dashboards to automated reporting systems and ETL pipelines, we build analytics solutions that 
              support smarter decisions and sustainable growth.
            </p>
            <Link href="/contact">
            <div className={styles.brandFooter}>
              
              <span>SHREVIA</span>
              <ArrowRightCircle size={24} className={styles.ctaArrow} />
              
            </div>
            </Link>
            <p className={styles.taglineFooter}>Data Analytics Built for Clarity, Scale, and Impact.</p>
          </div>
        </section>

      </div>
    </div>
  );
};

export default DataAnalytics;