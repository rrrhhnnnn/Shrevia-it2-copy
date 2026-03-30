import React from 'react';
import styles from './aiandmachinelearning.module.css';
import { 
  BrainCircuit, Bot, Sparkles, Database, TrendingUp, 
  UserCheck, MessageSquareText, Eye, Layers, ShieldCheck, 
  Cpu, Rocket, Code2, GitBranch, Fingerprint, ChevronRight
} from 'lucide-react';

const AIServicePage = () => {
  return (
    <div className={styles.masterWrapper}>
      
      {/* --- CINEMATIC BACKGROUND SYSTEM (STRICT CLEAN) --- */}
      
      {/* 1. Strict Background Color Only (Removed Overlays) */}
      <div className={styles.bgGlassyClean}></div>

      <div className={styles.contentFrame}>
        
        {/* --- HERO SECTION --- */}
        <header className={styles.heroContainer}>
          <div className={styles.heroTopMeta}>
            <div className={styles.statusIndicator}>
              <span className={styles.blinkDot}></span>
              <span className={styles.statusText}>SYSTEM ONLINE</span>
            </div>
            <div className={styles.brandChip}>
              <Sparkles size={12} /> Shrevia Intelligence
            </div>
          </div>

          <h1 className={styles.heroHeadline}>
            <span className={styles.revealText}>AI & Machine Learning</span>
            <span className={styles.gradientHeading}>Intelligent Systems</span>
          </h1>

          <p className={styles.heroTagline}>
            That Think, Learn, and Improve Over Time.
          </p>

          <div className={styles.editorialLayout}>
            <div className={styles.editorialColumn}>
              <p className={styles.editorialText}>
                Artificial Intelligence is no longer about experiments or future concepts. It has become a practical business advantage for companies that want smarter systems, better decisions, and scalable intelligence. At Shrevia, we provide AI and Machine Learning services that help businesses build intelligent digital systems capable of understanding data, learning patterns, and delivering real-world outcomes.
              </p>
            </div>
            
            <div className={styles.editorialColumn}>
              <p className={styles.editorialText}>
                Unlike basic software, AI-driven solutions evolve over time. They improve accuracy, adapt to new data, and make systems more intelligent with usage. Shrevia designs and develops custom AI and machine learning solutions that are purpose-built for business applications, not generic demos.
              </p>
            </div>
          </div>
        </header>

        {/* --- PHILOSOPHY SECTION --- */}
        <section className={styles.philosophySection}>
          <div className={styles.sectionIdentifier}>
            <BrainCircuit size={18} className={styles.iconGold} />
            <span>CORE PHILOSOPHY</span>
          </div>
          
          <div className={styles.philosophyContent}>
            <h2 className={styles.philosophyTitle}>What AI & Machine Learning Means at Shrevia</h2>
            <p className={styles.philosophyDesc}>
              At Shrevia, AI is not treated as a buzzword or surface-level feature. We design intelligence layers that sit inside products, platforms, and digital systems, enabling them to think, analyze, and respond intelligently.
            </p>
            
            <div className={styles.pillContainer}>
              <span className={styles.glassPill}>Understanding data</span>
              <span className={styles.glassPill}>Learning from patterns</span>
              <span className={styles.glassPill}>Making predictions</span>
              <span className={styles.glassPill}>Improving decision-making</span>
              <span className={styles.glassPill}>Enhancing user interaction</span>
            </div>

            <p className={styles.smallCaption}>
              These systems are built to support real business use cases, whether customer-facing or internal.
            </p>
          </div>
        </section>

        {/* --- CORE SOLUTIONS: NEW SOFT GLASS PANELS --- */}
        <section className={styles.coreSection}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Custom Solutions</h2>
            <div className={styles.lineSpacer}></div>
          </div>

          <div className={styles.cardLayout}>
            {/* Card 1 */}
            <div className={styles.glassPanel}>
              <div className={styles.panelIcon}><Code2 size={24} /></div>
              <h3 className={styles.panelTitle}>Custom AI Solution Development</h3>
              <p className={styles.panelText}>
                Every business has different data, goals, and challenges. That’s why Shrevia specializes in custom AI solution development, tailored specifically to each use case.
              </p>
              <div className={styles.metaRow}>
                <span>Business objectives</span> • <span>Data availability</span> • <span>User behavior</span>
              </div>
              <div className={styles.panelFooter}>
                Custom AI development ensures that intelligence is built for your business.
              </div>
            </div>

            {/* Card 2 */}
            <div className={styles.glassPanel}>
              <div className={styles.panelIcon}><Bot size={24} /></div>
              <h3 className={styles.panelTitle}>Chatbot Development Services</h3>
              <p className={styles.panelText}>
                Chatbots are one of the most practical applications of AI when built correctly. Shrevia develops intelligent chatbots that go far beyond scripted responses.
              </p>
              <ul className={styles.bulletList}>
                <li>Understand natural language</li>
                <li>Respond contextually</li>
                <li>Handle complex conversations</li>
                <li>Improve over time</li>
              </ul>
              <div className={styles.panelFooter}>
                Providing accurate and consistent responses without human dependency.
              </div>
            </div>

            {/* Card 3 */}
            <div className={styles.glassPanel}>
              <div className={styles.panelIcon}><MessageSquareText size={24} /></div>
              <h3 className={styles.panelTitle}>Custom GPT & LLM-Based Solutions</h3>
              <p className={styles.panelText}>
                Shrevia offers custom GPT and large language model solutions tailored to specific business needs. Private, controlled AI systems trained or configured for defined purposes.
              </p>
              <ul className={styles.bulletList}>
                <li>Knowledge-based systems</li>
                <li>Content understanding</li>
                <li>Internal AI assistants</li>
              </ul>
              <div className={styles.panelFooter}>
                By customizing LLM behavior, we ensure outputs remain accurate and relevant.
              </div>
            </div>
          </div>
        </section>

        {/* --- TECHNICAL SERVICES --- */}
        <section className={styles.techSection}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Technical Services</h2>
            <p className={styles.sectionSub}>Deep system integration capabilities</p>
          </div>

          <div className={styles.stripContainer}>
            
            {/* Strip 1 */}
            <div className={styles.techStrip}>
              <div className={styles.stripLeft}>
                <Database size={20} className={styles.stripIcon} />
                <span className={styles.stripNumber}>01</span>
              </div>
              <div className={styles.stripContent}>
                <h4>AI-Powered Knowledge Systems</h4>
                <p>Businesses generate massive amounts of information, but most of it remains unused. Shrevia builds AI-powered knowledge systems that allow organizations to extract value from internal data.</p>
                <div className={styles.stripTags}>
                  <span>Understand documents</span>
                  <span>Answer complex queries</span>
                  <span>Provide insights instantly</span>
                </div>
              </div>
              <div className={styles.stripRight}>
                <ChevronRight size={18} />
              </div>
            </div>

            {/* Strip 2 */}
            <div className={styles.techStrip}>
              <div className={styles.stripLeft}>
                <GitBranch size={20} className={styles.stripIcon} />
                <span className={styles.stripNumber}>02</span>
              </div>
              <div className={styles.stripContent}>
                <h4>Machine Learning Model Development</h4>
                <p>Machine learning enables systems to improve based on data rather than fixed rules. Shrevia provides machine learning model development services for businesses that require prediction, classification, or pattern recognition.</p>
                <div className={styles.stripTags}>
                  <span>Predict outcomes</span>
                  <span>Identify trends</span>
                  <span>Detect anomalies</span>
                  <span>Improve accuracy</span>
                </div>
              </div>
              <div className={styles.stripRight}>
                <ChevronRight size={18} />
              </div>
            </div>

            {/* Strip 3 */}
            <div className={styles.techStrip}>
              <div className={styles.stripLeft}>
                <TrendingUp size={20} className={styles.stripIcon} />
                <span className={styles.stripNumber}>03</span>
              </div>
              <div className={styles.stripContent}>
                <h4>Predictive Analytics & Data Intelligence</h4>
                <p>Shrevia develops predictive analytics solutions that help businesses move from reactive decisions to proactive strategies.</p>
                <div className={styles.stripTags}>
                  <span>Forecast trends</span>
                  <span>Analyze historical data</span>
                  <span>Anticipate future behavior</span>
                </div>
              </div>
              <div className={styles.stripRight}>
                <ChevronRight size={18} />
              </div>
            </div>

            {/* Strip 4 */}
            <div className={styles.techStrip}>
              <div className={styles.stripLeft}>
                <UserCheck size={20} className={styles.stripIcon} />
                <span className={styles.stripNumber}>04</span>
              </div>
              <div className={styles.stripContent}>
                <h4>Recommendation & Personalization Systems</h4>
                <p>Modern digital platforms require personalization to improve engagement. Shrevia builds AI-powered recommendation systems that tailor content, suggestions, or actions based on user behavior.</p>
              </div>
              <div className={styles.stripRight}>
                <ChevronRight size={18} />
              </div>
            </div>

            {/* Strip 5 */}
            <div className={styles.techStrip}>
              <div className={styles.stripLeft}>
                <Layers size={20} className={styles.stripIcon} />
                <span className={styles.stripNumber}>05</span>
              </div>
              <div className={styles.stripContent}>
                <h4>Natural Language Processing (NLP)</h4>
                <p>Shrevia provides NLP-based AI solutions that enable systems to understand, interpret, and process human language.</p>
                <div className={styles.stripTags}>
                  <span>Text analysis</span>
                  <span>Sentiment detection</span>
                  <span>Language understanding</span>
                </div>
              </div>
              <div className={styles.stripRight}>
                <ChevronRight size={18} />
              </div>
            </div>

            {/* Strip 6 */}
            <div className={styles.techStrip}>
              <div className={styles.stripLeft}>
                <Eye size={20} className={styles.stripIcon} />
                <span className={styles.stripNumber}>06</span>
              </div>
              <div className={styles.stripContent}>
                <h4>Computer Vision & Image-Based AI</h4>
                <p>For businesses that require visual intelligence, Shrevia develops computer vision solutions using AI and machine learning to analyze images or visual data to detect patterns, extract information, or classify objects.</p>
              </div>
              <div className={styles.stripRight}>
                <ChevronRight size={18} />
              </div>
            </div>

            {/* Strip 7 */}
            <div className={styles.techStrip}>
              <div className={styles.stripLeft}>
                <Cpu size={20} className={styles.stripIcon} />
                <span className={styles.stripNumber}>07</span>
              </div>
              <div className={styles.stripContent}>
                <h4>AI Model Integration</h4>
                <p>Building AI is only half the work. Shrevia also integrates AI models into existing or new digital products, platforms, and systems ensuring seamless integration, high performance, and secure execution.</p>
              </div>
              <div className={styles.stripRight}>
                <ChevronRight size={18} />
              </div>
            </div>

          </div>
        </section>

        {/* --- SECURITY & SCALE --- */}
        <section className={styles.dualPaneSection}>
          <div className={styles.paneLeft}>
            <ShieldCheck size={28} className={styles.paneIcon} />
            <h3>Secure & Responsible AI</h3>
            <p>AI systems must be reliable, secure, and responsible. Shrevia follows ethical and secure AI development practices, ensuring data protection, controlled access, and predictable behavior. We design AI systems that businesses can trust.</p>
          </div>
          <div className={styles.paneDivider}></div>
          <div className={styles.paneRight}>
            <Rocket size={28} className={styles.paneIcon} />
            <h3>Scalable AI Architecture</h3>
            <p>All AI and machine learning solutions developed by Shrevia are built with scalability in mind. As data volume increases or use cases expand, AI systems can scale without losing performance. This ensures long-term usability and adaptability.</p>
          </div>
        </section>

        {/* --- BUSINESS TRANSFORMATION --- */}
        <section className={styles.nodeSection}>
          <div className={styles.nodeHeader}>
            <h2>AI for Business Transformation</h2>
            <p>AI is not just a technology upgrade — it is a transformation tool.</p>
          </div>

          <div className={styles.nodeSystem}>
            <div className={styles.connectionLine}></div>
            
            <div className={styles.nodeItem}>
              <div className={styles.nodeDot}></div>
              <span className={styles.nodeLabel}>Improve decision-making</span>
            </div>

            <div className={styles.nodeItem}>
              <div className={styles.nodeDot}></div>
              <span className={styles.nodeLabel}>Enhance customer experience</span>
            </div>

            <div className={styles.nodeItem}>
              <div className={styles.nodeDot}></div>
              <span className={styles.nodeLabel}>Unlock new opportunities</span>
            </div>

            <div className={styles.nodeItem}>
              <div className={styles.nodeDot}></div>
              <span className={styles.nodeLabel}>Build intelligent products</span>
            </div>
          </div>

          <p className={styles.nodeFooter}>Our AI solutions are aligned with strategic business outcomes, not experimental use.</p>
        </section>

        {/* --- FOOTER --- */}
        <footer className={styles.footerContainer}>
          
          <div className={styles.listGrid}>
            <div className={styles.listBox}>
              <h3>Who Needs This?</h3>
              <ul className={styles.cleanList}>
                <li>Startups building AI-driven products</li>
                <li>Enterprises seeking intelligence from data</li>
                <li>Businesses improving user interaction</li>
                <li>Companies developing smart platforms</li>
              </ul>
              <p className={styles.note}>If your business deals with data, users, or decisions, AI can add measurable value.</p>
            </div>

            <div className={styles.listBox}>
              <h3>Why Shrevia?</h3>
              <ul className={styles.cleanList}>
                <li>Build custom AI solutions, not generic tools</li>
                <li>Focus on intelligence, not automation repetition</li>
                <li>Align AI with business logic</li>
                <li>Deliver scalable and secure systems</li>
              </ul>
              <p className={styles.note}>We don’t sell AI hype — we build working intelligence.</p>
            </div>
          </div>

          <div className={styles.finalCtaBox}>
            <div className={styles.ctaOrb}></div>
            <Fingerprint size={80} className={styles.ctaIcon} />
            <h2>Let’s Build Intelligent Systems</h2>
            <p>
              If you’re looking for AI and machine learning development services, Shrevia is ready to help you build systems that think, learn, and improve over time. From custom GPT solutions to intelligent platforms, we design AI systems that deliver real business impact.
            </p>
            <div className={styles.signature}>Shrevia — Built for Real Intelligence.</div>
          </div>
        </footer>

      </div>
    </div>
  );
};

export default AIServicePage;