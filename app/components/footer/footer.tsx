"use client";
import React, { useRef } from 'react';
import { ArrowRight, Twitter, Github, Linkedin, Instagram, Mail, Phone, ExternalLink } from 'lucide-react';
import styles from './footer.module.css';
import Link from 'next/link';

const Footer = () => {
const textRef = useRef<HTMLHeadingElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!textRef.current) return;
    const { left, top } = textRef.current.getBoundingClientRect();
    const x = e.clientX - left;
    const y = e.clientY - top;

    textRef.current.style.setProperty('--x', `${x}px`);
    textRef.current.style.setProperty('--y', `${y}px`);
  };
  return (
    <footer className={styles.footerWrapper}>
      
      {/* --- LAYER 1: WATERMARK (Architectural Background) --- */}
      <div className={styles.watermarkSection} onMouseMove={handleMouseMove}>
    <h1 ref={textRef} className={styles.hugeText} data-text="SHREVIA">
      SHREVIA
    </h1>
    {/* Positioned at the very bottom of the text */}
    <div className={styles.blendOverlay}></div> 
    </div>
        

      {/* --- LAYER 2: MAIN FOOTER CONTENT --- */}
      <div className={styles.mainContent}>
        
        {/* Advanced Glass Separator Line */}
        <div className={styles.glassSeparator}></div>

        <div className={styles.container}>
          <div className={styles.gridSection}>
            
            {/* Brand Identity & Contact */}
            <div className={styles.brandColumn}>
              <div className={styles.brandHeader}>
                <span className={styles.brandName}>Shrevia</span>
                <span className={styles.brandDot}>.</span>
              </div> 
              
              <div className={styles.contactStack}>
                <a href="mailto:hello@shrevia.com" className={styles.contactRow}>
                  <div className={styles.iconBox}><Mail size={14} /></div>
                  <span className={styles.contactText}>hello@shrevia.com</span>
                </a>
                <a href="tel:+919023688150" className={styles.contactRow}>
                  <div className={styles.iconBox}><Phone size={14} /></div>
                  <span className={styles.contactText}>+91 90236 88150</span>
                </a>
              </div>

              {/* Glassmorphism Newsletter Input */}
              <div className={styles.newsletterBox}>
                <input type="email" placeholder="Updates & insights..." className={styles.inputField} />
                <button className={styles.submitBtn} aria-label="Subscribe">
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>

            {/* Navigation Links */}
            <div className={styles.linksWrapper}>
              
              <div className={styles.linkColumn}>
                <h4 className={styles.colHeader}>Services</h4>
                <ul className={styles.linkList}>
                  <li><Link href="/automation">Automations</Link></li>
                  <li><Link href="/web-dev">Web Solutions</Link></li>
                  <li><Link href="/mobile-app">Mobile Solutions</Link></li>
                  <li><Link href="/AI-ML">AI Integrations</Link></li>
                  <li><Link href="/data-analytics">Enterprise Analytics</Link></li>
                  <li><Link href="/ui-ux">Design Services</Link></li>
                </ul>
              </div>

              <div className={styles.linkColumn}>
                <h4 className={styles.colHeader}>Company</h4>
                <ul className={styles.linkList}>
                  <li><Link href="/about">About Us</Link></li>
                  {/* <li><Link href="/careers">Careers</Link></li> */}
                  <li><Link href="/contact">Contact Us</Link></li>
                </ul>
              </div>

              <div className={styles.linkColumn}>
                <h4 className={styles.colHeader}>Connect</h4>
                <ul className={styles.linkList}>
                  <li><a href="#">Twitter / X <ExternalLink size={10} className={styles.linkArrow} /></a></li>
                  <li><a href="#">GitHub <ExternalLink size={10} className={styles.linkArrow} /></a></li>
                  <li><a href="#">Status Page <ExternalLink size={10} className={styles.linkArrow} /></a></li>
                </ul>
              </div>

            </div>
          </div>

          {/* Bottom Bar: Copyright & Status */}
          <div className={styles.bottomBar}>
            <div className={styles.bottomLeft}>
              <p className={styles.copyright}>© 2025 Shrevia Inc. All rights reserved.</p>
              <div className={styles.statusBadge}>
                <span className={styles.statusDot}></span> 
                <span className={styles.statusText}>All systems operational</span>
              </div>
            </div>
            
            <div className={styles.socialStack}>
              <a href="#" className={styles.socialIcon} aria-label="GitHub"><Github size={18} /></a>
              <a href="#" className={styles.socialIcon} aria-label="Twitter"><Twitter size={18} /></a>
              <a href="#" className={styles.socialIcon} aria-label="LinkedIn"><Linkedin size={18} /></a>
              <a href="#" className={styles.socialIcon} aria-label="Instagram"><Instagram size={18} /></a>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
