'use client'

import * as React from 'react'
import Image from 'next/image'
import { makeStyles, shorthands, tokens } from '@fluentui/react-components'
import { Reveal } from '@/components/reveal'

/* ═══════════════════════════════════════════════════════════
   PROJECT DATA — 12 real projects with screenshots
   ═══════════════════════════════════════════════════════════ */

interface Project {
  id: string
  name: string
  category: 'Web Application' | 'Mobile Application' | 'Browser Extension' | 'SaaS Platform'
  tagline: string
  description: string
  tech: string[]
  color: string
  coverImage: string
  coverExt: string
  totalScreenshots: number
  screenshotExt: string
}

const projects: Project[] = [
  {
    id: 'amanah-capitals',
    name: 'Amanah Capitals',
    category: 'Web Application',
    tagline: 'Technology Solutions Company',
    description: 'A full-featured corporate website for Amanah Capitals — a technology company offering AI, cloud infrastructure, and digital transformation solutions. Features include service pages, team sections, and contact integration.',
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    color: '#00a2ff',
    coverImage: '/projects/amanah-capitals/1.png',
    coverExt: 'png',
    totalScreenshots: 4,
    screenshotExt: 'png',
  },
  {
    id: 'quranicrise-web',
    name: 'QuranicRise.com',
    category: 'Web Application',
    tagline: 'Quran Reading & Learning Platform',
    description: 'A modern web platform for reading, studying, and learning the Quran. Includes full Surah index, search, Duas, Hadith, 99 Names of Allah, Zikr, and more — designed for the digital age.',
    tech: ['Next.js', 'React', 'REST API', 'Tailwind CSS'],
    color: '#2d8a56',
    coverImage: '/projects/quranicrise-web/1.png',
    coverExt: 'png',
    totalScreenshots: 9,
    screenshotExt: 'png',
  },
  {
    id: 'pktools',
    name: 'PKTools',
    category: 'SaaS Platform',
    tagline: '130+ Free Online Developer Tools',
    description: 'A SaaS platform offering 130+ free online tools for developers and creators — including password generators, PDF editors, JSON formatters, and more. No sign-up required, 10K+ monthly users.',
    tech: ['Next.js', 'React', 'Node.js', 'MongoDB'],
    color: '#8b5cf6',
    coverImage: '/projects/pktools/1.jpeg',
    coverExt: 'jpeg',
    totalScreenshots: 6,
    screenshotExt: 'jpeg',
  },
  {
    id: 'qr-studio',
    name: 'QR Studio',
    category: 'SaaS Platform',
    tagline: 'Ultimate QR Code Generator for Developers',
    description: 'A full QR code platform for developers with stylized vector designs, bulk CSV parsing, analytics, bio-link profiles, and a checkout system — all serverless and offline-capable.',
    tech: ['React', 'TypeScript', 'Canvas API', 'Node.js'],
    color: '#f97316',
    coverImage: '/projects/qr-studio/1.jpeg',
    coverExt: 'jpeg',
    totalScreenshots: 5,
    screenshotExt: 'jpeg',
  },
  {
    id: 'sehat-sahara-web',
    name: 'Sehat Sahara (Web)',
    category: 'Web Application',
    tagline: 'Free Healthcare for All',
    description: 'A healthcare platform providing free medical consultations, free medicines, and monthly stipends to underprivileged patients across Pakistan. 10,000+ patients helped, 50+ volunteer doctors.',
    tech: ['Next.js', 'React', 'Node.js', 'PostgreSQL'],
    color: '#166534',
    coverImage: '/projects/sehat-sahara-web/1.png',
    coverExt: 'png',
    totalScreenshots: 5,
    screenshotExt: 'png',
  },
  {
    id: 'blogging-site',
    name: 'DailyBlogs',
    category: 'Web Application',
    tagline: 'Tech Blogging Platform',
    description: 'A full-featured blogging platform covering technology, AI, web development, data science, and cybersecurity. Features include categories, search, user profiles, and content management.',
    tech: ['Next.js', 'React', 'MongoDB', 'REST API'],
    color: '#3b82f6',
    coverImage: '/projects/blogging-site/1.png',
    coverExt: 'png',
    totalScreenshots: 3,
    screenshotExt: 'png',
  },
  {
    id: 'social-uploader',
    name: 'Social Uploader',
    category: 'Browser Extension',
    tagline: 'Automated Social Media Upload Manager',
    description: 'A Chrome extension for automated social media uploads — schedule posts, manage video sources, connect platforms, create bots, and bulk queue content across Instagram, TikTok, and more.',
    tech: ['Chrome Extension API', 'React', 'Node.js', 'OAuth'],
    color: '#06b6d4',
    coverImage: '/projects/social-uploader/1.png',
    coverExt: 'png',
    totalScreenshots: 6,
    screenshotExt: 'png',
  },
  {
    id: 'autoconnect',
    name: 'AutoConnect Pro',
    category: 'Browser Extension',
    tagline: 'LinkedIn Automation Tool',
    description: 'A browser extension for LinkedIn networking automation — auto-connect with targeted professionals, send personalized messages, and manage your professional outreach at scale.',
    tech: ['Chrome Extension API', 'JavaScript', 'LinkedIn API'],
    color: '#4f46e5',
    coverImage: '/projects/autoconnect/1.png',
    coverExt: 'png',
    totalScreenshots: 15,
    screenshotExt: 'png',
  },
  {
    id: 'parknow',
    name: 'ParkNow',
    category: 'Mobile Application',
    tagline: 'Safety-First Parking App',
    description: 'A mobile application for finding and booking safe parking spots in your city. Features include real-time availability, navigation, booking management, and safety ratings.',
    tech: ['Flutter', 'Dart', 'Firebase', 'Google Maps API'],
    color: '#10b981',
    coverImage: '/projects/parknow/1.jpg',
    coverExt: 'jpg',
    totalScreenshots: 12,
    screenshotExt: 'jpg',
  },
  {
    id: 'quranicrise-app',
    name: 'QuranicRise App',
    category: 'Mobile Application',
    tagline: 'Quran Companion on the Go',
    description: 'The mobile companion app for QuranicRise — read Quran, listen to recitations, track progress, and access Islamic resources on Android with a beautiful, offline-ready interface.',
    tech: ['Flutter', 'Dart', 'SQLite', 'REST API'],
    color: '#047857',
    coverImage: '/projects/quranicrise-app/2.jpg',
    coverExt: 'jpg',
    totalScreenshots: 11,
    screenshotExt: 'jpg',
  },
  {
    id: 'sehat-sahara-app',
    name: 'Sehat Sahara App',
    category: 'Mobile Application',
    tagline: 'Healthcare in Your Pocket',
    description: 'The Android companion app for Sehat Sahara — track health records, manage tools, view dashboards, and access AI-powered health insights with a clean, modern interface.',
    tech: ['Flutter', 'Dart', 'Firebase', 'REST API'],
    color: '#059669',
    coverImage: '/projects/sehat-sahara-app/1.png',
    coverExt: 'png',
    totalScreenshots: 5,
    screenshotExt: 'png',
  },
  {
    id: 'lost-and-found',
    name: 'Lost & Found',
    category: 'Mobile Application',
    tagline: 'Community Lost Items Tracker',
    description: 'A mobile app for reporting and finding lost items in Istanbul — post lost items, browse found items, contact finders, and reunite with your belongings through a community-driven platform.',
    tech: ['Flutter', 'Dart', 'Firebase', 'Maps API'],
    color: '#1d4ed8',
    coverImage: '/projects/lost-and-found/1.png',
    coverExt: 'png',
    totalScreenshots: 6,
    screenshotExt: 'png',
  },
]

const skills = {
  'Frontend': ['React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Fluent UI'],
  'Backend': ['Node.js', 'Express.js', 'REST APIs', 'PostgreSQL', 'MongoDB', 'Firebase'],
  'Mobile': ['Flutter', 'Dart', 'Android', 'React Native'],
  'Tools & DevOps': ['Git', 'GitHub', 'Docker', 'Vercel', 'VS Code', 'Figma', 'Chrome Extensions'],
}

/* ═══════════════════════════════════════════════════════════
   STYLES (Fluent UI makeStyles — CSS-in-JS)
   ═══════════════════════════════════════════════════════════ */

const useStyles = makeStyles({
  // ── Page shell ──
  page: {
    backgroundColor: '#09090b',
    color: '#f4f4f5',
    minHeight: '100vh',
    fontFamily: "'Inter', sans-serif",
    overflowX: 'hidden',
  },

  // ── Header / Navbar ──
  header: {
    position: 'sticky',
    top: 0,
    zIndex: 100,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: '72px',
    paddingLeft: 'clamp(20px, 5vw, 72px)',
    paddingRight: 'clamp(20px, 5vw, 72px)',
    backgroundColor: 'rgba(9, 9, 11, 0.85)',
    backdropFilter: 'blur(20px)',
    borderBottom: '1px solid rgba(63, 63, 70, 0.5)',
    animationName: {
      from: { opacity: 0, transform: 'translateY(-20px)' },
      to: { opacity: 1, transform: 'translateY(0)' },
    },
    animationDuration: '600ms',
    animationTimingFunction: 'ease-out',
  },
  logo: {
    fontFamily: "'Outfit', sans-serif",
    fontSize: '20px',
    fontWeight: 700,
    letterSpacing: '-0.02em',
    display: 'flex',
    alignItems: 'center',
    gap: '0',
  },
  logoAccent: {
    color: '#818cf8',
  },
  nav: {
    display: 'flex',
    alignItems: 'center',
    gap: '32px',
    '@media(max-width: 768px)': {
      display: 'none',
    },
  },
  navLink: {
    fontSize: '13px',
    fontWeight: 500,
    letterSpacing: '0.02em',
    color: '#a1a1aa',
    textTransform: 'uppercase' as const,
    transitionProperty: 'color',
    transitionDuration: '200ms',
    ':hover': {
      color: '#f4f4f5',
    },
  },
  resumeBtn: {
    fontSize: '12px',
    fontWeight: 600,
    letterSpacing: '0.05em',
    textTransform: 'uppercase' as const,
    paddingTop: '8px',
    paddingBottom: '8px',
    paddingLeft: '20px',
    paddingRight: '20px',
    borderRadius: '8px',
    backgroundColor: '#6366f1',
    color: '#fff',
    ...shorthands.border('0'),
    transitionProperty: 'transform, box-shadow',
    transitionDuration: '200ms',
    ':hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 8px 25px rgba(99, 102, 241, 0.4)',
    },
  },
  mobileMenuBtn: {
    display: 'none',
    backgroundColor: 'transparent',
    ...shorthands.border('0'),
    color: '#f4f4f5',
    fontSize: '24px',
    '@media(max-width: 768px)': {
      display: 'block',
    },
  },
  mobileNav: {
    display: 'none',
    '@media(max-width: 768px)': {
      display: 'flex',
      flexDirection: 'column',
      position: 'fixed',
      top: '72px',
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(9, 9, 11, 0.97)',
      backdropFilter: 'blur(20px)',
      zIndex: 99,
      paddingTop: '40px',
      paddingLeft: '32px',
      paddingRight: '32px',
      gap: '24px',
      animationName: {
        from: { opacity: 0, transform: 'translateY(-10px)' },
        to: { opacity: 1, transform: 'translateY(0)' },
      },
      animationDuration: '300ms',
    },
  },
  mobileNavLink: {
    fontSize: '18px',
    fontWeight: 500,
    color: '#d4d4d8',
    paddingTop: '12px',
    paddingBottom: '12px',
    borderBottom: '1px solid rgba(63, 63, 70, 0.3)',
  },

  // ── Hero Section ──
  hero: {
    minHeight: 'calc(100vh - 72px)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    paddingLeft: 'clamp(20px, 5vw, 72px)',
    paddingRight: 'clamp(20px, 5vw, 72px)',
    paddingTop: '60px',
    paddingBottom: '60px',
    position: 'relative',
    overflow: 'hidden',
  },
  heroGlow: {
    position: 'absolute',
    top: '-200px',
    right: '-200px',
    width: '600px',
    height: '600px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)',
    pointerEvents: 'none',
    animationName: {
      '0%': { transform: 'scale(1)' },
      '50%': { transform: 'scale(1.1)' },
      '100%': { transform: 'scale(1)' },
    },
    animationDuration: '8s',
    animationIterationCount: 'infinite',
    '@media(max-width: 768px)': {
      width: '300px',
      height: '300px',
      top: '-100px',
      right: '-100px',
    },
  },
  heroGlow2: {
    position: 'absolute',
    bottom: '-150px',
    left: '-150px',
    width: '450px',
    height: '450px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(139,92,246,0.1) 0%, transparent 70%)',
    pointerEvents: 'none',
    animationName: {
      '0%': { transform: 'scale(1)' },
      '50%': { transform: 'scale(1.15)' },
      '100%': { transform: 'scale(1)' },
    },
    animationDuration: '10s',
    animationIterationCount: 'infinite',
    '@media(max-width: 768px)': {
      width: '250px',
      height: '250px',
    },
  },
  heroContent: {
    position: 'relative',
    zIndex: 2,
    maxWidth: '900px',
    animationName: {
      from: { opacity: 0, transform: 'translateY(30px)' },
      to: { opacity: 1, transform: 'translateY(0)' },
    },
    animationDuration: '800ms',
    animationTimingFunction: 'cubic-bezier(.2,.8,.2,1)',
  },
  heroKicker: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '10px',
    fontSize: '13px',
    fontWeight: 500,
    letterSpacing: '0.1em',
    textTransform: 'uppercase' as const,
    color: '#818cf8',
    marginBottom: '24px',
    '::before': {
      content: '""',
      width: '40px',
      height: '2px',
      backgroundColor: '#6366f1',
      display: 'inline-block',
    },
  },
  heroTitle: {
    fontFamily: "'Outfit', sans-serif",
    fontWeight: 800,
    fontSize: 'clamp(40px, 8vw, 80px)',
    lineHeight: 1.05,
    letterSpacing: '-0.04em',
    marginBottom: '24px',
    color: '#fafafa',
  },
  heroTitleAccent: {
    background: 'linear-gradient(135deg, #818cf8, #c084fc, #f472b6)',
    backgroundClip: 'text',
    WebkitBackgroundClip: 'text',
    color: 'transparent',
    backgroundSize: '200% 200%',
    animationName: {
      '0%': { backgroundPosition: '0% 50%' },
      '50%': { backgroundPosition: '100% 50%' },
      '100%': { backgroundPosition: '0% 50%' },
    },
    animationDuration: '6s',
    animationIterationCount: 'infinite',
  },
  heroDesc: {
    fontSize: 'clamp(16px, 1.8vw, 20px)',
    lineHeight: 1.7,
    color: '#a1a1aa',
    maxWidth: '600px',
    marginBottom: '40px',
  },
  heroCtas: {
    display: 'flex',
    gap: '16px',
    flexWrap: 'wrap' as const,
  },
  ctaPrimary: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    paddingTop: '14px',
    paddingBottom: '14px',
    paddingLeft: '32px',
    paddingRight: '32px',
    borderRadius: '12px',
    background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
    color: '#fff',
    fontSize: '15px',
    fontWeight: 600,
    ...shorthands.border('0'),
    transitionProperty: 'transform, box-shadow',
    transitionDuration: '250ms',
    ':hover': {
      transform: 'translateY(-3px)',
      boxShadow: '0 14px 40px rgba(99, 102, 241, 0.35)',
    },
  },
  ctaSecondary: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    paddingTop: '14px',
    paddingBottom: '14px',
    paddingLeft: '32px',
    paddingRight: '32px',
    borderRadius: '12px',
    backgroundColor: 'transparent',
    color: '#d4d4d8',
    fontSize: '15px',
    fontWeight: 600,
    ...shorthands.border('1px', 'solid', '#3f3f46'),
    transitionProperty: 'background-color, border-color, color',
    transitionDuration: '250ms',
    ':hover': {
      backgroundColor: 'rgba(63, 63, 70, 0.3)',
      ...shorthands.borderColor('#6366f1'),
      color: '#f4f4f5',
    },
  },
  heroStats: {
    display: 'flex',
    gap: 'clamp(32px, 5vw, 64px)',
    marginTop: '64px',
    paddingTop: '32px',
    borderTop: '1px solid rgba(63, 63, 70, 0.4)',
    '@media(max-width: 480px)': {
      gap: '24px',
    },
  },
  stat: {
    display: 'flex',
    flexDirection: 'column',
  },
  statNumber: {
    fontFamily: "'Outfit', sans-serif",
    fontSize: 'clamp(28px, 4vw, 42px)',
    fontWeight: 800,
    color: '#818cf8',
    lineHeight: 1,
  },
  statLabel: {
    fontSize: '12px',
    textTransform: 'uppercase' as const,
    letterSpacing: '0.12em',
    color: '#71717a',
    marginTop: '8px',
  },

  // ── Section common ──
  section: {
    paddingTop: 'clamp(80px, 10vw, 140px)',
    paddingBottom: 'clamp(80px, 10vw, 140px)',
    paddingLeft: 'clamp(20px, 5vw, 72px)',
    paddingRight: 'clamp(20px, 5vw, 72px)',
  },
  sectionLabel: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '10px',
    fontSize: '12px',
    fontWeight: 600,
    letterSpacing: '0.15em',
    textTransform: 'uppercase' as const,
    color: '#818cf8',
    marginBottom: '16px',
    '::before': {
      content: '""',
      width: '30px',
      height: '2px',
      backgroundColor: '#6366f1',
      display: 'inline-block',
    },
  },
  sectionTitle: {
    fontFamily: "'Outfit', sans-serif",
    fontWeight: 700,
    fontSize: 'clamp(32px, 5vw, 56px)',
    lineHeight: 1.1,
    letterSpacing: '-0.03em',
    marginBottom: '20px',
  },
  sectionDesc: {
    fontSize: '17px',
    lineHeight: 1.7,
    color: '#a1a1aa',
    maxWidth: '650px',
    marginBottom: '48px',
  },

  // ── About Section ──
  aboutGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 'clamp(40px, 6vw, 80px)',
    alignItems: 'center',
    '@media(max-width: 768px)': {
      gridTemplateColumns: '1fr',
    },
  },
  aboutText: {
    fontSize: '16px',
    lineHeight: 1.8,
    color: '#d4d4d8',
  },
  aboutHighlight: {
    color: '#818cf8',
    fontWeight: 600,
  },
  aboutCards: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '16px',
  },
  aboutCard: {
    backgroundColor: 'rgba(24, 24, 27, 0.8)',
    ...shorthands.border('1px', 'solid', 'rgba(63, 63, 70, 0.4)'),
    borderRadius: '16px',
    paddingTop: '24px',
    paddingBottom: '24px',
    paddingLeft: '20px',
    paddingRight: '20px',
    textAlign: 'center',
    transitionProperty: 'border-color, transform',
    transitionDuration: '300ms',
    ':hover': {
      ...shorthands.borderColor('#6366f1'),
      transform: 'translateY(-4px)',
    },
  },
  aboutCardNumber: {
    fontFamily: "'Outfit', sans-serif",
    fontSize: '32px',
    fontWeight: 800,
    color: '#818cf8',
    lineHeight: 1,
  },
  aboutCardLabel: {
    fontSize: '12px',
    color: '#71717a',
    textTransform: 'uppercase' as const,
    letterSpacing: '0.1em',
    marginTop: '8px',
  },

  // ── Skills Section ──
  skillsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
    gap: '24px',
  },
  skillCard: {
    backgroundColor: 'rgba(24, 24, 27, 0.6)',
    ...shorthands.border('1px', 'solid', 'rgba(63, 63, 70, 0.4)'),
    borderRadius: '20px',
    paddingTop: '32px',
    paddingBottom: '32px',
    paddingLeft: '28px',
    paddingRight: '28px',
    transitionProperty: 'border-color, transform, box-shadow',
    transitionDuration: '300ms',
    ':hover': {
      ...shorthands.borderColor('#6366f1'),
      transform: 'translateY(-6px)',
      boxShadow: '0 20px 60px rgba(99, 102, 241, 0.1)',
    },
  },
  skillCardTitle: {
    fontFamily: "'Outfit', sans-serif",
    fontSize: '20px',
    fontWeight: 700,
    marginBottom: '20px',
    color: '#e4e4e7',
  },
  skillTags: {
    display: 'flex',
    flexWrap: 'wrap' as const,
    gap: '8px',
  },
  skillTag: {
    fontSize: '13px',
    fontWeight: 500,
    paddingTop: '6px',
    paddingBottom: '6px',
    paddingLeft: '14px',
    paddingRight: '14px',
    borderRadius: '999px',
    backgroundColor: 'rgba(99, 102, 241, 0.1)',
    color: '#a5b4fc',
    ...shorthands.border('1px', 'solid', 'rgba(99, 102, 241, 0.2)'),
  },

  // ── Projects Section ──
  projectsFilter: {
    display: 'flex',
    flexWrap: 'wrap' as const,
    gap: '10px',
    marginBottom: '48px',
  },
  filterBtn: {
    fontSize: '13px',
    fontWeight: 500,
    paddingTop: '8px',
    paddingBottom: '8px',
    paddingLeft: '20px',
    paddingRight: '20px',
    borderRadius: '999px',
    backgroundColor: 'rgba(24, 24, 27, 0.6)',
    color: '#a1a1aa',
    ...shorthands.border('1px', 'solid', 'rgba(63, 63, 70, 0.4)'),
    transitionProperty: 'all',
    transitionDuration: '200ms',
    ':hover': {
      ...shorthands.borderColor('#6366f1'),
      color: '#e4e4e7',
    },
  },
  filterBtnActive: {
    fontSize: '13px',
    fontWeight: 500,
    paddingTop: '8px',
    paddingBottom: '8px',
    paddingLeft: '20px',
    paddingRight: '20px',
    borderRadius: '999px',
    backgroundColor: '#6366f1',
    color: '#fff',
    ...shorthands.border('1px', 'solid', '#6366f1'),
  },
  projectsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))',
    gap: '28px',
    '@media(max-width: 480px)': {
      gridTemplateColumns: '1fr',
    },
  },
  projectCard: {
    backgroundColor: 'rgba(24, 24, 27, 0.5)',
    ...shorthands.border('1px', 'solid', 'rgba(63, 63, 70, 0.3)'),
    borderRadius: '20px',
    overflow: 'hidden',
    cursor: 'pointer',
    transitionProperty: 'transform, border-color, box-shadow',
    transitionDuration: '350ms',
    transitionTimingFunction: 'cubic-bezier(.2,.8,.2,1)',
    ':hover': {
      transform: 'translateY(-8px)',
      ...shorthands.borderColor('var(--project-color)'),
      boxShadow: '0 24px 60px rgba(0,0,0,0.3)',
    },
  },
  projectImageWrap: {
    position: 'relative',
    aspectRatio: '16 / 10',
    overflow: 'hidden',
    backgroundColor: '#18181b',
  },
  projectImage: {
    objectFit: 'cover',
    transitionProperty: 'transform',
    transitionDuration: '600ms',
    transitionTimingFunction: 'cubic-bezier(.2,.8,.2,1)',
  },
  projectCardBody: {
    paddingTop: '20px',
    paddingBottom: '24px',
    paddingLeft: '24px',
    paddingRight: '24px',
  },
  projectCardCategory: {
    fontSize: '10px',
    fontWeight: 600,
    letterSpacing: '0.14em',
    textTransform: 'uppercase' as const,
    color: '#818cf8',
    marginBottom: '8px',
  },
  projectCardName: {
    fontFamily: "'Outfit', sans-serif",
    fontSize: '22px',
    fontWeight: 700,
    color: '#fafafa',
    marginBottom: '6px',
  },
  projectCardTagline: {
    fontSize: '14px',
    color: '#71717a',
    marginBottom: '16px',
  },
  projectCardTech: {
    display: 'flex',
    flexWrap: 'wrap' as const,
    gap: '6px',
  },
  projectTechTag: {
    fontSize: '11px',
    fontWeight: 500,
    paddingTop: '3px',
    paddingBottom: '3px',
    paddingLeft: '10px',
    paddingRight: '10px',
    borderRadius: '6px',
    backgroundColor: 'rgba(63, 63, 70, 0.3)',
    color: '#a1a1aa',
  },

  // ── Project Modal ──
  modalOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    backdropFilter: 'blur(12px)',
    zIndex: 200,
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'center',
    overflowY: 'auto',
    paddingTop: '40px',
    paddingBottom: '40px',
    paddingLeft: '20px',
    paddingRight: '20px',
    animationName: {
      from: { opacity: 0 },
      to: { opacity: 1 },
    },
    animationDuration: '300ms',
  },
  modal: {
    backgroundColor: '#18181b',
    ...shorthands.border('1px', 'solid', 'rgba(63, 63, 70, 0.5)'),
    borderRadius: '24px',
    width: '100%',
    maxWidth: '900px',
    overflow: 'hidden',
    animationName: {
      from: { opacity: 0, transform: 'translateY(20px) scale(0.97)' },
      to: { opacity: 1, transform: 'translateY(0) scale(1)' },
    },
    animationDuration: '400ms',
    animationTimingFunction: 'cubic-bezier(.2,.8,.2,1)',
  },
  modalHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: '24px',
    paddingBottom: '24px',
    paddingLeft: '32px',
    paddingRight: '32px',
    borderBottom: '1px solid rgba(63, 63, 70, 0.4)',
  },
  modalTitle: {
    fontFamily: "'Outfit', sans-serif",
    fontSize: '24px',
    fontWeight: 700,
  },
  modalClose: {
    width: '40px',
    height: '40px',
    borderRadius: '10px',
    display: 'grid',
    placeItems: 'center',
    backgroundColor: 'rgba(63, 63, 70, 0.3)',
    ...shorthands.border('0'),
    color: '#a1a1aa',
    fontSize: '20px',
    transitionProperty: 'background-color, color',
    transitionDuration: '200ms',
    ':hover': {
      backgroundColor: 'rgba(239, 68, 68, 0.2)',
      color: '#ef4444',
    },
  },
  modalBody: {
    paddingTop: '32px',
    paddingBottom: '40px',
    paddingLeft: '32px',
    paddingRight: '32px',
  },
  modalCategory: {
    fontSize: '11px',
    fontWeight: 600,
    letterSpacing: '0.14em',
    textTransform: 'uppercase' as const,
    color: '#818cf8',
    marginBottom: '8px',
  },
  modalTagline: {
    fontSize: '18px',
    fontWeight: 500,
    color: '#d4d4d8',
    marginBottom: '20px',
  },
  modalDesc: {
    fontSize: '15px',
    lineHeight: 1.75,
    color: '#a1a1aa',
    marginBottom: '28px',
  },
  modalTechLabel: {
    fontSize: '11px',
    fontWeight: 600,
    letterSpacing: '0.12em',
    textTransform: 'uppercase' as const,
    color: '#71717a',
    marginBottom: '12px',
  },
  modalTech: {
    display: 'flex',
    flexWrap: 'wrap' as const,
    gap: '8px',
    marginBottom: '36px',
  },
  modalTechTag: {
    fontSize: '13px',
    fontWeight: 500,
    paddingTop: '6px',
    paddingBottom: '6px',
    paddingLeft: '16px',
    paddingRight: '16px',
    borderRadius: '999px',
    backgroundColor: 'rgba(99, 102, 241, 0.1)',
    color: '#a5b4fc',
    ...shorthands.border('1px', 'solid', 'rgba(99, 102, 241, 0.2)'),
  },
  modalGalleryLabel: {
    fontSize: '11px',
    fontWeight: 600,
    letterSpacing: '0.12em',
    textTransform: 'uppercase' as const,
    color: '#71717a',
    marginBottom: '16px',
  },
  modalGallery: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
    gap: '12px',
  },
  modalGalleryItem: {
    position: 'relative',
    aspectRatio: '16 / 10',
    borderRadius: '12px',
    overflow: 'hidden',
    backgroundColor: '#27272a',
    cursor: 'pointer',
    ...shorthands.border('2px', 'solid', 'transparent'),
    transitionProperty: 'border-color, transform',
    transitionDuration: '200ms',
    ':hover': {
      ...shorthands.borderColor('#6366f1'),
      transform: 'scale(1.03)',
    },
  },
  modalGalleryItemMobile: {
    aspectRatio: '9 / 16',
  },
  galleryImage: {
    objectFit: 'cover',
  },

  // ── Lightbox ──
  lightbox: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.95)',
    zIndex: 300,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'zoom-out',
    animationName: {
      from: { opacity: 0 },
      to: { opacity: 1 },
    },
    animationDuration: '200ms',
  },
  lightboxImage: {
    maxWidth: '90vw',
    maxHeight: '90vh',
    objectFit: 'contain',
    borderRadius: '12px',
  },

  // ── Contact Section ──
  contactGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '48px',
    '@media(max-width: 768px)': {
      gridTemplateColumns: '1fr',
    },
  },
  contactInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  contactItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  contactIcon: {
    width: '48px',
    height: '48px',
    borderRadius: '12px',
    display: 'grid',
    placeItems: 'center',
    backgroundColor: 'rgba(99, 102, 241, 0.1)',
    ...shorthands.border('1px', 'solid', 'rgba(99, 102, 241, 0.2)'),
    fontSize: '20px',
    flexShrink: 0,
  },
  contactLabel: {
    fontSize: '12px',
    textTransform: 'uppercase' as const,
    letterSpacing: '0.1em',
    color: '#71717a',
  },
  contactValue: {
    fontSize: '16px',
    fontWeight: 500,
    color: '#e4e4e7',
  },
  contactForm: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  inputField: {
    width: '100%',
    paddingTop: '14px',
    paddingBottom: '14px',
    paddingLeft: '18px',
    paddingRight: '18px',
    borderRadius: '12px',
    backgroundColor: 'rgba(24, 24, 27, 0.6)',
    ...shorthands.border('1px', 'solid', 'rgba(63, 63, 70, 0.4)'),
    color: '#f4f4f5',
    fontSize: '15px',
    fontFamily: "'Inter', sans-serif",
    outlineStyle: 'none',
    transitionProperty: 'border-color',
    transitionDuration: '200ms',
    ':focus': {
      ...shorthands.borderColor('#6366f1'),
    },
    '::placeholder': {
      color: '#52525b',
    },
  },
  textArea: {
    width: '100%',
    paddingTop: '14px',
    paddingBottom: '14px',
    paddingLeft: '18px',
    paddingRight: '18px',
    borderRadius: '12px',
    backgroundColor: 'rgba(24, 24, 27, 0.6)',
    ...shorthands.border('1px', 'solid', 'rgba(63, 63, 70, 0.4)'),
    color: '#f4f4f5',
    fontSize: '15px',
    fontFamily: "'Inter', sans-serif",
    outlineStyle: 'none',
    resize: 'vertical' as const,
    minHeight: '140px',
    transitionProperty: 'border-color',
    transitionDuration: '200ms',
    ':focus': {
      ...shorthands.borderColor('#6366f1'),
    },
    '::placeholder': {
      color: '#52525b',
    },
  },
  submitBtn: {
    paddingTop: '14px',
    paddingBottom: '14px',
    paddingLeft: '32px',
    paddingRight: '32px',
    borderRadius: '12px',
    background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
    color: '#fff',
    fontSize: '15px',
    fontWeight: 600,
    ...shorthands.border('0'),
    transitionProperty: 'transform, box-shadow',
    transitionDuration: '250ms',
    ':hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 12px 35px rgba(99, 102, 241, 0.3)',
    },
  },

  // ── Footer ──
  footer: {
    borderTop: '1px solid rgba(63, 63, 70, 0.4)',
    paddingTop: '48px',
    paddingBottom: '32px',
    paddingLeft: 'clamp(20px, 5vw, 72px)',
    paddingRight: 'clamp(20px, 5vw, 72px)',
  },
  footerContent: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    '@media(max-width: 600px)': {
      flexDirection: 'column',
      gap: '20px',
      textAlign: 'center',
    },
  },
  footerName: {
    fontFamily: "'Outfit', sans-serif",
    fontSize: '18px',
    fontWeight: 700,
  },
  footerCopy: {
    fontSize: '13px',
    color: '#52525b',
    marginTop: '4px',
  },
  footerLinks: {
    display: 'flex',
    gap: '24px',
  },
  footerLink: {
    fontSize: '13px',
    color: '#71717a',
    transitionProperty: 'color',
    transitionDuration: '200ms',
    ':hover': {
      color: '#818cf8',
    },
  },
})

/* ═══════════════════════════════════════════════════════════
   COMPONENT
   ═══════════════════════════════════════════════════════════ */

export function HubPage() {
  const s = useStyles()
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)
  const [activeFilter, setActiveFilter] = React.useState('All')
  const [selectedProject, setSelectedProject] = React.useState<Project | null>(null)
  const [lightboxSrc, setLightboxSrc] = React.useState<string | null>(null)

  const filters = ['All', 'Web Application', 'Mobile Application', 'Browser Extension', 'SaaS Platform']

  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter(p => p.category === activeFilter)

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault()
    setMobileMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const isMobileProject = (p: Project) =>
    p.category === 'Mobile Application' || p.id === 'autoconnect'

  // Close modal on Escape
  React.useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxSrc) setLightboxSrc(null)
        else if (selectedProject) setSelectedProject(null)
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [lightboxSrc, selectedProject])

  // Prevent body scroll when modal is open
  React.useEffect(() => {
    document.body.style.overflow = selectedProject || lightboxSrc ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [selectedProject, lightboxSrc])

  const navLinks = [
    { label: 'About', id: 'about' },
    { label: 'Skills', id: 'skills' },
    { label: 'Projects', id: 'projects' },
    { label: 'Contact', id: 'contact' },
  ]

  return (
    <main className={s.page}>
      {/* ════════════ HEADER ════════════ */}
      <header className={s.header}>
        <div className={s.logo}>
          M.Sohaib<span className={s.logoAccent}>&nbsp;Ammar</span>
        </div>

        <nav className={s.nav}>
          {navLinks.map(link => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={s.navLink}
              onClick={(e) => handleNavClick(e, link.id)}
            >
              {link.label}
            </a>
          ))}
          <button className={s.resumeBtn}>Resume</button>
        </nav>

        <button
          className={s.mobileMenuBtn}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? '✕' : '☰'}
        </button>
      </header>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className={s.mobileNav}>
          {navLinks.map(link => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={s.mobileNavLink}
              onClick={(e) => handleNavClick(e, link.id)}
            >
              {link.label}
            </a>
          ))}
          <button className={s.resumeBtn} style={{ marginTop: '16px', alignSelf: 'flex-start' }}>
            Resume
          </button>
        </div>
      )}

      {/* ════════════ HERO ════════════ */}
      <section className={s.hero}>
        <div className={s.heroGlow} />
        <div className={s.heroGlow2} />

        <div className={s.heroContent}>
          <div className={s.heroKicker}>Software Engineer</div>
          <h1 className={s.heroTitle}>
            Building Digital<br />
            <span className={s.heroTitleAccent}>Experiences That Matter.</span>
          </h1>
          <p className={s.heroDesc}>
            I design and build full-stack web applications, mobile apps, browser extensions,
            and SaaS platforms — turning ideas into production-ready products that users love.
          </p>
          <div className={s.heroCtas}>
            <a href="#projects" className={s.ctaPrimary} onClick={(e) => handleNavClick(e, 'projects')}>
              View My Work →
            </a>
            <a href="#contact" className={s.ctaSecondary} onClick={(e) => handleNavClick(e, 'contact')}>
              Get In Touch
            </a>
          </div>

          <div className={s.heroStats}>
            <div className={s.stat}>
              <span className={s.statNumber}>12+</span>
              <span className={s.statLabel}>Projects Shipped</span>
            </div>
            <div className={s.stat}>
              <span className={s.statNumber}>4+</span>
              <span className={s.statLabel}>Platforms</span>
            </div>
            <div className={s.stat}>
              <span className={s.statNumber}>10K+</span>
              <span className={s.statLabel}>Users Reached</span>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════ ABOUT ════════════ */}
      <section id="about" className={s.section} style={{ borderTop: '1px solid rgba(63,63,70,0.3)' }}>
        <Reveal>
          <div className={s.aboutGrid}>
            <div>
              <div className={s.sectionLabel}>About Me</div>
              <h2 className={s.sectionTitle}>
                Passionate about<br />building great software.
              </h2>
              <p className={s.aboutText} style={{ marginTop: '20px' }}>
                I&apos;m <span className={s.aboutHighlight}>M. Sohaib Ammar</span>, a Software Engineer
                with a passion for creating full-stack applications that solve real-world problems.
                From healthcare platforms to developer tools, I&apos;ve built products across
                multiple domains and platforms.
              </p>
              <p className={s.aboutText} style={{ marginTop: '16px' }}>
                I specialize in <span className={s.aboutHighlight}>React, Next.js, Flutter</span>, and
                modern backend technologies. Whether it&apos;s a web app, a mobile app, or a
                browser extension — I bring ideas to life with clean code and polished UIs.
              </p>
            </div>

            <div className={s.aboutCards}>
              <div className={s.aboutCard}>
                <div className={s.aboutCardNumber}>12+</div>
                <div className={s.aboutCardLabel}>Projects</div>
              </div>
              <div className={s.aboutCard}>
                <div className={s.aboutCardNumber}>4</div>
                <div className={s.aboutCardLabel}>Platforms</div>
              </div>
              <div className={s.aboutCard}>
                <div className={s.aboutCardNumber}>15+</div>
                <div className={s.aboutCardLabel}>Technologies</div>
              </div>
              <div className={s.aboutCard}>
                <div className={s.aboutCardNumber}>10K+</div>
                <div className={s.aboutCardLabel}>Users</div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ════════════ SKILLS ════════════ */}
      <section id="skills" className={s.section} style={{ backgroundColor: 'rgba(24, 24, 27, 0.3)' }}>
        <Reveal>
          <div className={s.sectionLabel}>Skills & Technologies</div>
          <h2 className={s.sectionTitle}>My Tech Stack</h2>
          <p className={s.sectionDesc}>
            Technologies and tools I use to bring products to life — from concept to deployment.
          </p>
        </Reveal>

        <div className={s.skillsGrid}>
          {Object.entries(skills).map(([category, items], i) => (
            <Reveal key={category} delay={i * 100}>
              <div className={s.skillCard}>
                <div className={s.skillCardTitle}>{category}</div>
                <div className={s.skillTags}>
                  {items.map(item => (
                    <span key={item} className={s.skillTag}>{item}</span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ════════════ PROJECTS ════════════ */}
      <section id="projects" className={s.section}>
        <Reveal>
          <div className={s.sectionLabel}>Featured Work</div>
          <h2 className={s.sectionTitle}>Projects I&apos;ve Built</h2>
          <p className={s.sectionDesc}>
            A collection of production projects spanning web apps, mobile apps, browser extensions,
            and SaaS platforms. Click any project to explore the full gallery.
          </p>
        </Reveal>

        <Reveal delay={100}>
          <div className={s.projectsFilter}>
            {filters.map(f => (
              <button
                key={f}
                className={activeFilter === f ? s.filterBtnActive : s.filterBtn}
                onClick={() => setActiveFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
        </Reveal>

        <div className={s.projectsGrid}>
          {filteredProjects.map((p, i) => (
            <Reveal key={p.id} delay={i * 80}>
              <div
                className={s.projectCard}
                style={{ '--project-color': p.color } as React.CSSProperties}
                onClick={() => setSelectedProject(p)}
              >
                <div className={s.projectImageWrap}>
                  <Image
                    className={s.projectImage}
                    src={p.coverImage}
                    alt={`${p.name} screenshot`}
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    quality={75}
                  />
                </div>
                <div className={s.projectCardBody}>
                  <div className={s.projectCardCategory}>{p.category}</div>
                  <div className={s.projectCardName}>{p.name}</div>
                  <div className={s.projectCardTagline}>{p.tagline}</div>
                  <div className={s.projectCardTech}>
                    {p.tech.map(t => (
                      <span key={t} className={s.projectTechTag}>{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ════════════ PROJECT MODAL ════════════ */}
      {selectedProject && (
        <div className={s.modalOverlay} onClick={() => setSelectedProject(null)}>
          <div className={s.modal} onClick={(e) => e.stopPropagation()}>
            <div className={s.modalHeader}>
              <h3 className={s.modalTitle}>{selectedProject.name}</h3>
              <button className={s.modalClose} onClick={() => setSelectedProject(null)}>✕</button>
            </div>
            <div className={s.modalBody}>
              <div className={s.modalCategory}>{selectedProject.category}</div>
              <div className={s.modalTagline}>{selectedProject.tagline}</div>
              <p className={s.modalDesc}>{selectedProject.description}</p>

              <div className={s.modalTechLabel}>Technologies Used</div>
              <div className={s.modalTech}>
                {selectedProject.tech.map(t => (
                  <span key={t} className={s.modalTechTag}>{t}</span>
                ))}
              </div>

              <div className={s.modalGalleryLabel}>
                Screenshots ({selectedProject.totalScreenshots})
              </div>
              <div className={s.modalGallery}>
                {Array.from({ length: selectedProject.totalScreenshots }, (_, i) => {
                  const src = `/projects/${selectedProject.id}/${i + 1}.${selectedProject.screenshotExt}`
                  const mobile = isMobileProject(selectedProject)
                  return (
                    <div
                      key={i}
                      className={`${s.modalGalleryItem} ${mobile ? s.modalGalleryItemMobile : ''}`}
                      onClick={() => setLightboxSrc(src)}
                    >
                      <Image
                        className={s.galleryImage}
                        src={src}
                        alt={`${selectedProject.name} screenshot ${i + 1}`}
                        fill
                        sizes="250px"
                        quality={70}
                      />
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ════════════ LIGHTBOX ════════════ */}
      {lightboxSrc && (
        <div className={s.lightbox} onClick={() => setLightboxSrc(null)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={lightboxSrc} alt="Full-size screenshot" className={s.lightboxImage} />
        </div>
      )}

      {/* ════════════ CONTACT ════════════ */}
      <section id="contact" className={s.section} style={{ backgroundColor: 'rgba(24, 24, 27, 0.3)' }}>
        <Reveal>
          <div className={s.sectionLabel}>Get In Touch</div>
          <h2 className={s.sectionTitle}>Let&apos;s Work Together</h2>
          <p className={s.sectionDesc}>
            Have a project in mind? Want to collaborate? Or just want to say hello?
            I&apos;d love to hear from you.
          </p>
        </Reveal>

        <Reveal delay={100}>
          <div className={s.contactGrid}>
            <div className={s.contactInfo}>
              <div className={s.contactItem}>
                <div className={s.contactIcon}>📧</div>
                <div>
                  <div className={s.contactLabel}>Email</div>
                  <div className={s.contactValue}>sohaibammar@gmail.com</div>
                </div>
              </div>
              <div className={s.contactItem}>
                <div className={s.contactIcon}>💼</div>
                <div>
                  <div className={s.contactLabel}>LinkedIn</div>
                  <div className={s.contactValue}>linkedin.com/in/sohaibammar</div>
                </div>
              </div>
              <div className={s.contactItem}>
                <div className={s.contactIcon}>🐙</div>
                <div>
                  <div className={s.contactLabel}>GitHub</div>
                  <div className={s.contactValue}>github.com/sohaibammar</div>
                </div>
              </div>
              <div className={s.contactItem}>
                <div className={s.contactIcon}>📍</div>
                <div>
                  <div className={s.contactLabel}>Location</div>
                  <div className={s.contactValue}>Pakistan</div>
                </div>
              </div>
            </div>

            <form className={s.contactForm} onSubmit={(e) => e.preventDefault()}>
              <input className={s.inputField} type="text" placeholder="Your Name" />
              <input className={s.inputField} type="email" placeholder="Your Email" />
              <textarea className={s.textArea} placeholder="Your Message..." />
              <button type="submit" className={s.submitBtn}>Send Message →</button>
            </form>
          </div>
        </Reveal>
      </section>

      {/* ════════════ FOOTER ════════════ */}
      <footer className={s.footer}>
        <div className={s.footerContent}>
          <div>
            <div className={s.footerName}>
              M.Sohaib<span className={s.logoAccent}>&nbsp;Ammar</span>
            </div>
            <div className={s.footerCopy}>© {new Date().getFullYear()} All rights reserved.</div>
          </div>
          <div className={s.footerLinks}>
            <a className={s.footerLink} href="#about" onClick={(e) => handleNavClick(e, 'about')}>About</a>
            <a className={s.footerLink} href="#skills" onClick={(e) => handleNavClick(e, 'skills')}>Skills</a>
            <a className={s.footerLink} href="#projects" onClick={(e) => handleNavClick(e, 'projects')}>Projects</a>
            <a className={s.footerLink} href="#contact" onClick={(e) => handleNavClick(e, 'contact')}>Contact</a>
          </div>
        </div>
      </footer>
    </main>
  )
}
