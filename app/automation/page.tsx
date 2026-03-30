import React from 'react';
import styles from './automation.module.css';
import Link from 'next/link';
import { 
  Zap, Workflow, Bot, Cpu, Mail, PenTool, Share2, 
  FileSpreadsheet, Database, Globe, Layers, Command, 
  ArrowUpRight, Sparkles 
} from 'lucide-react';

const ServicePage = () => {
  return (
    <div className={styles.mainWrapper}>
      {/* Background Layer - Strictly Maintained as per rule */}
      <div className={styles.bgGlassyClean}></div>

      <div className={styles.container}>
        
        {/* --- HERO: Metallic & Bold --- */}
        <section className={styles.heroSection}>
            <div className={styles.metallicBadge}>
                <Sparkles size={14} /> Shrevia Automation Core
            </div>
            <h1 className={styles.heroTitle}>
                End-to-End <br />
                <span className={styles.silverGradient}>Automation.</span>
            </h1>
            <p className={styles.heroSubText}>
                In a world where speed and efficiency define success, businesses can no longer rely on manual processes. Repetitive tasks slow growth, increase costs, and limit scalability. At Shrevia, automation is not an add-on service — it is our core specialization.
            </p>
            <div className={styles.heroFooter}>
                <p>
                    Our automation solutions are built for one clear purpose: <br/>
                    <span className={styles.whiteHighlight}>to convert repetitive tasks, workflows, and operations into fully automated systems.</span>
                </p>
            </div>
        </section>

        {/* --- PHILOSOPHY: Floating Sheet --- */}
        <section className={styles.philosophyLayer}>
            <div className={styles.contentLeft}>
                <Workflow size={64} className={styles.iconSilver} strokeWidth={1} />
                <h2 className={styles.headingLg}>What Automation Means at Shrevia</h2>
            </div>
            <div className={styles.contentRight}>
                <p>
                    Automation at Shrevia goes far beyond simple tools or basic workflows. We focus on deep automation, where entire processes are mapped, optimized, and then automated end-to-end.
                </p>
                <p>
                    If a task follows a sequence, logic, or repeatable flow, we analyze it, break it down, and rebuild it as a self-running system. These systems work continuously in the background, without fatigue, delays, or errors.
                </p>
                <div className={styles.separator}></div>
                <p className={styles.smallNote}>
                    Our automation services cover operational tasks, communication workflows, data handling, content processes, and system-to-system interactions — all connected into a single intelligent flow.
                </p>
            </div>
        </section>

        {/* --- INTELLIGENCE: Split Glass Layout --- */}
        <section className={styles.intelligenceSection}>
            <div className={styles.sectionHeader}>
                <h3>Intelligence Layer</h3>
                <p>Modern automation requires intelligence, not just triggers.</p>
            </div>
            
            <div className={styles.dualGlassGrid}>
                {/* Pane 1 */}
                <div className={styles.glassPane}>
                    <div className={styles.paneHeader}>
                        <Bot size={36} strokeWidth={1.5} />
                        <h4>LLM Integration</h4>
                    </div>
                    <p>
                        Shrevia integrates Large Language Models (LLMs) directly into automation systems to handle tasks that traditionally required human thinking.
                    </p>
                    <ul className={styles.bulletList}>
                        <li>Understand and process text-based inputs</li>
                        <li>Handle unstructured data</li>
                        <li>Make logic-based decisions</li>
                        <li>Generate structured outputs</li>
                    </ul>
                    <div className={styles.bottomTag}>Silent Operation. No Chat Interface.</div>
                </div>

                {/* Pane 2 */}
                <div className={styles.glassPane}>
                    <div className={styles.paneHeader}>
                        <Cpu size={36} strokeWidth={1.5} />
                        <h4>AI Inside Systems</h4>
                    </div>
                    <p>
                        Shrevia uses AI inside systems, not as isolated tools. We integrate AI capabilities into automation workflows so systems can analyze inputs, process information, and decide next actions automatically.
                    </p>
                    <ul className={styles.bulletList}>
                        <li>Reduce human decision bottlenecks</li>
                        <li>Speed up execution</li>
                        <li>Maintain accuracy at scale</li>
                    </ul>
                    <div className={styles.bottomTag}>Practical Efficiency. Not Demo AI.</div>
                </div>
            </div>
        </section>

        {/* --- MONOPOLY: Wide Cinematic Dark Zone --- */}
        <section className={styles.monopolyZone}>
            <div className={styles.monoContainer}>
                <div className={styles.monoLabel}>The Monopoly</div>
                <h2 className={styles.monoTitle}>Heavy Automation System Building</h2>
                
                <div className={styles.monoContent}>
                    <div className={styles.monoBlock}>
                        <h5>Deep Operations</h5>
                        <p>
                            This is where Shrevia creates its monopoly. We specialize in heavy automation systems designed to automate entire business operations, not just individual actions. These systems can handle high volumes of tasks, complex logic, and multiple parallel workflows.
                        </p>
                    </div>
                    <div className={styles.monoBlock}>
                        <h5>Replace Dependency</h5>
                        <p>
                            Heavy automation systems are ideal for businesses where multiple people are currently involved in executing the same type of work every day. We replace that dependency with a centralized automation engine that performs the same tasks faster and more accurately.
                        </p>
                        <p className={styles.monoImpact}>
                            Impact: Dramatically reduces operational costs while improving consistency and reliability.
                        </p>
                    </div>
                </div>
            </div>
        </section>

        {/* --- CORE ECOSYSTEM: Masonry Glass Grid --- */}
        <section className={styles.servicesSection}>
            <h2 className={styles.servicesHeader}>Core Ecosystem</h2>
            
            <div className={styles.masonryGrid}>
                {/* Card 1: Email */}
                <div className={styles.serviceCard}>
                    <div className={styles.cardIcon}><Mail size={32} strokeWidth={1.2} /></div>
                    <h4>Email Automation Systems</h4>
                    <p>
                        Email is one of the most repetitive yet critical business activities. Shrevia builds advanced email automation systems that manage communication flows automatically. Our email automation handles tasks such as outreach, follow-ups, inbox handling, response categorization, and trigger-based actions.
                    </p>
                    <div className={styles.subDetail}>
                        These systems ensure that no message, lead, or opportunity is missed. Replaces manual monitoring with rule-based, intelligent workflows that operate continuously.
                    </div>
                </div>

                {/* Card 2: Content */}
                <div className={styles.serviceCard}>
                    <div className={styles.cardIcon}><PenTool size={32} strokeWidth={1.2} /></div>
                    <h4>Automated Content Creation</h4>
                    <p>
                        Content creation involves repeated steps — planning, generating, formatting, and distributing. Shrevia builds content automation systems that handle these processes systematically. We automate content workflows so businesses can generate consistent content without increasing manpower.
                    </p>
                    <div className={styles.subDetail}>
                        These systems can produce, structure, and prepare content based on defined rules and objectives.
                    </div>
                </div>

                {/* Card 3: Social Media */}
                <div className={styles.serviceCard}>
                    <div className={styles.cardIcon}><Share2 size={32} strokeWidth={1.2} /></div>
                    <h4>Social Media Workflow</h4>
                    <p>
                        Shrevia provides end-to-end social media automation, not just posting automation. We automate the entire social media lifecycle, including account-level tasks, content workflows, scheduling, posting, and management operations.
                    </p>
                    <div className={styles.subDetail}>
                        Powerful for businesses managing multiple accounts, platforms, or high posting frequency, allowing them to scale without increasing team size.
                    </div>
                </div>

                {/* Card 4: Task Based */}
                <div className={styles.serviceCard}>
                    <div className={styles.cardIcon}><FileSpreadsheet size={32} strokeWidth={1.2} /></div>
                    <h4>Task-Based Business Automation</h4>
                    <p>
                        Many businesses perform the same tasks daily, such as data entry, form processing, file handling, or report preparation. Shrevia specializes in task-based automation, where repetitive workflows are converted into automated systems.
                    </p>
                    <div className={styles.subDetail}>
                        Once automated, these tasks run faster, without errors, and without supervision, freeing teams to focus on strategic work instead of routine execution.
                    </div>
                </div>

                {/* Card 5: Data Scraping */}
                <div className={styles.serviceCard}>
                    <div className={styles.cardIcon}><Database size={32} strokeWidth={1.2} /></div>
                    <h4>Web Data Scraping & Automation</h4>
                    <p>
                        Data collection and processing are time-consuming when done manually. Shrevia builds web data scraping and data automation systems that collect, clean, and organize data automatically.
                    </p>
                    <div className={styles.subDetail}>
                        These systems can extract data from multiple sources, structure it, and push it into databases or systems at scheduled intervals.
                    </div>
                </div>

                {/* Card 6: Platform Indep. */}
                <div className={styles.serviceCard}>
                    <div className={styles.cardIcon}><Globe size={32} strokeWidth={1.2} /></div>
                    <h4>Platform-Independent</h4>
                    <p>
                        Shrevia’s automation solutions are platform-agnostic. We are not limited to a single tool, software, or ecosystem. We automate workflows across websites, web applications, email platforms, CRMs, social platforms, internal tools, and custom systems.
                    </p>
                </div>
            </div>
        </section>

        {/* --- CUSTOM & SCALABLE --- */}
        <section className={styles.flowSection}>
            <div className={styles.flowItem}>
                <Command size={48} className={styles.faintIcon} strokeWidth={1} />
                <h3>Custom Automation</h3>
                <p>
                    Every business has processes that are unique and undocumented. Shrevia specializes in custom automation development for exactly these scenarios. You don’t need technical knowledge or predefined systems. You simply explain how your task is currently done. We analyze the flow and convert it into a fully automated solution that mirrors your existing process — only faster and error-free.
                </p>
            </div>
            <div className={styles.flowItem}>
                <Layers size={48} className={styles.faintIcon} strokeWidth={1} />
                <h3>Scalable Reliability</h3>
                <p>
                    All automation systems built by Shrevia are designed for scalability and long-term reliability. As task volumes increase or workflows evolve, automation systems can be expanded without breaking existing operations. This ensures your business automation grows alongside your business.
                </p>
            </div>
        </section>

        {/* --- FOOTER --- */}
        <section className={styles.footerSection}>
            <div className={styles.footerGrid}>
                <div className={styles.whyColumn}>
                    <h2>Why Shrevia Leads</h2>
                    <ul>
                        <li>Automate complete processes, not partial tasks</li>
                        <li>Combine logic, systems, and AI effectively</li>
                        <li>Build custom solutions instead of generic tools</li>
                        <li>Focus on operational impact, not just features</li>
                    </ul>
                    <p className={styles.quote}>"Automation at Shrevia is designed to change how businesses operate, not just save time."</p>
                </div>
                
                <div className={styles.ruleColumn}>
                    <div className={styles.ruleBox}>
                        <h3>Automation Rule</h3>
                        <div className={styles.ruleTags}>
                            <span>Repeats</span>
                            <span>Flows</span>
                            <span>Uses Data</span>
                            <span>Has Logic</span>
                        </div>
                        <div className={styles.ruleConclusion}>
                             = Automated by Shrevia
                        </div>
                        <p>No fixed categories. No limitations. You describe the task — we automate it.</p>
                    </div>
                </div>
            </div>

            <div className={styles.finalCta}>
                <h2>Let’s Automate Your Business</h2>
                <p>
                    Shrevia builds powerful business automation systems that replace manual work with intelligent, scalable workflows. From communication and content to data and operations, we automate tasks so your business can move faster with fewer resources.
                </p>
                <Link href="/contact">
                <button className={styles.silverButton}>
                    Shrevia – Automate. Scale. Grow.
                    <ArrowUpRight size={22} />
                </button>
                </Link>
            </div>
        </section>

      </div>
    </div>
  );
};

export default ServicePage;