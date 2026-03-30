'use client';
import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { 
  ChevronDown, ChevronRight, Layout, Monitor, Smartphone, Terminal, Cpu, PenTool, TrendingUp, 
  Briefcase, Target, FileText, ShoppingCart, BarChart, Users, Lock, Code, Globe, MessageCircle, Server, Zap, Grid, Database, PieChart,
  Menu, X
} from 'lucide-react';
import styles from './Navbar.module.css';
import { menuData } from './script';

// Icon mapping
const iconMap: { [key: string]: React.ElementType } = {
  layout: Layout, monitor: Monitor, smartphone: Smartphone, terminal: Terminal, cpu: Cpu, 'pen-tool': PenTool, 'trending-up': TrendingUp,
  briefcase: Briefcase, target: Target, 'file-text': FileText, 'shopping-cart': ShoppingCart, 'bar-chart': BarChart, users: Users, lock: Lock,
  code: Code, globe: Globe, 'message-circle': MessageCircle, server: Server, bot: MessageCircle, zap: Zap, grid: Grid, database: Database, 'pie-chart': PieChart
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false); // Controls Mega Menu (Solutions)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false); // Controls Mobile Hamburger Menu
  const [activeTabId, setActiveTabId] = useState(menuData[0].id);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  
  const menuRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!menuRef.current) return;
    const cards = menuRef.current.querySelectorAll(`.${styles.serviceCard}`) as NodeListOf<HTMLElement>;
    cards.forEach((card) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  };

  // --- LOGIC: Handle Enter/Leave for PC ---
  const handleMouseEnter = () => {
    if (window.innerWidth > 1024) {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
      setIsOpen(true);
    }
  };
  const handleMouseLeave = () => {
    if (window.innerWidth > 1024) {
      timeoutRef.current = setTimeout(() => {
        setIsOpen(false);
      }, 200); 
    }
  };
  // --- UPDATED TOGGLE LOGIC (MASTER FIX) ---
  const toggleMobileMenu = () => {
    // Check if EITHER the Main Drawer OR the Mega Menu is currently open
    const isAnyMenuOpen = mobileMenuOpen || isOpen;
    if (isAnyMenuOpen) {
        // If anything is open, CLOSE EVERYTHING
        setMobileMenuOpen(false);
        setIsOpen(false);
    } else {
        // If nothing is open, open the Main Drawer
        setMobileMenuOpen(true);
    }
  };

  const handleSolutionsClick = () => {
    const newState = !isOpen;
    setIsOpen(newState);
    
    // If opening Solutions on mobile, close the main drawer behind it
    if (newState && window.innerWidth <= 768) {
        setMobileMenuOpen(false);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const activeCategory = menuData.find((cat) => cat.id === activeTabId) || menuData[0];

  return (
    <div className={styles.navbarWrapper}>
      
      {/* 1. Navbar */}
      <nav className={styles.navbar}>
        <div className={styles.container}>
          {/* Logo */}
          <Link href="/" className={styles.logo} onClick={() => { setMobileMenuOpen(false); setIsOpen(false); }}>
            Shrevia<span></span>
          </Link>
          {/* Main Navigation Menu (Mobile Drawer) */}
          <ul className={`${styles.navMenu} ${mobileMenuOpen ? styles.mobileActive : ''}`}>
            {/* Home Link */}
            <li>
                <Link href="/" className={styles.navBtn} onClick={() => setMobileMenuOpen(false)}>
                    Home
                </Link>
            </li>
            {/* 2. Solutions (Dropdown Trigger) */}
            <li 
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <button 
                className={styles.navBtn} 
                aria-expanded={isOpen ? "true" : "false"}
                onClick={handleSolutionsClick} 
              >
                Solutions
                <ChevronDown className={styles.chevron} strokeWidth={2} />
              </button>
            </li>

            {/* About Us Link */}
            <li>
                <Link href="/about" className={styles.navBtn} onClick={() => setMobileMenuOpen(false)}>
                    About Us
                </Link>
            </li>

            {/* Contact Us Link */}
            <li>
                <Link href="/contact" className={styles.navBtn} onClick={() => setMobileMenuOpen(false)}>
                    Contact Us
                </Link>
            </li>
          </ul>
          
           {/* Hamburger Button (Right Side) */}
          <button 
            className={styles.hamburgerBtn} 
            onClick={toggleMobileMenu}
            aria-label="Toggle menu"
          >
            {/* Show X if EITHER menu is open */}
            {(mobileMenuOpen || isOpen) ? <X size={26} strokeWidth={1.5} /> : <Menu size={26} strokeWidth={1.5} />}
          </button>
        </div>
      </nav>
      {/* Mega Menu Overlay */}
      <div 
        className={`${styles.megaOverlay} ${isOpen ? styles.active : ''}`}
        onClick={() => setIsOpen(false)}
      >
        <div 
          className={styles.megaMenu} 
          ref={menuRef}
          onMouseMove={handleMouseMove} 
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave} 
          onClick={(e) => e.stopPropagation()}
        >
          <div className={styles.megaInner}>
            
            {/* Sidebar */}
            <div className={styles.sidebar}>
              <div className={styles.sidebarTitle}>Explore</div>
              {menuData.map((category) => {
                const IconComponent = iconMap[category.icon] || Layout;
                return (
                  <button
                    key={category.id}
                    className={`${styles.catBtn} ${activeTabId === category.id ? styles.active : ''}`}
                    onMouseEnter={() => setActiveTabId(category.id)}
                    onClick={() => setActiveTabId(category.id)}
                  >
                    <IconComponent size={24} strokeWidth={1.5} className={styles.catIcon} />
                    <span className={styles.catText}>{category.label}</span>
                    <ChevronRight size={18} strokeWidth={2} className={styles.catArrow} />
                  </button>
                );
              })}
            </div>

            {/* Content Area */}
            <div className={styles.contentWrapper}>
              <div className={styles.panelContent} key={activeTabId}>
                  <div className={styles.panelHeader}>
                    <h2 className={styles.panelTitle}>{activeCategory.label}</h2>
                    <p className={styles.panelDesc}>
                      Experience our premium {activeCategory.label.toLowerCase()} solutions designed for scale.
                    </p>
                  </div>

                  <div className={styles.gridServices}>
                    {activeCategory.services.map((service, index) => {
                      const ServiceIcon = iconMap[service.icon] || Grid;
                      return (
                        <Link 
                          href={activeCategory.link} 
                          key={index} 
                          className={styles.serviceCard}
                          onClick={() => {
                            setIsOpen(false);
                            setMobileMenuOpen(false); 
                          }} 
                        >
                          <div className={styles.cardIconBox}>
                            <ServiceIcon size={32} strokeWidth={1.5} />
                          </div>
                          <div className={styles.cardContent}>
                            <h4>{service.title}</h4>
                            <p>{service.desc}</p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;