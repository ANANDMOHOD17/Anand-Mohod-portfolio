'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  ArrowUpRight,
  Code2,
  Cpu,
  Database,
  ExternalLink,
  Github,
  Globe,
  Layers,
  Server,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { useReducedMotion } from 'framer-motion';
import { cn, getAssetPath } from '@/lib/utils';

function getTechIcon(tag: string) {
  const t = tag.toLowerCase();
  if (t.includes('react') || t.includes('vite') || t.includes('tailwind') || t.includes('css') || t.includes('html') || t.includes('typescript')) {
    return Code2;
  }
  if (t.includes('sql') || t.includes('mongo') || t.includes('postgres') || t.includes('indexeddb')) {
    return Database;
  }
  if (t.includes('python') || t.includes('node') || t.includes('express') || t.includes('flask') || t.includes('fastapi')) {
    return Server;
  }
  if (t.includes('gemini') || t.includes('ai') || t.includes('speech')) {
    return Sparkles;
  }
  if (t.includes('leaflet') || t.includes('api') || t.includes('pwa') || t.includes('chart')) {
    return Globe;
  }
  if (t.includes('canvas')) {
    return Cpu;
  }
  return Terminal;
}

// ============================================================================
// 📁 PROJECT DATA SCHEMA & REPOSITORY
// ----------------------------------------------------------------------------
// To add, edit, or remove projects, simply modify this array.
// The carousel counter ("X / Y"), active centering, badges, and controls
// automatically reflect the contents of this array.
// ============================================================================
export interface PortfolioProject {
  index: string;
  badge: string;
  year: string;
  event: string;
  status: string;
  code?: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  role: string;
  image?: string;
  caseStudyUrl: string;
  liveUrl?: string | null;
  githubUrl?: string | null;
}

export const selectedProjectsData: PortfolioProject[] = [
  {
    index: '01',
    badge: 'HEALTHTECH · FULL STACK',
    year: '2026',
    event: 'Sanjeevan Multispecialty Hospital, Yavatmal',
    status: 'Live Deployment',
    code: 'HP-26',
    title: 'HealPath – Sanjeevan Hospital',
    subtitle: 'Smart Hospital OPD, Live Queue & Clinical Care Portal',
    description:
      'Digital healthcare and OPD portal built for Sanjeevan Multispecialty Hospital, Yavatmal, enabling online 4-step OPD appointment booking, 26+ verified consultant discovery, live token tracking, QR entrance check-in, trilingual UI, and an AI voice assistant.',
    tags: ['React 18', 'Vite', 'Tailwind CSS', 'FastAPI', 'SQLAlchemy', 'PostgreSQL', 'Google Gemini'],
    role: 'Full-Stack Developer (Team BuildBridge) — Contributed to the clinical care portal, OPD appointment and queue workflows, QR check-in experience, and responsive multilingual UI.',
    image: '/images/projects/healpath-preview.jpg',
    caseStudyUrl: '/projects/healpath-sanjeevan-hospital',
    liveUrl: 'https://sanketlinganwar-glitch.github.io/HealPath/',
    githubUrl: 'https://github.com/sanketlinganwar-glitch/HealPath',
  },
  {
    index: '02',
    badge: 'AGRITECH · WEB APPLICATION',
    year: '2026',
    event: 'Citrus Nursery Screening Platform',
    status: 'Live Deployment',
    code: 'SNS-26',
    title: 'Santra Scan',
    subtitle: 'Smart Orange Sapling Quality Assessment',
    description:
      'Trilingual (Marathi, Hindi, English) web application for Vidarbha citrus nurseries and farmers featuring a 4-angle photo quality gate, client-side HSV visual screening, ICAR-CCRI Orange Book guides, live Nagpur weather risk advisories, and QR plant passports.',
    tags: ['React.js', 'Vite', 'Tailwind CSS', 'HTML5 Canvas', 'PWA', 'Open-Meteo API', 'Web Speech API'],
    role: 'Full-Stack & UI Developer — Built the trilingual PWA interface, Canvas-based photo quality gate and visual screening workflow, interactive Orange Book, QR passport preview, and PDF reporting.',
    image: '/images/projects/santra-scan.jpg',
    caseStudyUrl: '/projects/santra-scan',
    liveUrl: 'https://anandmohod17.github.io/Santra_scan/',
    githubUrl: null,
  },
  {
    index: '03',
    badge: 'AGRITECH · DIGITAL ADVISORY',
    year: '2026',
    event: 'Agriculture Technology Platform',
    status: 'Completed',
    code: 'KSC-26',
    title: 'KrushiScan',
    subtitle: 'Smart Agriculture Guidance & Advisory Platform',
    description:
      'Domain-focused agricultural digital platform delivering localized crop advisories, mandi market price intelligence, urgent weather notifications, and farming best practices through an accessible user-friendly interface.',
    tags: ['React.js', 'JavaScript', 'Node.js', 'Express.js', 'REST APIs', 'CSS3'],
    role: 'Full-Stack Developer — Built accessible mobile-first interfaces, structured agricultural information architecture, and implemented real-time advisory alert feeds.',
    image: '/images/projects/krushiscan.jpg',
    caseStudyUrl: '/projects/krushiscan',
    liveUrl: 'https://sanketlinganwar-glitch.github.io/KrushiScan2.0/',
    githubUrl: 'https://github.com/sanketlinganwar-glitch/KrushiScan2.0',
  },
  {
    index: '04',
    badge: 'REAL ESTATE · RENTAL PLATFORM',
    year: '2026',
    event: 'Rental Property Platform',
    status: 'Live Deployment',
    code: 'RTG-26',
    title: 'RentoGo',
    subtitle: 'Luxury Rental Real Estate & Property Discovery Platform',
    description:
      'Modern rental property discovery platform simplifying how users explore rental homes across Maharashtra with location, property-type, and budget search, interactive Leaflet map discovery, favorites, and user authentication.',
    tags: ['React 18', 'Vite', 'Leaflet.js', 'Node.js', 'Express.js', 'MongoDB'],
    role: 'Full-Stack Developer — Built the responsive rental discovery interface, interactive Leaflet map search, property listing submission with draggable coordinates, favorites sync, and Express/MongoDB backend.',
    image: '/images/projects/rentogo.jpg',
    caseStudyUrl: '/projects/rentogo',
    liveUrl: 'https://anandmohod17.github.io/RentoGo/',
    githubUrl: 'https://github.com/ANANDMOHOD17/RentoGo',
  },
  {
    index: '05',
    badge: 'FULL STACK · RETAIL ERP & POS',
    year: '2026',
    event: 'Single-Store Grocery ERP & POS',
    status: 'Live Deployment',
    code: 'AP-26',
    title: 'Aditya Provisions',
    subtitle: 'Smart Grocery Store Management System',
    description:
      'A full-stack retail management application designed for Aditya Provisions, featuring inventory management, POS billing with GST and Credit/Udhaar, supplier and customer management, purchase tracking, expiry alerts, and 12 financial reports.',
    tags: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Node.js', 'Express.js', 'MySQL / SQLite', 'IndexedDB'],
    role: 'Full-Stack Developer — Built the React/TypeScript ERP interface, Express REST API, 16-table MySQL/SQLite database schema, IndexedDB standalone fallback, IST/INR POS billing & A4/thermal invoices, and batch expiry tracking.',
    image: '/images/projects/aditya-provisions.jpg',
    caseStudyUrl: '/projects/aditya-provisions',
    liveUrl: 'https://anandmohod17.github.io/Smart-grocery-system/',
    githubUrl: 'https://github.com/ANANDMOHOD17/Smart-grocery-system',
  },
  {
    index: '06',
    badge: 'AGRITECH · FULL STACK',
    year: '2026',
    event: 'Agricultural Market Intelligence Platform',
    status: 'Live Deployment',
    code: 'MM-26',
    title: 'MANDI_MITRA',
    subtitle: 'Smart Mandi Price Advisor & National Agriculture Market Atlas',
    description:
      'Full-stack agricultural market intelligence platform helping farmers maximize net returns across 51 Indian mandis and 31 commodities using Haversine logistics estimation, Leaflet Market Atlas heatmaps, live AGMARKNET feeds, and a multilingual chatbot.',
    tags: ['Python', 'Flask', 'JavaScript', 'Tailwind CSS', 'Leaflet.js', 'Chart.js', 'AGMARKNET API'],
    role: 'Full-Stack & GIS Developer — Built the Flask REST APIs and static client engine, Haversine net-return ranking, interactive Leaflet Market Atlas, Chart.js analytics, live AGMARKNET feed integration, and 6-language UI.',
    image: '/images/projects/mandi-mitra.jpg',
    caseStudyUrl: '/projects/mandi-mitra',
    liveUrl: 'https://anandmohod17.github.io/MANDI_MITRA/',
    githubUrl: 'https://github.com/ANANDMOHOD17/MANDI_MITRA',
  },
  {
    index: '07',
    badge: 'COMPUTER VISION · DESKTOP AI',
    year: '2026',
    event: 'Desktop Computer Vision App',
    status: 'Completed',
    code: 'HGV-26',
    title: 'AI Hand Gesture Volume Controller',
    subtitle: 'Real-Time 21-Landmark Palm Openness Audio Controller',
    description:
      'Windows desktop app using your webcam, OpenCV, and MediaPipe 21-landmark HandLandmarker tracking to continuously estimate palm openness and smoothly adjust Windows Master Volume via Core Audio (WASAPI) with an optional PySide6 GUI.',
    tags: ['Python', 'OpenCV', 'MediaPipe', 'NumPy', 'PyCaw', 'comtypes', 'PySide6', 'Pytest'],
    role: 'Python & Computer Vision Developer — Built the MediaPipe 21-landmark palm openness estimator, EMA volume smoother, Windows WASAPI PyCaw controller, OpenCV HUD, optional PySide6 dashboard, and 23 Pytest unit tests.',
    image: '/images/projects/hand-gesture-volume-controller.jpg',
    caseStudyUrl: '/projects/ai-hand-gesture-volume-controller',
    liveUrl: null,
    githubUrl: 'https://github.com/ANANDMOHOD17/Palm-vol',
  },
];

export default function ProjectsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [sidePadding, setSidePadding] = useState<number>(0);
  const [isVisible, setIsVisible] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const scrollTimeoutRef = useRef<number | null>(null);

  // Drag-to-scroll state
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const scrollLeftRef = useRef(0);
  const hasDraggedRef = useRef(false);

  const totalProjects = selectedProjectsData.length;

  // IntersectionObserver to handle smooth fade-up on scroll into view (pre-reveal)
  useEffect(() => {
    const handleReveal = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (!detail?.id || detail.id === 'projects') {
        setIsVisible(true);
      }
    };

    if (sectionRef.current?.classList.contains('is-visible')) {
      setIsVisible(true);
    }
    window.addEventListener('reveal-section', handleReveal);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -10% 0px',
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      observer.disconnect();
      window.removeEventListener('reveal-section', handleReveal);
    };
  }, []);

  // Compute horizontal side padding to center active card on all screen widths
  const updatePadding = useCallback(() => {
    if (!carouselRef.current) return;
    const containerWidth = carouselRef.current.clientWidth;
    const sampleCard = cardRefs.current[0];
    if (sampleCard) {
      const cardWidth = sampleCard.clientWidth;
      const padding = Math.max(16, (containerWidth - cardWidth) / 2);
      setSidePadding(padding);
    }
  }, []);

  useEffect(() => {
    updatePadding();
    let resizeTimer: NodeJS.Timeout;
    const debouncedResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(updatePadding, 100);
    };
    window.addEventListener('resize', debouncedResize);

    const observer =
      typeof ResizeObserver !== 'undefined' && carouselRef.current
        ? new ResizeObserver(() => updatePadding())
        : null;
    if (observer && carouselRef.current) {
      observer.observe(carouselRef.current);
    }

    return () => {
      clearTimeout(resizeTimer);
      window.removeEventListener('resize', debouncedResize);
      observer?.disconnect();
    };
  }, [updatePadding]);

  // Smooth scroll to a target card
  const scrollToIndex = useCallback((index: number) => {
    const clampedIndex = Math.max(0, Math.min(totalProjects - 1, index));
    const container = carouselRef.current;
    const targetCard = cardRefs.current[clampedIndex];
    if (!container || !targetCard) return;

    const containerWidth = container.clientWidth;
    const cardLeft = targetCard.offsetLeft;
    const cardWidth = targetCard.offsetWidth;
    const targetScrollLeft = cardLeft - (containerWidth - cardWidth) / 2;

    container.scrollTo({
      left: Math.max(0, targetScrollLeft),
      behavior: 'smooth',
    });
    setCurrentIndex(clampedIndex);
  }, [totalProjects]);

  // Listen for scroll events to update counter & active card index
  const handleScroll = useCallback(() => {
    if (scrollTimeoutRef.current) {
      cancelAnimationFrame(scrollTimeoutRef.current);
    }
    scrollTimeoutRef.current = requestAnimationFrame(() => {
      const container = carouselRef.current;
      if (!container) return;

      const containerCenter = container.scrollLeft + container.clientWidth / 2;
      let closestIndex = 0;
      let minDistance = Infinity;

      cardRefs.current.forEach((card, idx) => {
        if (!card) return;
        const cardCenter = card.offsetLeft + card.offsetWidth / 2;
        const distance = Math.abs(containerCenter - cardCenter);
        if (distance < minDistance) {
          minDistance = distance;
          closestIndex = idx;
        }
      });

      if (closestIndex !== currentIndex) {
        setCurrentIndex(closestIndex);
      }
    });
  }, [currentIndex]);

  // Keyboard navigation (ArrowLeft & ArrowRight)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Respond when user has focused within the section or active document
      if (
        sectionRef.current &&
        (sectionRef.current.contains(document.activeElement) ||
          document.activeElement === document.body)
      ) {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          scrollToIndex(currentIndex - 1);
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          scrollToIndex(currentIndex + 1);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, scrollToIndex]);

  // Mouse Drag to scroll handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    const container = carouselRef.current;
    if (!container) return;
    isDraggingRef.current = true;
    hasDraggedRef.current = false;
    startXRef.current = e.pageX - container.offsetLeft;
    scrollLeftRef.current = container.scrollLeft;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDraggingRef.current) return;
    const container = carouselRef.current;
    if (!container) return;
    const x = e.pageX - container.offsetLeft;
    const walk = (x - startXRef.current) * 1.3;
    if (Math.abs(walk) > 6) {
      hasDraggedRef.current = true;
    }
    container.scrollLeft = scrollLeftRef.current - walk;
  };

  const handleMouseUp = () => {
    isDraggingRef.current = false;
  };

  const handleMouseLeave = () => {
    isDraggingRef.current = false;
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-24 md:py-32 bg-[var(--bg)] text-[var(--text)] overflow-hidden selection:bg-[var(--accent)]/30 selection:text-[var(--accent-contrast)]"
    >
      {/* Background ambient lighting accents */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[360px] bg-gradient-to-r from-[var(--accent)]/10 via-[var(--accent-2)]/10 to-transparent blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[300px] bg-[var(--accent)]/5 blur-[120px] pointer-events-none rounded-full" />

      {/* SECTION HEADER CONTAINER */}
      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 md:mb-14 transition-all duration-700 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          {/* Left: Monospace Label & 3-line Headline */}
          <div className="space-y-3">
            <div className="font-mono text-xs sm:text-sm tracking-[0.24em] uppercase text-[var(--text-faint)] flex items-center gap-2">
              <span className="font-bold text-[var(--text)]">03</span>
              <span className="text-[var(--text-faint)]">/</span>
              <span>SELECTED WORK</span>
            </div>

            <h2
              className="font-sans font-extrabold text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] tracking-tight leading-[0.92] uppercase"
              style={{ fontFamily: 'var(--font-inter), -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}
            >
              <span className="block overflow-hidden">
                <span
                  className={cn(
                    'projects-heading__line projects-heading__line-1 inline-block',
                    (isVisible || prefersReducedMotion) && 'projects-heading__line--active'
                  )}
                >
                  IDEAS
                </span>
              </span>
              <span className="block overflow-hidden">
                <span
                  className={cn(
                    'projects-heading__line projects-heading__line-2 inline-block',
                    (isVisible || prefersReducedMotion) && 'projects-heading__line--active'
                  )}
                >
                  INTO
                </span>
              </span>
              <span className="block overflow-hidden">
                <span
                  className={cn(
                    'projects-heading__line projects-heading__line-3 inline-block',
                    (isVisible || prefersReducedMotion) && 'projects-heading__line--active'
                  )}
                >
                  REALITY.
                </span>
              </span>
            </h2>
          </div>

          {/* Right: Circular Navigation Buttons & Counter */}
          <div className="flex items-center gap-3 shrink-0 self-start md:self-end pb-2">
            <button
              type="button"
              onClick={() => scrollToIndex(currentIndex - 1)}
              disabled={currentIndex === 0}
              aria-label="Previous project"
              className="btn-outline w-12 h-12 rounded-full flex items-center justify-center hover:scale-105 active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:scale-100 shadow-[var(--shadow-sm)]"
            >
              <ChevronLeft className="w-5 h-5 text-current" />
            </button>

            {/* Counter: "2 / 7" style */}
            <div className="font-mono text-sm sm:text-base tracking-widest text-[var(--text-faint)] min-w-[4rem] text-center select-none">
              <span className="font-bold text-[var(--text)] text-base sm:text-lg">{currentIndex + 1}</span>
              <span className="text-[var(--text-faint)] mx-1.5">/</span>
              <span>{totalProjects}</span>
            </div>

            <button
              type="button"
              onClick={() => scrollToIndex(currentIndex + 1)}
              disabled={currentIndex === totalProjects - 1}
              aria-label="Next project"
              className="btn-outline w-12 h-12 rounded-full flex items-center justify-center hover:scale-105 active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:scale-100 shadow-[var(--shadow-sm)]"
            >
              <ChevronRight className="w-5 h-5 text-current" />
            </button>
          </div>
        </div>
      </div>

      {/* HORIZONTAL CAROUSEL CONTAINER */}
      <div
        className={`w-full transition-all duration-700 delay-150 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
      >
        <div
          ref={carouselRef}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="Selected Projects Carousel"
          onScroll={handleScroll}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseLeave}
          className="flex items-center gap-6 md:gap-8 overflow-x-auto scroll-smooth snap-x snap-mandatory py-6 select-none cursor-grab active:cursor-grabbing outline-none no-scrollbar [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
          style={{
            paddingLeft: sidePadding > 0 ? `${sidePadding}px` : 'calc(50vw - min(625px, 46vw))',
            paddingRight: sidePadding > 0 ? `${sidePadding}px` : 'calc(50vw - min(625px, 46vw))',
          }}
        >
          {selectedProjectsData.map((project, idx) => {
            const isActive = idx === currentIndex;
            const cardTotalStr = totalProjects < 10 ? `0${totalProjects}` : `${totalProjects}`;
            const cardIndexStr = idx + 1 < 10 ? `0${idx + 1}` : `${idx + 1}`;

            return (
              <div
                key={project.title + project.year}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                role="group"
                aria-roledescription="slide"
                aria-label={`Project ${idx + 1} of ${totalProjects}: ${project.title}`}
                onClick={() => {
                  if (!hasDraggedRef.current && !isActive) {
                    scrollToIndex(idx);
                  }
                }}
                className={`relative shrink-0 snap-center transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] motion-reduce:transition-none motion-reduce:transform-none ${
                  isActive
                    ? 'scale-100 opacity-100 z-10'
                    : 'scale-[0.94] md:scale-[0.95] opacity-75 md:opacity-85 hover:opacity-95 z-0 cursor-pointer'
                } w-[92vw] sm:w-[88vw] lg:w-[min(92vw,1120px)] xl:w-[min(90vw,1250px)]`}
              >
                {/* CARD CONTAINER */}
                <div className="group/card relative rounded-[24px] border border-[var(--border)] dark:border-[rgba(139,92,246,0.25)] hover:border-[var(--accent)]/60 bg-[var(--bg-elevated)] dark:bg-[#11111F] shadow-[var(--shadow-md)] hover:shadow-[0_24px_60px_rgba(121,87,255,0.18)] overflow-hidden transition-all duration-500 hover:-translate-y-1">
                  <div className="flex flex-col lg:flex-row lg:items-stretch min-h-[500px] lg:min-h-[540px]">
                    {/* ========================================================= */}
                    {/* LEFT PANEL (Large Website Preview — 60%) */}
                    {/* ========================================================= */}
                    <div className="w-full lg:w-[60%] flex flex-col justify-center p-4 sm:p-6 lg:p-7 bg-[#0c0d18] dark:bg-[#080810] relative overflow-hidden border-b lg:border-b-0 lg:border-r border-[var(--border)] dark:border-[rgba(139,92,246,0.22)]">
                      {/* Ambient purple radial glow & subtle grid */}
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(121,87,255,0.22),transparent_72%)] pointer-events-none" />
                      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(139,92,246,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(139,92,246,0.07)_1px,transparent_1px)] bg-[size:28px_28px] pointer-events-none opacity-50" />

                      {/* Subtle top bar inside visual stage */}
                      <div className="relative z-10 flex items-center justify-between gap-3 mb-3 sm:mb-4">
                        <span className="font-mono text-[11px] text-slate-400 tracking-widest font-medium">
                          {cardIndexStr} / {cardTotalStr}
                        </span>

                        {project.liveUrl && (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono text-emerald-300 bg-emerald-500/10 border border-emerald-400/25">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            <span>Live Preview</span>
                          </span>
                        )}
                      </div>

                      {/* Large Browser-Window Screenshot Frame */}
                      <div className="relative z-10 w-full my-auto">
                        <div className="relative w-full rounded-2xl overflow-hidden border border-violet-400/25 bg-[#11111F] shadow-[0_18px_48px_rgba(0,0,0,0.55),0_0_40px_rgba(121,87,255,0.18)] transition-all duration-500 ease-out group-hover/card:border-violet-400/50 group-hover/card:shadow-[0_22px_58px_rgba(0,0,0,0.65),0_0_54px_rgba(121,87,255,0.28)]">
                          {/* Browser Window Header */}
                          <div className="h-7 w-full bg-[#17172A] border-b border-white/10 px-3.5 flex items-center justify-between">
                            <div className="flex items-center gap-1.5">
                              <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                              <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                            </div>
                            <div className="h-4 px-3 rounded-full bg-[#0e0f1c] border border-white/10 flex items-center justify-center text-[10px] font-mono text-slate-300 tracking-wide">
                              {project.code ? project.code : 'portfolio.preview'}
                            </div>
                            <Layers className="w-3.5 h-3.5 text-slate-400" />
                          </div>

                          {/* Full-width 16:9 Screenshot Stage (no cropping, preserves original proportions) */}
                          <div className="relative w-full aspect-[16/9] overflow-hidden bg-[#080810]">
                            {project.image ? (
                              <Image
                                src={getAssetPath(project.image)}
                                alt={`Website screenshot preview for ${project.title}`}
                                fill
                                sizes="(max-width: 1024px) 92vw, 760px"
                                className="object-contain object-center transition-transform duration-700 ease-out group-hover/card:scale-[1.03]"
                                priority={idx === 0}
                              />
                            ) : (
                              <div className="w-full h-full flex flex-col justify-center items-center p-6 text-center bg-[#11111F]">
                                <div className="w-14 h-14 rounded-xl bg-violet-500/15 border border-violet-400/30 flex items-center justify-center mb-3 text-violet-300">
                                  <Layers className="w-7 h-7" />
                                </div>
                                <div className="w-3/4 h-2 bg-white/10 rounded-full mb-2" />
                                <div className="w-1/2 h-2 bg-violet-500/20 rounded-full" />
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* ========================================================= */}
                    {/* RIGHT PANEL (Project Details — 40%) */}
                    {/* ========================================================= */}
                    <div className="w-full lg:w-[40%] flex flex-col justify-between p-6 sm:p-7 lg:p-8 bg-[var(--bg-elevated)] dark:bg-[#11111F]">
                      <div className="space-y-4">
                        {/* Category Badge + Meta Row */}
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider text-[var(--accent)] dark:text-[#A78BFA] border border-[var(--accent)]/30 dark:border-[rgba(139,92,246,0.35)] bg-[var(--accent-soft)] dark:bg-[#17172A]">
                            {project.badge}
                          </span>

                          <div className="flex items-center gap-2 font-mono text-[11px] text-[var(--text-muted)]">
                            <span className="font-bold text-[var(--text)]">{project.year}</span>
                            <span className="text-[var(--border-strong)]">·</span>
                            <span className="text-[var(--success)] font-medium inline-flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-[var(--success)] animate-pulse" />
                              {project.status}
                            </span>
                          </div>
                        </div>

                        {/* Project Title & Subtitle */}
                        <div>
                          <h3
                            className="font-sans font-extrabold text-2xl sm:text-3xl text-[var(--text)] dark:text-[#F8FAFC] tracking-tight leading-[1.15]"
                            style={{ fontFamily: 'var(--font-inter), -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}
                          >
                            {project.title}
                          </h3>

                          <p className="text-xs sm:text-sm font-medium text-[var(--accent)] dark:text-[#A78BFA] leading-snug mt-1.5">
                            {project.subtitle}
                          </p>
                        </div>

                        {/* Project Description */}
                        <p className="text-sm text-[var(--text-muted)] dark:text-[#A1A1B5] leading-relaxed">
                          {project.description}
                        </p>

                        {/* Tech Stack Badges with Icons */}
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {project.tags.map((tag) => {
                            const TechIcon = getTechIcon(tag);
                            return (
                              <span
                                key={tag}
                                className="btn-outline inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-mono"
                              >
                                <TechIcon className="w-3 h-3 shrink-0 opacity-85" />
                                <span>{tag}</span>
                              </span>
                            );
                          })}
                        </div>

                        {/* Role / Contribution */}
                        <div className="text-xs sm:text-[13px] leading-relaxed border-t border-[var(--border)] pt-3.5">
                          <span className="font-semibold text-[var(--text)] dark:text-[#F8FAFC]">Role: </span>
                          <span className="text-[var(--text-muted)] dark:text-[#A1A1B5]">{project.role}</span>
                        </div>
                      </div>

                      {/* Action Buttons Row */}
                      <div className="pt-6 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5">
                        {/* Primary Button: View case study */}
                        <Link
                          href={project.caseStudyUrl}
                          className="group/btn inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[var(--accent-contrast)] shadow-[var(--shadow-sm)] dark:shadow-[0_4px_20px_rgba(121,87,255,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[var(--shadow-md)] dark:hover:shadow-[0_6px_28px_rgba(121,87,255,0.45)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2 focus:ring-offset-[var(--bg)]"
                        >
                          <span>View case study</span>
                          <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                        </Link>

                        {/* Secondary Button: Live Demo (if available) */}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-outline inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-mono transition-all duration-300 hover:-translate-y-0.5"
                            aria-label={`Open live demo of ${project.title}`}
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            <span>Live Demo</span>
                          </a>
                        )}

                        {/* Secondary Button: GitHub (if available) */}
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-outline inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-mono transition-all duration-300 hover:-translate-y-0.5"
                            aria-label={`View GitHub repository of ${project.title}`}
                          >
                            <Github className="w-3.5 h-3.5" />
                            <span>GitHub</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Subtle bottom archive exploration link */}
      <div className="mt-10 sm:mt-12 text-center">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors py-2 px-5 rounded-full border border-[var(--border)] hover:border-[var(--accent)] bg-[var(--bg-elevated)] hover:bg-[var(--accent-soft)] shadow-[var(--shadow-sm)]"
        >
          <span>Browse All Projects Archive ({totalProjects})</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-[var(--accent)]" />
        </Link>
      </div>
    </section>
  );
}
