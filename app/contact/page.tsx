"use client";

import React, { useState } from 'react';
import styles from './contact.module.css';
import { Mail, Phone, ArrowRight, CheckCircle2, Smartphone, Loader2, Check } from 'lucide-react';

const ContactUs = () => {
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [formData, setFormData] = useState({ Name: '', Email: '', Number: '', Message: '' });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');

    try {
      // ✅ PRODUCTION CALL: Securely sending data to Next.js API
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json' 
        },
        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if (response.ok && result.ok) {
        setStatus('success');
        setFormData({ Name: '', Email: '', Number: '', Message: '' }); // Form clear
        
        // Reset button state after 4 seconds
        setTimeout(() => setStatus('idle'), 4000);
      } else {
        console.error('Submission Failed:', result.error);
        setStatus('idle');
      }

    } catch (error) {
      console.error('Network Error:', error);
      setStatus('idle');
    }
  };

  return (
    <div className={styles.mainContainer}>
      <div className={styles.bgGlassyClean}>
        <div className={styles.ambientGlow1}></div>
        <div className={styles.ambientGlow2}></div>
      </div>

      <div className={styles.contentGrid}>
        
        {/* Left Section - Branding */}
        <div className={styles.textSection}>
          <div className={styles.brandTag}>
            <span className={styles.tagDot}></span> Shrevia IT Solutions
          </div>
          
          <h1 className={styles.heroTitle}>
            Let’s Architect <br />
            <span className={styles.shimmerText}>Your Vision.</span>
          </h1>
          
          <p className={styles.description}>
            We don't just write code; we build digital ecosystems. From high-performance 
            <strong> Next.js websites</strong> to complex <strong>Python automation pipelines</strong>, 
            Shrevia delivers premium IT infrastructure designed for scale.
          </p>

          <div className={styles.contactMethods}>
            <a href="mailto:hello@shrevia.com" className={styles.methodLink}>
              <div className={styles.iconBox}><Mail size={22} strokeWidth={1.5} /></div>
              <div className={styles.linkText}>
                <span className={styles.label}>Email Us</span>
                <span className={styles.value}>hello@shrevia.com</span>
              </div>
            </a>
            
            <a href="tel:+919023588150" className={styles.methodLink}>
              <div className={styles.iconBox}><Phone size={22} strokeWidth={1.5} /></div>
              <div className={styles.linkText}>
                <span className={styles.label}>Call Us</span>
                <span className={styles.value}>+91 90236 88150</span>
              </div>
            </a>
          </div>

          <div className={styles.trustBadges}>
             <div className={styles.badge}><CheckCircle2 size={16} color="#71717a"/> <span>Premium Services</span></div>
             <div className={styles.badge}><CheckCircle2 size={16} color="#71717a"/> <span>Custom Automation</span></div>
             <div className={styles.badge}><CheckCircle2 size={16} color="#71717a"/> <span>24/7 Support</span></div>
          </div>
        </div>

        {/* Right Section - Form */}
        <div className={styles.formContainer}>
          <form className={styles.formWrapper} onSubmit={handleSubmit}>
            
            <div className={styles.inputRow}>
              <div className={`${styles.inputGroup} ${focusedField === 'Name' ? styles.focused : ''}`}>
                <label>FULL NAME</label>
                <input type="text" name="Name" value={formData.Name} onChange={handleChange} required className={styles.glassInput} placeholder="John Doe" onFocus={() => setFocusedField('Name')} onBlur={() => setFocusedField(null)} />
              </div>

              <div className={`${styles.inputGroup} ${focusedField === 'Email' ? styles.focused : ''}`}>
                <label>EMAIL ADDRESS</label>
                <input type="email" name="Email" value={formData.Email} onChange={handleChange} required className={styles.glassInput} placeholder="john@example.com" onFocus={() => setFocusedField('Email')} onBlur={() => setFocusedField(null)} />
              </div>
            </div>

            <div className={`${styles.inputGroup} ${focusedField === 'Number' ? styles.focused : ''}`}>
              <label>MOBILE NUMBER</label>
              <div className={styles.iconInputWrapper}>
                <Smartphone size={18} className={styles.inputIcon} />
                <input type="tel" name="Number" value={formData.Number} onChange={handleChange} required className={`${styles.glassInput} ${styles.withIcon}`} placeholder="+91 98765 43210" onFocus={() => setFocusedField('Number')} onBlur={() => setFocusedField(null)} />
              </div>
            </div>

            <div className={`${styles.inputGroup} ${focusedField === 'Message' ? styles.focused : ''}`}>
              <label>PROJECT DETAILS</label>
              <textarea rows={5} name="Message" value={formData.Message} onChange={handleChange} required className={styles.glassInput} placeholder="Tell us about your automation or dev needs..." onFocus={() => setFocusedField('Message')} onBlur={() => setFocusedField(null)}></textarea>
            </div>

            <button type="submit" className={styles.premiumBtn} disabled={status === 'submitting' || status === 'success'} style={{ opacity: status === 'submitting' ? 0.8 : 1 }}>
              <span className={styles.btnText}>
                {status === 'submitting' ? 'Sending Message...' : 
                 status === 'success' ? 'Message Sent ✓' : 
                 'Start Collaboration'}
              </span>
              <div className={styles.btnIcon}>
                {status === 'submitting' ? (
                  <Loader2 size={22} className="animate-spin" />
                ) : status === 'success' ? (
                  <Check size={22} strokeWidth={3} />
                ) : (
                  <ArrowRight size={22} strokeWidth={2} />
                )}
              </div>
            </button>

          </form>
        </div>

      </div>
    </div>
  );
};

export default ContactUs;
