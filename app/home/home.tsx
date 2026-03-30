'use client';

import React, { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  ArrowRight, Globe, Smartphone,  Database, Search, PenTool,
  Rocket, Shield, MapPin, Map, Bot, BrainCircuit, Mail, 
  DatabaseZap, Share2,
  Sparkles, ClipboardCheck,
  PhoneCall, Workflow, Users,
  Terminal, Activity, Cpu, Radio

} from 'lucide-react';

import styles from './home.module.css';
import IconSphere from '../components/3d/3d';

const services = [
  // --- TOP ROW ---
  { id: 1, icon: <Bot strokeWidth={1.5} />, title: "AI Agent Install", desc: "Autonomous neural agents deployed on your private infrastructure." },
  { id: 2, icon: <BrainCircuit strokeWidth={1.5} />, title: "LLM Systems", desc: "Architecting logic flows using advanced Large Language Models." },
  { id: 3, icon: <Mail strokeWidth={1.5} />, title: "Email Automation", desc: "High-volume outreach sequencing with AI personalization." },
  
  // --- LEFT COL ---
  { id: 4, icon: <DatabaseZap strokeWidth={1.5} />, title: "Data Mining", desc: "Extraction of high-value leads from complex web architectures." },
  { id: 5, icon: <Share2 strokeWidth={1.5} />, title: "Social Grid", desc: "Automated content distribution and engagement matrix." },
  
  // --- RIGHT COL ---
  { id: 6, icon: <Sparkles strokeWidth={1.5} />, title: "Content Engine", desc: "Generative pipelines for text, image, and video synthesis." },
  { id: 7, icon: <ClipboardCheck strokeWidth={1.5} />, title: "Auto-Admin", desc: "Replacing manual data entry with error-free scripts." },
  
  // --- BOTTOM ROW ---
  { id: 8, icon: <PhoneCall strokeWidth={1.5} />, title: "Voice Bots", desc: "Real-time conversational AI for support and sales." },
  { id: 9, icon: <Workflow strokeWidth={1.5} />, title: "Integrations", desc: "Seamless API bridging between your ecosystem apps." },
  { id: 10, icon: <Users strokeWidth={1.5} />, title: "CRM Sync", desc: "Real-time database management and customer tracking." },
];

// --- ICONS SET ---
const Icons = {
  NextJS: () => (<svg width="24" height="24" viewBox="0 0 180 180" fill="none"><mask id="mask0" maskUnits="userSpaceOnUse" x="0" y="0" width="180" height="180"><circle cx="90" cy="90" r="90" fill="white"/></mask><g mask="url(#mask0)"><circle cx="90" cy="90" r="90" fill="white"/><path d="M149.508 157.52L69.142 54H54V125.97H66.1136V69.3836L139.999 164.845C143.333 162.614 146.509 160.165 149.508 157.52Z" fill="black"/><rect x="115" y="54" width="12" height="72" fill="black"/></g></svg>),
  OpenAI: () => (<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.0462 6.0462 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 1.6426-.9945a.2233.2233 0 0 0 .1146-.1969v-3.946a.2233.2233 0 0 0-.1146-.1969L8.7107 13.982a.2233.2233 0 0 0-.2293 0l-3.238 1.9565a4.4638 4.4638 0 0 1-.8505-4.5233l.1352.0784 1.5543.9536a.2233.2233 0 0 0 .2293 0l3.4573-2.0911a.2233.2233 0 0 0 .1146-.1969V6.2166a.2233.2233 0 0 0-.1146-.1969L6.5022 4.1873a4.4614 4.4614 0 0 1 4.7579.1362l-.1329.0805-1.6438.9944a.2233.2233 0 0 0-.1146.1969v3.946a.2233.2233 0 0 0 .1146.1969l3.4573 1.9926a.2233.2233 0 0 0 .2293 0l3.238-1.9565a4.4614 4.4614 0 0 1 .8505 4.5233l-.1376-.0784-1.5519-.9536a.2233.2233 0 0 0-.2293 0L15.3401 14.3a.2233.2233 0 0 0-.1146.1969v3.9427a.2233.2233 0 0 0 .1146.1969l3.2642 1.8324a4.4638 4.4638 0 0 1-4.7523-.1314l.1328-.0828 1.6426-.9921a.2233.2233 0 0 0 .1146-.1969v-3.946a.2233.2233 0 0 0-.1146-.1969L12.0645 12.93a.2233.2233 0 0 0-.2293 0l-3.238 1.9565a.2233.2233 0 0 0-.1146.1969v3.7463a4.4566 4.4566 0 0 1-1.2227-1.1256z"/></svg>),
  React: () => (<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="3" fill="#61DAFB"/><path d="M12 21.7c-5.3 0-9.7-4.3-9.7-9.7S6.7 2.3 12 2.3s9.7 4.3 9.7 9.7-4.3 9.7-9.7 9.7z" stroke="#61DAFB" opacity="0.4"/><ellipse cx="12" cy="12" rx="9.7" ry="3.8" transform="rotate(-45 12 12)" stroke="#61DAFB" /><ellipse cx="12" cy="12" rx="9.7" ry="3.8" transform="rotate(45 12 12)" stroke="#61DAFB" /></svg>),
  Flutter: () => (<svg width="20" height="24" viewBox="0 0 166 202" fill="none"><path d="M100.957 2.32178L66.721 36.5273L100.957 70.7328L135.193 36.5273L165.732 6.00289C166.425 5.31057 166.425 4.19531 165.732 3.50299L164.55 2.32178C163.857 1.62947 162.741 1.62947 162.048 2.32178L100.957 2.32178Z" fill="#42A5F5"/><path d="M100.957 70.7334L66.721 104.939L32.4851 70.7334L66.721 36.5278L100.957 70.7334Z" fill="#42A5F5"/><path d="M66.721 104.939L100.957 139.145L135.193 173.351L165.732 142.826C166.425 142.134 166.425 141.018 165.732 140.326L164.55 139.145C163.857 138.452 162.741 138.452 162.048 139.145L100.957 139.145L66.721 104.939Z" fill="#01579B"/><path d="M100.957 139.145L66.721 173.351L100.957 207.556L135.193 173.351L100.957 139.145Z" fill="#42A5F5"/></svg>),
  Supabase: () => (<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M11.9687 22.75C5.8125 22.75 1.25 18.375 1.25 13.5C1.25 11.2344 2.15625 8.96875 3.75 7.1875L12.0312 0.34375L10.3125 10.6562H21.5625C22.0312 10.6562 22.4062 10.9375 22.5312 11.375C22.6562 11.8125 22.5312 12.2812 22.2188 12.5938L12.0312 22.4062C12.0312 22.4062 12 22.75 11.9687 22.75Z" fill="#3ECF8E"/></svg>),
  Tailwind: () => (<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12.0001 6C12.0001 2.68629 14.6864 0 18.0001 0C19.657 0 21.157 0.671573 22.2427 1.75736C23.3285 2.84315 24.0001 4.34315 24.0001 6C24.0001 9.31371 21.3138 12 18.0001 12C16.3432 12 14.8432 11.3284 13.7575 10.2426C12.6717 9.15685 12.0001 7.65685 12.0001 6ZM6.00012 12C6.00012 8.68629 8.68641 6 12.0001 6C13.657 6 15.157 6.67157 16.2428 7.75736C17.3285 8.84315 18.0001 10.3431 18.0001 12C18.0001 15.3137 15.3138 18 12.0001 18C10.3432 18 8.84327 17.3284 7.75748 16.2426C6.67169 15.1569 6.00012 13.6569 6.00012 12ZM0.00012207 18C0.00012207 14.6863 2.68641 12 6.00012 12C7.65698 12 9.15698 12.6716 10.2428 13.7574C11.3285 14.8431 12.0001 16.3431 12.0001 18C12.0001 21.3137 9.31383 24 6.00012 24C4.34327 24 2.84327 23.3284 1.75748 22.2426C0.671693 21.1569 0.00012207 19.6569 0.00012207 18Z" fill="#38B2AC"/></svg>),
  Python: () => (<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M14.25.75L12.55 3.5h-4.7L6.15.75H2.4l-2.4 4.1 2.35 4.1h2.4l1.65-2.85h6.5l1.65 2.85h2.4l2.4-4.1-2.4-4.1h-3.75zM8.35 6.4L10 3.55h1.75L10 6.4H8.35zm5.65 8.5l1.7-2.85h4.7l1.7 2.85h3.75l2.4-4.1-2.35-4.1h-2.4l-1.65 2.85h-6.5l-1.65-2.85h-2.4l-2.4 4.1 2.4 4.1h3.75z" fill="#3776AB"/></svg>),
  Figma: () => (<svg width="17" height="24" viewBox="0 0 17 24" fill="none"><path d="M4.25 24C6.59721 24 8.5 22.2091 8.5 20V16H4.25C1.90279 16 0 17.7909 0 20C0 22.2091 1.90279 24 4.25 24Z" fill="#0ACF83"/><path d="M0 12C0 9.79086 1.90279 8 4.25 8H8.5V16H4.25C1.90279 16 0 14.2091 0 12Z" fill="#A259FF"/><path d="M0 4C0 1.79086 1.90279 0 4.25 0H8.5V8H4.25C1.90279 8 0 6.20914 0 4Z" fill="#F24E1E"/><path d="M8.5 0H12.75C15.0972 0 17 1.79086 17 4C17 6.20914 15.0972 8 12.75 8H8.5V0Z" fill="#FF7262"/><path d="M17 12C17 14.2091 15.0972 16 12.75 16C10.4028 16 8.5 14.2091 8.5 12C8.5 9.79086 10.4028 8 12.75 8C15.0972 8 17 9.79086 17 12Z" fill="#1ABCFE"/></svg>),
  Docker: () => (<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M13.98 9.53h-2.22v2.22h2.22V9.53zm-3.23 0H8.53v2.22h2.22V9.53zm-3.24 0H5.29v2.22h2.22V9.53zm9.71 0h-2.22v2.22h2.22V9.53zm-9.71-3.23H5.29v2.22h2.22V6.3zm12.95 3.23h-2.22v2.22h2.22V9.53zm-3.24-3.23h-2.22v2.22h2.22V6.3zM23.23 11.2v-.65c0-.9-.72-1.63-1.61-1.63h-.23V6.7c0-.9-.72-1.63-1.62-1.63h-2.61V2.83c0-.9-.72-1.63-1.62-1.63H4.46c-.9 0-1.62.73-1.62 1.63v1.43h-.23c-.9 0-1.62.73-1.62 1.63v4.94c-1.07 1.65-1.01 4.21 1.13 5.46 2.5 1.46 6.32 1.91 9.07 1.91 2.76 0 5.39-.42 7.5-1.57 2.22-1.21 4.54-2.83 4.54-5.4z" fill="#2496ED"/></svg>),
  AWS: () => (<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12.9 8.7c.3 0 .7 0 .9.1v2.3c-.6-.2-1.3-.3-1.9-.3-1.3 0-2.1.4-2.1 1.6v.1c0 1.2.7 1.6 2 1.6.6 0 1.3-.1 1.9-.3v2.2c-.4.1-1 .2-1.6.2-2.8 0-4.3-1.4-4.3-3.8v-.1c0-2.4 1.6-3.6 5.1-3.6zM8.2 12.3l-1.1-3.4H4.5l-1.2 3.4L2 8.7H0l2.2 7.2h2.5l1.1-3.2 1.1 3.2h2.5l2.2-7.2h-2l-1.4 3.6zm9.3 2.9c.7 0 1.4-.2 2.2-.6v-2.3c-.5.3-1.2.5-1.8.5-1 0-1.5-.4-1.5-1.2v-.1c0-.9.6-1.3 2.3-1.6l1.1-.1v-.5c0-1-.6-1.5-1.7-1.5-.7 0-1.5.2-2.1.5V6.1c.7-.2 1.6-.4 2.5-.4 2.5 0 3.7 1.2 3.7 3.6v6.6h-2.2v-1.1c-.6.8-1.5 1.3-2.6 1.3-1.7 0-2.7-1-2.7-2.6v-.1c0-1.7 1.1-2.6 2.8-2.6z" fill="#FF9900"/></svg>),
  Vercel: () => (<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 1L24 22H0L12 1Z" fill="white"/></svg>),
  NodeJS: () => (<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 2L2 7.5V16.5L12 22L22 16.5V7.5L12 2Z" fill="#339933"/></svg>),
  PostgreSQL: () => (<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 2L2 7.5V16.5L12 22L22 16.5V7.5L12 2Z" fill="#336791"/></svg>)
};

const HomePage = () => {
  const gridRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState<number>(0);
  const [mousePos, setMousePos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const stepsRef = useRef<(HTMLDivElement | null)[]>([]);
  
  const words = ['evolve', 'scale', 'transform', 'innovate', 'thrive', 'adapt'];
  const activeWord = words[activeStep % words.length];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute('data-index'));
            setActiveStep((prev) => Math.max(prev, index));
          }
        });
      },
      { threshold: 0.5, rootMargin: '-50px' }
    );

    stepsRef.current.forEach((step) => {
      if (step) observer.observe(step);
    });

    return () => observer.disconnect();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!gridRef.current) return;
    const cards = gridRef.current.querySelectorAll(`.${styles.glassCard}`) as NodeListOf<HTMLElement>;
    
    cards.forEach((card) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  };

  const handleSectionMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  // State Logic
  const [activeTab, setActiveTab] = useState<'next' | 'ai' | 'mobile' | 'backend'>('next');

  // Content for the Code Editor
  const codeContent = {
    next: (
      <>
        <span className={styles.cmt}>// --- enterprise/marketing-site/src/app/page.tsx ---</span><br/><br/>
        <span className={styles.kw}>import</span> <span className={styles.var}>{`{ Suspense }`}</span> <span className={styles.kw}>from</span> <span className={styles.str}>'react'</span>;<br/>
        <span className={styles.kw}>import</span> <span className={styles.var}>{`{ headers }`}</span> <span className={styles.kw}>from</span> <span className={styles.str}>'next/headers'</span>;<br/>
        <span className={styles.kw}>import</span> <span className={styles.var}>HeroSection</span> <span className={styles.kw}>from</span> <span className={styles.str}>'@/components/hero'</span>;<br/>
        <span className={styles.kw}>import</span> <span className={styles.var}>FeatureGrid</span> <span className={styles.kw}>from</span> <span className={styles.str}>'@/components/features'</span>;<br/>
        <span className={styles.kw}>import</span> <span className={styles.var}>{`{ getAnalyticsData }`}</span> <span className={styles.kw}>from</span> <span className={styles.str}>'@/lib/db/queries'</span>;<br/><br/>
        
        <span className={styles.cmt}>/**<br/> * Server Component optimized for Edge runtime with streaming.<br/> * Handles dynamic data fetching based on geo-location headers.<br/> */</span><br/>
        <span className={styles.kw}>export const</span> <span className={styles.var}>runtime</span> = <span className={styles.str}>'edge'</span>;<br/>
        <span className={styles.kw}>export const</span> <span className={styles.var}>revalidate</span> = <span className={styles.num}>3600</span>;<br/><br/>
        
        <span className={styles.kw}>export default async function</span> <span className={styles.fn}>HomePage</span>() {'{'}<br/>
        {'  '}<span className={styles.kw}>const</span> <span className={styles.var}>headersList</span> = <span className={styles.fn}>headers</span>();<br/>
        {'  '}<span className={styles.kw}>const</span> <span className={styles.var}>country</span> = <span className={styles.var}>headersList</span>.<span className={styles.fn}>get</span>(<span className={styles.str}>'x-vercel-ip-country'</span>) || <span className={styles.str}>'US'</span>;<br/>
        {'  '}<span className={styles.kw}>const</span> <span className={styles.var}>regionData</span> = <span className={styles.kw}>await</span> <span className={styles.fn}>getAnalyticsData</span>(<span className={styles.var}>country</span>);<br/><br/>

        {'  '}<span className={styles.kw}>return</span> (<br/>
        {'    '}&lt;<span className={styles.tag}>main</span> <span className={styles.var}>className</span>=<span className={styles.str}>"flex min-h-screen flex-col overflow-hidden bg-black"</span>&gt;<br/>
        {'      '}&lt;<span className={styles.tag}>div</span> <span className={styles.var}>className</span>=<span className={styles.str}>"absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]"</span> /&gt;<br/>
        {'      '}<br/>
        {'      '}&lt;<span className={styles.tag}>Suspense</span> <span className={styles.var}>fallback</span>={'{'}&lt;<span className={styles.tag}>HeroSkeleton</span> /&gt;{'}'}&gt;<br/>
        {'        '}&lt;<span className={styles.tag}>HeroSection</span> <span className={styles.var}>data</span>={'{'}regionData{'}'} <span className={styles.var}>priority</span> /&gt;<br/>
        {'      '}&lt;/<span className={styles.tag}>Suspense</span>&gt;<br/><br/>

        {'      '}&lt;<span className={styles.tag}>section</span> <span className={styles.var}>className</span>=<span className={styles.str}>"relative z-10 py-32"</span>&gt;<br/>
        {'        '}&lt;<span className={styles.tag}>FeatureGrid</span> <span className={styles.var}>features</span>={'{'}<span className={styles.var}>regionData</span>.features{'}'} /&gt;<br/>
        {'      '}&lt;/<span className={styles.tag}>section</span>&gt;<br/>
        {'    '}&lt;/<span className={styles.tag}>main</span>&gt;<br/>
        {'  '});<br/>
        {'}'}
      </>
    ),
    ai: (
      <>
        <span className={styles.cmt}># --- backend/ai_engine/rag_pipeline.py ---</span><br/><br/>
        <span className={styles.kw}>import</span> <span className={styles.var}>os</span><br/>
        <span className={styles.kw}>from</span> <span className={styles.var}>typing</span> <span className={styles.kw}>import</span> <span className={styles.var}>List</span>, <span className={styles.var}>Dict</span><br/>
        <span className={styles.kw}>from</span> <span className={styles.var}>langchain.embeddings</span> <span className={styles.kw}>import</span> <span className={styles.var}>OpenAIEmbeddings</span><br/>
        <span className={styles.kw}>from</span> <span className={styles.var}>langchain.vectorstores</span> <span className={styles.kw}>import</span> <span className={styles.var}>SupabaseVectorStore</span><br/>
        <span className={styles.kw}>from</span> <span className={styles.var}>supabase.client</span> <span className={styles.kw}>import</span> <span className={styles.var}>create_client</span><br/><br/>
        
        <span className={styles.cmt}># Initialize Neural Core Connections</span><br/>
        <span className={styles.var}>supabase_url</span> = <span className={styles.var}>os</span>.<span className={styles.var}>environ</span>.<span className={styles.fn}>get</span>(<span className={styles.str}>"SUPABASE_URL"</span>)<br/>
        <span className={styles.var}>supabase_key</span> = <span className={styles.var}>os</span>.<span className={styles.var}>environ</span>.<span className={styles.fn}>get</span>(<span className={styles.str}>"SUPABASE_SERVICE_KEY"</span>)<br/>
        <span className={styles.var}>supabase</span> = <span className={styles.fn}>create_client</span>(<span className={styles.var}>supabase_url</span>, <span className={styles.var}>supabase_key</span>)<br/><br/>

        <span className={styles.kw}>class</span> <span className={styles.fn}>NeuralRAGSystem</span>:<br/>
        {'  '}<span className={styles.str}>"""Handles context retrieval and LLM augmentation."""</span><br/><br/>
        
        {'  '}<span className={styles.kw}>def</span> <span className={styles.fn}>__init__</span>(<span className={styles.var}>self</span>):<br/>
        {'    '}<span className={styles.var}>self</span>.<span className={styles.var}>embeddings</span> = <span className={styles.fn}>OpenAIEmbeddings</span>(model=<span className={styles.str}>"text-embedding-3-large"</span>)<br/>
        {'    '}<span className={styles.var}>self</span>.<span className={styles.var}>vector_store</span> = <span className={styles.fn}>SupabaseVectorStore</span>(<br/>
        {'      '}client=<span className={styles.var}>supabase</span>,<br/>
        {'      '}embedding=<span className={styles.var}>self</span>.<span className={styles.var}>embeddings</span>,<br/>
        {'      '}table_name=<span className={styles.str}>"shrevia_knowledge_base"</span>,<br/>
        {'      '}query_name=<span className={styles.str}>"match_documents"</span><br/>
        {'    '})<br/><br/>

        {'  '}<span className={styles.kw}>async def</span> <span className={styles.fn}>process_query</span>(<span className={styles.var}>self</span>, <span className={styles.var}>user_query</span>: <span className={styles.fn}>str</span>) -&gt; <span className={styles.fn}>Dict</span>:<br/>
        {'    '}<span className={styles.fn}>print</span>(<span className={styles.str}>f"Analysing query vector: {'{'}user_query{'}'}"</span>)<br/>
        {'    '}<span className={styles.cmt}># 1. Retrieve relevant context using HNSW index</span><br/>
        {'    '}<span className={styles.var}>docs</span> = <span className={styles.var}>self</span>.<span className={styles.var}>vector_store</span>.<span className={styles.fn}>similarity_search</span>(<span className={styles.var}>user_query</span>, k=<span className={styles.num}>5</span>)<br/>
        {'    '}<span className={styles.var}>context_str</span> = <span className={styles.str}>"\n"</span>.<span className={styles.fn}>join</span>([d.page_content <span className={styles.kw}>for</span> d <span className={styles.kw}>in</span> <span className={styles.var}>docs</span>])<br/><br/>
        {'    '}<span className={styles.kw}>return</span> {'{'}<span className={styles.str}>"status"</span>: <span className={styles.str}>"ready"</span>, <span className={styles.str}>"context"</span>: <span className={styles.var}>context_str</span>{'}'}
      </>
    ),
    mobile: (
      <>
        <span className={styles.cmt}>// --- mobile/lib/features/dashboard/glass_dashboard.dart ---</span><br/><br/>
        <span className={styles.kw}>import</span> <span className={styles.str}>'package:flutter/material.dart'</span>;<br/>
        <span className={styles.kw}>import</span> <span className={styles.str}>'package:flutter_riverpod/flutter_riverpod.dart'</span>;<br/>
        <span className={styles.kw}>import</span> <span className={styles.str}>'package:shrevia_ui_kit/glass_components.dart'</span>;<br/>
        <span className={styles.kw}>import</span> <span className={styles.str}>'../../domain/analytics_provider.dart'</span>;<br/><br/>
        
        <span className={styles.kw}>class</span> <span className={styles.fn}>GlassDashboardScreen</span> <span className={styles.kw}>extends</span> <span className={styles.fn}>ConsumerWidget</span> {'{'}<br/>
        {'  '}<span className={styles.kw}>const</span> <span className={styles.fn}>GlassDashboardScreen</span>({'({Key? key})'}) : <span className={styles.kw}>super</span>(key: key);<br/><br/>

        {'  '}<span className={styles.tag}>@override</span><br/>
        {'  '}<span className={styles.kw}>Widget</span> <span className={styles.fn}>build</span>(<span className={styles.var}>BuildContext</span> context, <span className={styles.var}>WidgetRef</span> ref) {'{'}<br/>
        {'    '}<span className={styles.kw}>final</span> <span className={styles.var}>analyticsAsync</span> = ref.<span className={styles.fn}>watch</span>(analyticsProvider);<br/><br/>
        
        {'    '}<span className={styles.kw}>return</span> <span className={styles.fn}>Scaffold</span>(<br/>
        {'      '}backgroundColor: <span className={styles.var}>Colors</span>.black,<br/>
        {'      '}body: <span className={styles.fn}>Stack</span>(<br/>
        {'        '}children: [<br/>
        {'          '}<span className={styles.cmt}>// Background Aurora Gradient</span><br/>
        {'          '}<span className={styles.fn}>Positioned</span>.fill(<br/>
        {'            '}child: <span className={styles.fn}>AnimatedAuroraBackground</span>(),<br/>
        {'          '}),<br/><br/>
        {'          '}<span className={styles.cmt}>// Main Scrollable Content</span><br/>
        {'          '}<span className={styles.fn}>CustomScrollView</span>(<br/>
        {'            '}slivers: [<br/>
        {'              '}<span className={styles.fn}>SliverAppBar</span>.large(<br/>
        {'                '}title: <span className={styles.fn}>Text</span>(<span className={styles.str}>"Overview"</span>),<br/>
        {'                '}flexibleSpace: <span className={styles.fn}>GlassFlexibleSpace</span>(blur: <span className={styles.num}>20</span>),<br/>
        {'              '}),<br/>
        {'            '}],<br/>
        {'          '}),<br/>
        {'        '}],<br/>
        {'      '}),<br/>
        {'    '});<br/>
        {'  }'}<br/>
        {'}'}
      </>
    ),
    backend: (
      <>
        <span className={styles.cmt}># --- infrastructure/terraform/main.tf ---</span><br/><br/>
        <span className={styles.kw}>terraform</span> {'{'}<br/>
        {'  '}<span className={styles.kw}>required_providers</span> {'{'}<br/>
        {'    '}<span className={styles.var}>aws</span> = {'{'} <span className={styles.var}>source</span> = <span className={styles.str}>"hashicorp/aws"</span>; <span className={styles.var}>version</span> = <span className={styles.str}>"~&gt; 5.0"</span> {'}'}<br/>
        {'    '}<span className={styles.var}>docker</span> = {'{'} <span className={styles.var}>source</span> = <span className={styles.str}>"kreuzwerker/docker"</span>; <span className={styles.var}>version</span> = <span className={styles.str}>"~&gt; 3.0"</span> {'}'}<br/>
        {'  '}{'}'}<br/>
        {'}'}<br/><br/>

        <span className={styles.cmt}># Serverless Event Bus for Microservices</span><br/>
        <span className={styles.kw}>resource</span> <span className={styles.str}>"aws_cloudwatch_event_bus"</span> <span className={styles.str}>"shrevia_bus"</span> {'{'}<br/>
        {'  '}<span className={styles.var}>name</span> = <span className={styles.str}>"shrevia-core-events-prod"</span><br/>
        {'}'}<br/><br/>

        <span className={styles.cmt}># Docker Container Definition for Python AI Worker</span><br/>
        <span className={styles.kw}>resource</span> <span className={styles.str}>"docker_image"</span> <span className={styles.str}>"ai_worker"</span> {'{'}<br/>
        {'  '}<span className={styles.var}>name</span> = <span className={styles.str}>" ghcr.io/shrevia/ai-worker:latest"</span><br/>
        {'  '}<span className={styles.var}>keep_locally</span> = <span className={styles.kw}>false</span><br/>
        {'}'}<br/><br/>
        
        <span className={styles.cmt}># Supabase Auth & DB Connection</span><br/>
        <span className={styles.kw}>data</span> <span className={styles.str}>"aws_ssm_parameter"</span> <span className={styles.str}>"supabase_key"</span> {'{'}<br/>
        {'  '}<span className={styles.var}>name</span> = <span className={styles.str}>"/prod/supabase/service_role_key"</span><br/>
        {'  '}<span className={styles.var}>with_decryption</span> = <span className={styles.kw}>true</span><br/>
        {'}'}<br/>
      </>
    )
  };

  return (
    <div className={styles.homeWrapper}>
      <div className={styles.noiseOverlay} />

      {/* 1. HERO SECTION */}
      <section className={styles.heroSection}>
        <div className={styles.heroGlow} />
        <div className={styles.auroraBg} />

        <div className={styles.heroContainer}>
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>
              Go Beyond <br />
              Technology.
            </h1>
            <p className={styles.heroSubtitle}>
              Shrevia defines what's next. We engineer scalable digital 
              ecosystems by merging human creativity with machine intelligence.
            </p>
            <div className={styles.btnGroup}>
              <Link href="/contact" className={styles.buttonAnchor}>
              <button className={styles.primaryBtn}>
                Start Your Journey <ArrowRight style={{ display:'none', marginLeft:8 }} size={18}/>
              </button>
              </Link>
              {/* <button className={styles.secondaryBtn}>View Portfolio</button> */}
            </div>
          </div>
        </div>
      </section>

      <IconSphere />

      {/* 2. MARQUEE SECTION */}
      <section className={styles.marqueeSection}>
        <div className={styles.marqueeTrack}>
          {[1, 2].map((loop) => (
            <React.Fragment key={loop}>
              <div className={styles.marqueeItem}><Icons.NextJS /> NEXT.JS</div>
              <div className={styles.marqueeItem}><Icons.OpenAI /> OPENAI</div>
              <div className={styles.marqueeItem}><Icons.Flutter /> FLUTTER</div>
              <div className={styles.marqueeItem}><Icons.Supabase /> SUPABASE</div>
              <div className={styles.marqueeItem}><Icons.Tailwind /> TAILWIND</div>
              <div className={styles.marqueeItem}><Icons.React /> REACT</div>
              <div className={styles.marqueeItem}><Icons.Python /> PYTHON</div>
              <div className={styles.marqueeItem}><Icons.Figma /> FIGMA</div>
              <div className={styles.marqueeItem}><Icons.Docker /> DOCKER</div>
              <div className={styles.marqueeItem}><Icons.AWS /> AWS</div>
              <div className={styles.marqueeItem}><Icons.Vercel /> VERCEL</div>
              <div className={styles.marqueeItem}><Icons.NodeJS /> NODE.JS</div>
            </React.Fragment>
          ))}
        </div>
      </section>

      {/* 3. BENTO GRID */}
      <section className={styles.gridSection}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionTag}>The Shrevia Standard</span>
          <h2 className={styles.sectionTitle}>Engineered for Excellence.</h2>
        </div>

        <div
          className={styles.bentoGrid}
          ref={gridRef}
          onMouseMove={handleMouseMove}
        >
          {/* 1. LEFT TALL */}
          <div className={`${styles.glassCard} ${styles.tallCard}`}>
            <div
              className={styles.cardImageBg}
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop')`,
              }}
            />
            <div className={styles.cardOverlay} />
            <div className={styles.cardBadge}>WebGL Core</div>

            <div className={styles.cardContent}>
              <h3 className={styles.cardTitle}>Immersive Web</h3>
              <p className={styles.cardDesc}>
                Break the mold with 3D interfaces. Fluid experiences using Next.js 15.
              </p>
            </div>
          </div>

          {/* 2. MIDDLE TOP */}
          <div className={`${styles.glassCard} ${styles.wideCard}`}>
            <div
              className={styles.cardImageBg}
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1200&auto=format&fit=crop')`,
              }}
            />
            <div className={styles.cardOverlay} />
            <div className={styles.cardBadge}>AI Agents</div>

            <div className={styles.cardContent}>
              <h3 className={styles.cardTitle}>Neural Intelligence</h3>
              <p className={styles.cardDesc}>
                Deploy custom LLM agents that think, adapt, and automate complex workflows.
              </p>
            </div>
          </div>

          {/* 3. RIGHT TALL */}
          <div
            className={`${styles.glassCard} ${styles.tallCard}`}
            style={{ gridColumn: "4" }}
          >
            <div
              className={styles.cardImageBg}
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1200&auto=format&fit=crop')`,
              }}
            />
            <div className={styles.cardOverlay} />
            <div className={styles.cardBadge}>Mobile</div>

            <div className={styles.cardContent}>
              <h3 className={styles.cardTitle}>Native First</h3>
              <p className={styles.cardDesc}>
                High-performance iOS & Android apps built for speed and scale.
              </p>
            </div>
          </div>

          {/* 4. MIDDLE BOTTOM LEFT */}
          <div
            className={`${styles.glassCard} ${styles.standardCard}`}
            style={{ gridColumn: "2" }}
          >
            <div
              className={styles.cardImageBg}
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200&auto=format&fit=crop')`,
              }}
            />
            <div className={styles.cardOverlay} />
            <div className={styles.cardBadge}>Cloud</div>

            <div className={styles.cardContent}>
              <h3 className={styles.cardTitle}>Serverless</h3>
              <p className={styles.cardDesc}>AWS & Supabase Scale.</p>
            </div>
          </div>

          {/* 5. MIDDLE BOTTOM RIGHT */}
          <div
            className={`${styles.glassCard} ${styles.standardCard}`}
            style={{ gridColumn: "3" }}
          >
            <div
              className={styles.cardImageBg}
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1200&auto=format&fit=crop')`,
              }}
            />
            <div className={styles.cardOverlay} />
            <div className={styles.cardBadge}>Security</div>

            <div className={styles.cardContent}>
              <h3 className={styles.cardTitle}>Fortified</h3>
              <p className={styles.cardDesc}>Enterprise grade.</p>
            </div>
          </div>
        </div>
      </section>

<section className={styles.myAutomationSection}>
  <AutomationSection />
</section>
    </div>
  );
};

function AutomationSection() {
  const [activeService, setActiveService] = useState(services[1]);

  return (
    <div className={`${styles.bgGlassyClean} ${styles.compactAutomation}`}>
      
      {/* Dynamic Background Grid */}
      <div className={styles.gridMesh}></div>
      <div className={styles.ambientGlow}></div>

      <div className={styles.uiLayout}>
        
        {/* Header HUD */}
        <div className={styles.headerBlock}>
          <div className={styles.sysStatus}>
            <Radio size={14} className={styles.blinkIcon} /> SYSTEM ONLINE
          </div>
          <h1 className={styles.mainHeading}>CORE ARCHITECTURE</h1>
          <div className={styles.headerLine}></div>
        </div>

        <section className={styles.automationWrapper}>
          <div className={styles.layoutGrid}>
            
            {/* --- TOP ROW --- */}
            <div className={styles.topRow}>
              {services.slice(0, 3).map((service) => (
                <button key={service.id} className={styles.controlPanel} onMouseEnter={() => setActiveService(service)}>
                  <div className={styles.panelInner}>
                    <div className={styles.premiumIconWell}>
                      <div className={styles.iconHolo}>{service.icon}</div>
                    </div>
                  </div>
                  <div className={styles.activeBorderOverlay}></div>
                </button>
              ))}
            </div>

            {/* --- LEFT COL --- */}
            <div className={styles.leftCol}>
              {services.slice(3, 5).map((service) => (
                <button key={service.id} className={styles.controlPanel} onMouseEnter={() => setActiveService(service)}>
                  <div className={styles.panelInner}>
                    <div className={styles.premiumIconWell}>
                      <div className={styles.iconHolo}>{service.icon}</div>
                    </div>
                  </div>
                  <div className={styles.activeBorderOverlay}></div>
                </button>
              ))}
            </div>

            {/* --- CENTER DISPLAY (THE BRAIN) --- */}
            <div className={styles.centerConsole}>
                <div className={styles.consoleScreen}>
                  
                  {/* Screen Header */}
                  <div className={styles.screenHeader}>
                     <div className={styles.screenTab}>
                        <Cpu size={12} /> MODULE_{activeService.id}
                     </div>
                     <div className={styles.screenIcons}>
                        <Terminal size={14} /> <Activity size={14} />
                     </div>
                  </div>

                  {/* Main Screen Content */}
                  <div key={activeService.id} className={styles.screenContent}>
                      
                      {/* Large Background Ghost Icon */}
                      <div className={styles.largeIconGhost}>
                        {activeService.icon}
                      </div>

                      {/* Main Title Area */}
                      <div className={styles.titleWrapper}>
                        <div className={styles.titleIcon}>{activeService.icon}</div>
                        <h2 className={styles.screenTitle}>{activeService.title}</h2>
                      </div>
                      
                      <div className={styles.separator}>
                        <div className={styles.separatorLoad}></div>
                      </div>
                      
                      <p className={styles.screenDesc}>{activeService.desc}</p>
                      
                      {/* Premium Metrics Visualization */}
                      <div className={styles.dataMetrics}>
                        <div className={styles.metric}>
                           <span className={styles.label}>Optimization</span>
                           <div className={styles.barContainer}><div className={styles.barFill} style={{width: '98%'}}></div></div>
                        </div>
                        <div className={styles.metric}>
                           <span className={styles.label}>Power Draw</span>
                           <div className={styles.barContainer}><div className={styles.barFill} style={{width: '15%'}}></div></div>
                        </div>
                      </div>

                      {/* Top Right Corner Icon (Inside Screen) */}
                      <div className={styles.cornerScreenIcon}>
                        {activeService.icon}
                      </div>
                  </div>

                  {/* Animated Grid Overlay inside Screen */}
                  <div className={styles.screenGrid}></div>
                  <div className={styles.scanLine}></div>
                </div>
                
                {/* Outer Glow of Console */}
                <div className={styles.consoleGlow}></div>
            </div>

            {/* --- RIGHT COL --- */}
            <div className={styles.rightCol}>
              {services.slice(5, 7).map((service) => (
                <button key={service.id} className={styles.controlPanel} onMouseEnter={() => setActiveService(service)}>
                  <div className={styles.panelInner}>
                    <div className={styles.premiumIconWell}>
                      <div className={styles.iconHolo}>{service.icon}</div>
                    </div>
                  </div>
                  <div className={styles.activeBorderOverlay}></div>
                </button>
              ))}
            </div>

            {/* --- BOTTOM ROW --- */}
            <div className={styles.bottomRow}>
              {services.slice(7, 10).map((service) => (
                <button key={service.id} className={styles.controlPanel} onMouseEnter={() => setActiveService(service)}>
                  <div className={styles.panelInner}>
                    <div className={styles.premiumIconWell}>
                      <div className={styles.iconHolo}>{service.icon}</div>
                    </div>
                  </div>
                  <div className={styles.activeBorderOverlay}></div>
                </button>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
    
  );
}
  

export default HomePage;