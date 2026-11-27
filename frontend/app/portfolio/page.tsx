"use client";

import React, { useState, useRef, useMemo } from "react";
import Link from "next/link";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { AnimatedText, StaggerReveal, RevealItem } from "@/components/AnimationSystem";
import Footer from "@/components/Footer";
import { PROJECTS, Project } from "./projectsData";
import dynamic from "next/dynamic";
import { useGetStarted } from "@/context/GetStartedContext";

const HoloGrid = dynamic(() => import("@/components/HoloGrid"), { ssr: false, loading: () => null });
const MorphBlob = dynamic(() => import("@/components/MorphBlob"), { ssr: false, loading: () => null });

const CATEGORIES = ["All", "Influencer & Video", "Social Media", "Branding", "SEO & Ads", "Web Development"] as const;
type CategoryType = typeof CATEGORIES[number];

/* ─────────────────────────────────────────────
   AR CORNER BRACKETS
───────────────────────────────────────────── */
function ARBrackets({
  size = 18,
  color = "#00e5ff",
  thickness = 2,
}: {
  size?: number;
  color?: string;
  thickness?: number;
}) {
  const s = `${size}px`;
  const b = `${thickness}px solid ${color}`;
  return (
    <>
      <span style={{ position: "absolute", top: 0, left: 0, width: s, height: s, borderTop: b, borderLeft: b, pointerEvents: "none", zIndex: 3 }} />
      <span style={{ position: "absolute", top: 0, right: 0, width: s, height: s, borderTop: b, borderRight: b, pointerEvents: "none", zIndex: 3 }} />
      <span style={{ position: "absolute", bottom: 0, left: 0, width: s, height: s, borderBottom: b, borderLeft: b, pointerEvents: "none", zIndex: 3 }} />
      <span style={{ position: "absolute", bottom: 0, right: 0, width: s, height: s, borderBottom: b, borderRight: b, pointerEvents: "none", zIndex: 3 }} />
    </>
  );
}

const isInfluencerAndVideo = (p: Project) =>
  p.topBadge?.toLowerCase().includes("influencer") ||
  p.topBadge?.toLowerCase().includes("video") ||
  p.tags.some((t) => t.toLowerCase().includes("influencer") || t.toLowerCase().includes("video"));

export default function PortfolioListingPage() {
  const [activeCategory, setActiveCategory] = useState<CategoryType>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const { openGetStarted } = useGetStarted();

  const heroRef = useRef(null);
  const heroInView = useInView(heroRef, { once: true });

  // Compute category counts
  const categoryCounts = useMemo(() => {
    return {
      All: PROJECTS.length,
      "Influencer & Video": PROJECTS.filter(isInfluencerAndVideo).length,
      "Social Media": PROJECTS.filter((p) => p.category.toLowerCase() === "social media").length,
      Branding: PROJECTS.filter((p) => p.category.toLowerCase() === "branding").length,
      "SEO & Ads": PROJECTS.filter((p) => p.category.toLowerCase() === "seo & ads").length,
      "Web Development": PROJECTS.filter((p) => p.category.toLowerCase() === "web development").length,
    };
  }, []);

  // Filter projects by category and search
  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((p) => {
      const matchesCategory =
        activeCategory === "All"
          ? true
          : activeCategory === "Influencer & Video"
          ? isInfluencerAndVideo(p)
          : p.category.toLowerCase() === activeCategory.toLowerCase();

      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        p.client.toLowerCase().includes(q) ||
        p.industry.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <main className="portfolio-main">
      {/* Background visual components */}
      <div className="bg-decorations" aria-hidden="true">
        <HoloGrid />
        <MorphBlob className="blob-1" />
        <MorphBlob className="blob-2" />
        <div className="ambient-grid-overlay" />
      </div>

      <div className="portfolio-content-wrapper">
        {/* ── HERO SECTION ── */}
        <section className="portfolio-hero" ref={heroRef}>
          <div className="hero-content">
            <motion.div
              className="cyber-badge"
              initial={{ opacity: 0, y: 15 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
            >
              <span className="pulse-indicator" />
              <span className="tag-bracket">[</span>
              <span className="tag-text">SYSTEM ARCHIVE // VERIFIED PORTFOLIO</span>
              <span className="tag-bracket">]</span>
            </motion.div>

            <h1 className="hero-title">
              <AnimatedText text="Elite Work. Real Wins." el="span" delay={0.2} />
            </h1>

            {/* Glowing cyan underline */}
            <motion.div
              className="title-line"
              initial={{ scaleX: 0 }}
              animate={heroInView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.7, ease: "easeOut" }}
            />

            <p className="hero-subtitle">
              From global powerhouses like <strong>Starbucks</strong> and <strong>Maybelline</strong> to high-growth Indian brands like <strong>Dot &amp; Key</strong>, <strong>GIVA</strong>, and <strong>Wonderla</strong> — explore how BotMate drives viral reach, cinematic video production, and measurable revenue.
            </p>

            {/* High-Tech HUD Stats Row */}
            <motion.div
              className="hero-stats"
              initial={{ opacity: 0, y: 20 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.85, duration: 0.6 }}
            >
              {[
                { val: "21+", label: "Verified Brands", sub: "Enterprise & D2C" },
                { val: "15M+", label: "Video Impressions", sub: "Viral Social Reach" },
                { val: "3.8×", label: "Average ROAS", sub: "Performance Funnels" },
                { val: "100%", label: "Delivery Record", sub: "5.0★ Rated Agency" },
              ].map((s, i) => (
                <motion.div
                  key={i}
                  className="hero-stat-card"
                  whileHover={{ y: -4, borderColor: "rgba(0, 229, 255, 0.45)" }}
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                >
                  <ARBrackets size={10} color="rgba(0, 229, 255, 0.35)" thickness={1.5} />
                  <span className="hs-val">{s.val}</span>
                  <span className="hs-label">{s.label}</span>
                  <span className="hs-sub">{s.sub}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ── SEARCH & FILTER CONTROLS ── */}
        <section className="controls-section">
          <div className="controls-container">
            {/* Search Input Box */}
            <div className="search-box-wrapper">
              <span className="search-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
              </span>
              <input
                type="text"
                placeholder="Search brands, industries, or services (e.g. Starbucks, GIVA, Skincare, Retail)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery("")} 
                  className="clear-search-btn"
                  aria-label="Clear search"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Filter Pills with Count Badges */}
            <div className="filter-bar">
              {CATEGORIES.map((category) => {
                const count = categoryCounts[category];
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    onClick={() => setActiveCategory(category)}
                    className={`filter-pill ${isActive ? "active" : ""}`}
                  >
                    <span className="pill-name">{category}</span>
                    <span className={`pill-count ${isActive ? "pill-count-active" : ""}`}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── PROJECTS CARDS GRID ── */}
        <section className="grid-section">
          {filteredProjects.length > 0 ? (
            <StaggerReveal stagger={0.08} delay={0.1}>
              <div className="projects-grid">
                {filteredProjects.map((project, idx) => {
                  const displayIndex = PROJECTS.findIndex((p) => p.slug === project.slug) + 1;
                  const formattedIndex = String(displayIndex).padStart(2, "0");
                  const isInfluencer = isInfluencerAndVideo(project);

                  return (
                    <RevealItem key={project.slug}>
                      <Link href={`/portfolio/${project.slug}`} className="project-card-link">
                        <div className="project-card">
                          <ARBrackets size={14} color="rgba(0, 229, 255, 0.3)" thickness={1.5} />
                          
                          {/* Card Ambient Glow Top */}
                          <div className="card-top-glow" />

                          {/* Top Section: Dual-Tone Gradient Showcase Header */}
                          <div 
                            className="project-card-header"
                            style={{ background: project.gradient }}
                          >
                            {/* Radial Glow Highlight behind Logo */}
                            <div className="header-radial-glow" />

                            {/* Top HUD Badges */}
                            <div className="card-header-hud">
                              <span className="hud-status-badge">
                                <span className="hud-dot" />
                                {isInfluencer ? "INFLUENCER & VIDEO" : project.category.toUpperCase()}
                              </span>
                              <span className="case-index-tag">#{formattedIndex}</span>
                            </div>

                            {/* Brand Logo Container */}
                            {project.logoUrl ? (
                              <div className="card-logo-wrapper">
                                <img 
                                  src={project.logoUrl} 
                                  alt={`${project.client} Logo`} 
                                  className="card-logo-img" 
                                  loading="lazy"
                                />
                              </div>
                            ) : (
                              <div className="initials-avatar">{project.initials}</div>
                            )}

                            {/* Industry Sub-Label in Header */}
                            <div className="header-bottom-tag">
                              <span>{project.industry}</span>
                            </div>
                          </div>

                          {/* Card Body: Glassmorphism Info Section */}
                          <div className="project-card-body">
                            <div className="card-header-text">
                              <h3 className="card-client-name">
                                {project.client}
                                <span className="arrow-external">↗</span>
                              </h3>
                              <p className="card-tagline">{project.tagline}</p>
                            </div>

                            {/* Service Tags Row */}
                            <div className="card-tags-row">
                              {project.tags.slice(0, 3).map((tag) => (
                                <span key={tag} className="tag-pill">
                                  {tag}
                                </span>
                              ))}
                              {project.tags.length > 3 && (
                                <span className="tag-pill tag-pill-more">
                                  +{project.tags.length - 3}
                                </span>
                              )}
                            </div>

                            {/* Metrics HUD Row */}
                            <div className="card-metrics-row">
                              <div className="metric-badge-wrap">
                                <span className="metric-highlight-badge">{project.metricBadge}</span>
                              </div>
                              <div className="metric-big-stat">
                                <span className="stat-val">{project.metricValue}</span>
                                <span className="stat-lbl">{project.metricLabel}</span>
                              </div>
                            </div>

                            {/* Interactive Footer Action */}
                            <div className="card-footer-action">
                              <span className="action-text">EXPLORE CASE STUDY</span>
                              <span className="action-arrow">→</span>
                            </div>
                          </div>
                        </div>
                      </Link>
                    </RevealItem>
                  );
                })}
              </div>
            </StaggerReveal>
          ) : (
            <div className="empty-state">
              <div className="empty-icon">🔍</div>
              <h3>No projects match your search</h3>
              <p>Try searching for a different brand, industry keyword, or reset the filter.</p>
              <button
                onClick={() => {
                  setActiveCategory("All");
                  setSearchQuery("");
                }}
                className="reset-filter-btn"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </section>

        {/* ── BOTTOM HIGH-IMPACT CTA STRIP ── */}
        <section className="portfolio-cta-banner">
          <ARBrackets size={24} color="#00e5ff" thickness={2} />
          <MorphBlob className="cta-blob-1" />
          <MorphBlob className="cta-blob-2" />
          <div className="cta-grid-decor" aria-hidden="true" />

          <div className="cta-banner-content">
            <div className="cta-badge">
              <span className="pulse-indicator" />
              <span>LET&apos;S ACCELERATE YOUR GROWTH</span>
            </div>
            <h2 className="cta-banner-heading">Ready to Turn Your Brand Into Our Next Flagship Success Story?</h2>
            <p className="cta-banner-sub">
              Join 50+ visionary founders, enterprises, and retail powerhouses already dominating their markets with BotMate&apos;s AI-powered growth systems, influencer marketing, and cinematic video production.
            </p>
            <div className="cta-btns">
              <button 
                onClick={openGetStarted} 
                className="cta-banner-btn-primary"
              >
                Claim Free Strategy Session →
              </button>
              <Link href="/contact" className="cta-banner-btn-outline">
                Book a Discovery Call
              </Link>
            </div>
          </div>
        </section>
      </div>

      <Footer />

      <style jsx global>{`
        .portfolio-main {
          background: #05080c;
          min-height: 100vh;
          position: relative;
          color: #ffffff;
          font-family: "Montserrat", sans-serif !important;
          padding-top: 80px;
          overflow-x: hidden;
        }

        .portfolio-main * {
          font-family: "Montserrat", sans-serif !important;
          box-sizing: border-box;
        }

        .bg-decorations {
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: 0;
        }

        .ambient-grid-overlay {
          position: absolute;
          inset: 0;
          background-image: 
            linear-gradient(to right, rgba(0, 229, 255, 0.02) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0, 229, 255, 0.02) 1px, transparent 1px);
          background-size: 60px 60px;
          mask-image: radial-gradient(ellipse at 50% 20%, #000 60%, transparent 100%);
        }

        .blob-1 {
          top: 10%;
          left: -150px;
          width: 550px;
          height: 550px;
          background: radial-gradient(circle, rgba(0, 229, 255, 0.08) 0%, transparent 70%);
          opacity: 0.7;
        }

        .blob-2 {
          top: 45%;
          right: -150px;
          width: 650px;
          height: 650px;
          background: radial-gradient(circle, rgba(0, 102, 255, 0.06) 0%, transparent 70%);
          opacity: 0.6;
        }

        .portfolio-content-wrapper {
          max-width: 1360px;
          margin: 0 auto;
          padding: 30px 40px 100px;
          position: relative;
          z-index: 1;
        }

        /* ── HERO SECTION ── */
        .portfolio-hero {
          position: relative;
          padding: 70px 0 60px;
          text-align: center;
        }

        .hero-content {
          max-width: 920px;
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }

        .cyber-badge {
          display: inline-flex;
          gap: 10px;
          align-items: center;
          margin-bottom: 24px;
          padding: 6px 18px;
          border-radius: 50px;
          background: rgba(0, 229, 255, 0.04);
          border: 1px solid rgba(0, 229, 255, 0.2);
          box-shadow: 0 0 20px rgba(0, 229, 255, 0.08);
          font-family: monospace !important;
          font-size: 11.5px;
          letter-spacing: 0.25em;
          color: #00e5ff;
        }

        .pulse-indicator {
          width: 7px;
          height: 7px;
          background: #00e5ff;
          border-radius: 50%;
          box-shadow: 0 0 10px #00e5ff;
          animation: pulseGlow 1.8s infinite;
        }

        @keyframes pulseGlow {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.4); opacity: 0.4; }
        }

        .tag-bracket {
          color: rgba(0, 229, 255, 0.6);
          font-weight: 700;
        }

        .hero-title {
          font-size: clamp(40px, 6vw, 68px);
          font-weight: 900;
          color: #ffffff;
          line-height: 1.08;
          margin: 0 0 16px;
          letter-spacing: -2px;
          background: linear-gradient(180deg, #ffffff 40%, rgba(255, 255, 255, 0.7) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .title-line {
          height: 2px;
          background: linear-gradient(90deg, transparent, #00e5ff, transparent);
          border-radius: 2px;
          margin: 0 auto 24px;
          width: 140px;
          box-shadow: 0 0 18px rgba(0, 229, 255, 0.5);
        }

        .hero-subtitle {
          font-size: 17.5px;
          color: rgba(255, 255, 255, 0.72);
          line-height: 1.65;
          max-width: 760px;
          margin: 0 auto 36px;
          font-weight: 400;
        }

        .hero-subtitle strong {
          color: #00e5ff;
          font-weight: 600;
        }

        /* ── HERO STATS HUD ROW ── */
        .hero-stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
          margin-top: 36px;
        }

        .hero-stat-card {
          position: relative;
          background: rgba(6, 12, 20, 0.7);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(0, 229, 255, 0.16);
          border-radius: 16px;
          padding: 20px 18px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 3px;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
          transition: all 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
        }

        .hs-val {
          font-size: 32px;
          font-weight: 900;
          color: #00e5ff;
          letter-spacing: -1px;
          line-height: 1.1;
          text-shadow: 0 0 20px rgba(0, 229, 255, 0.35);
        }

        .hs-label {
          font-size: 12px;
          font-weight: 700;
          color: #ffffff;
          margin-top: 2px;
        }

        .hs-sub {
          font-size: 10px;
          color: rgba(255, 255, 255, 0.45);
          font-family: monospace !important;
          letter-spacing: 0.05em;
        }

        /* ── SEARCH & FILTER BAR ── */
        .controls-section {
          padding: 30px 0 45px;
        }

        .controls-container {
          display: flex;
          flex-direction: column;
          gap: 20px;
          align-items: center;
        }

        .search-box-wrapper {
          position: relative;
          width: 100%;
          max-width: 680px;
        }

        .search-icon {
          position: absolute;
          left: 20px;
          top: 50%;
          transform: translateY(-50%);
          color: rgba(0, 229, 255, 0.6);
          pointer-events: none;
        }

        .search-input {
          width: 100%;
          background: rgba(7, 14, 24, 0.75);
          backdrop-filter: blur(14px);
          border: 1px solid rgba(0, 229, 255, 0.2);
          border-radius: 50px;
          padding: 14px 48px 14px 52px;
          color: #ffffff;
          font-size: 14px;
          outline: none;
          transition: all 0.3s ease;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.35);
        }

        .search-input::placeholder {
          color: rgba(255, 255, 255, 0.35);
        }

        .search-input:focus {
          border-color: #00e5ff;
          box-shadow: 0 0 25px rgba(0, 229, 255, 0.25);
          background: rgba(10, 19, 32, 0.9);
        }

        .clear-search-btn {
          position: absolute;
          right: 18px;
          top: 50%;
          transform: translateY(-50%);
          background: rgba(255, 255, 255, 0.1);
          border: none;
          color: rgba(255, 255, 255, 0.6);
          width: 24px;
          height: 24px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          font-size: 11px;
          transition: all 0.2s ease;
        }

        .clear-search-btn:hover {
          background: rgba(0, 229, 255, 0.3);
          color: #ffffff;
        }

        .filter-bar {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          justify-content: center;
          max-width: 100%;
        }

        .filter-pill {
          background: rgba(8, 16, 26, 0.65);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(0, 229, 255, 0.15);
          color: rgba(255, 255, 255, 0.7);
          font-size: 13px;
          font-weight: 600;
          padding: 8px 18px;
          border-radius: 50px;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          transition: all 0.25s cubic-bezier(0.2, 0.8, 0.2, 1);
        }

        .filter-pill:hover {
          border-color: rgba(0, 229, 255, 0.45);
          color: #ffffff;
          transform: translateY(-2px);
          box-shadow: 0 4px 15px rgba(0, 229, 255, 0.1);
        }

        .filter-pill.active {
          background: rgba(0, 229, 255, 0.15);
          border-color: #00e5ff;
          color: #00e5ff;
          font-weight: 700;
          box-shadow: 0 0 20px rgba(0, 229, 255, 0.3);
        }

        .pill-count {
          background: rgba(255, 255, 255, 0.08);
          border-radius: 12px;
          padding: 2px 7px;
          font-size: 11px;
          font-family: monospace !important;
          color: rgba(255, 255, 255, 0.6);
        }

        .pill-count-active {
          background: #00e5ff;
          color: #05080c;
          font-weight: 800;
        }

        /* ── PROJECTS CARDS GRID ── */
        .grid-section {
          margin-bottom: 90px;
        }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 28px;
          align-items: stretch;
        }

        .projects-grid > :global(div),
        .projects-grid > div {
          height: 100%;
          display: flex;
          flex-direction: column;
        }

        .project-card-link {
          text-decoration: none;
          color: inherit;
          display: flex;
          flex-direction: column;
          width: 100%;
          height: 100%;
          flex: 1;
        }

        .project-card {
          background: rgba(8, 14, 22, 0.7);
          backdrop-filter: blur(16px);
          border: 1px solid rgba(0, 229, 255, 0.12);
          border-radius: 20px;
          overflow: hidden;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          transition: all 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);
          width: 100%;
          position: relative;
          height: 100%;
          box-shadow: 0 12px 36px rgba(0, 0, 0, 0.45);
        }

        .project-card-link:hover .project-card {
          border-color: rgba(0, 229, 255, 0.45);
          transform: translateY(-8px);
          box-shadow: 0 22px 50px rgba(0, 229, 255, 0.14), 0 0 30px rgba(0, 229, 255, 0.08);
        }

        .card-top-glow {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent, rgba(0, 229, 255, 0.6), transparent);
          opacity: 0;
          transition: opacity 0.35s ease;
          z-index: 4;
        }

        .project-card-link:hover .card-top-glow {
          opacity: 1;
        }

        /* Top Header: Logo Showcase */
        .project-card-header {
          height: 185px;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          overflow: hidden;
          flex-shrink: 0;
          border-bottom: 1px solid rgba(255, 255, 255, 0.06);
        }

        .header-radial-glow {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.08) 0%, transparent 75%);
          pointer-events: none;
        }

        .card-header-hud {
          position: absolute;
          top: 14px;
          left: 16px;
          right: 16px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          z-index: 3;
        }

        .hud-status-badge {
          background: rgba(5, 10, 16, 0.7);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(0, 229, 255, 0.25);
          color: #00e5ff;
          font-size: 9.5px;
          font-family: monospace !important;
          font-weight: 700;
          padding: 4px 10px;
          border-radius: 50px;
          letter-spacing: 0.08em;
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }

        .hud-dot {
          width: 5px;
          height: 5px;
          background: #00e5ff;
          border-radius: 50%;
          box-shadow: 0 0 6px #00e5ff;
        }

        .case-index-tag {
          font-family: monospace !important;
          font-size: 11px;
          font-weight: 700;
          color: rgba(255, 255, 255, 0.45);
          letter-spacing: 0.05em;
        }

        .card-logo-wrapper {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          height: 100%;
          z-index: 2;
          padding: 28px 16px 20px;
          transition: transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
        }

        .card-logo-img {
          width: 100%;
          height: 100%;
          max-height: 105px;
          max-width: 80%;
          object-fit: contain;
          filter: drop-shadow(0 6px 18px rgba(0, 0, 0, 0.6)) drop-shadow(0 0 10px rgba(0, 229, 255, 0.2));
          transition: transform 0.4s ease, filter 0.4s ease;
        }

        .project-card-link:hover .card-logo-wrapper {
          transform: scale(1.08);
        }

        .project-card-link:hover .card-logo-img {
          filter: drop-shadow(0 8px 25px rgba(0, 229, 255, 0.55)) brightness(1.15);
        }

        .initials-avatar {
          width: 70px;
          height: 70px;
          border-radius: 50%;
          background: rgba(0, 229, 255, 0.1);
          border: 1px solid rgba(0, 229, 255, 0.3);
          color: #00e5ff;
          font-size: 24px;
          font-weight: 800;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2;
        }

        .header-bottom-tag {
          position: absolute;
          bottom: 10px;
          left: 16px;
          right: 16px;
          text-align: center;
          font-size: 10px;
          color: rgba(255, 255, 255, 0.55);
          text-transform: uppercase;
          letter-spacing: 0.12em;
          font-family: monospace !important;
          z-index: 2;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        /* Card Body */
        .project-card-body {
          padding: 24px 22px 18px;
          display: flex;
          flex-direction: column;
          flex-grow: 1;
          background: rgba(7, 13, 20, 0.88);
        }

        .card-header-text {
          margin-bottom: 14px;
        }

        .card-client-name {
          font-size: 21px;
          font-weight: 800;
          color: #ffffff;
          margin: 0 0 8px 0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          letter-spacing: -0.5px;
          transition: color 0.25s ease;
        }

        .project-card-link:hover .card-client-name {
          color: #00e5ff;
        }

        .arrow-external {
          font-size: 16px;
          color: rgba(0, 229, 255, 0.4);
          transition: all 0.25s ease;
        }

        .project-card-link:hover .arrow-external {
          color: #00e5ff;
          transform: translate(2px, -2px);
        }

        .card-tagline {
          font-size: 13.5px;
          color: rgba(255, 255, 255, 0.65);
          line-height: 1.55;
          margin: 0;
          min-height: 42px;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        /* Tags */
        .card-tags-row {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-bottom: 20px;
          min-height: 28px;
        }

        .tag-pill {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(0, 229, 255, 0.12);
          color: rgba(255, 255, 255, 0.6);
          font-size: 11px;
          padding: 4px 9px;
          border-radius: 6px;
          font-weight: 500;
          transition: all 0.2s ease;
        }

        .project-card-link:hover .tag-pill {
          border-color: rgba(0, 229, 255, 0.25);
          color: rgba(255, 255, 255, 0.85);
        }

        .tag-pill-more {
          background: rgba(0, 229, 255, 0.08);
          color: #00e5ff;
        }

        /* Metrics */
        .card-metrics-row {
          margin-top: auto;
          border-top: 1px solid rgba(255, 255, 255, 0.06);
          padding-top: 16px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }

        .metric-highlight-badge {
          background: rgba(0, 229, 255, 0.08);
          border: 1px solid rgba(0, 229, 255, 0.2);
          color: #00e5ff;
          font-size: 11px;
          font-weight: 700;
          padding: 6px 12px;
          border-radius: 50px;
          display: inline-block;
          max-width: 160px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .metric-big-stat {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          text-align: right;
        }

        .stat-val {
          font-size: 26px;
          font-weight: 900;
          color: #00e5ff;
          line-height: 1;
          letter-spacing: -0.5px;
          text-shadow: 0 0 14px rgba(0, 229, 255, 0.3);
        }

        .stat-lbl {
          font-size: 9px;
          font-family: monospace !important;
          color: rgba(255, 255, 255, 0.4);
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-top: 3px;
        }

        /* Interactive Footer Strip */
        .card-footer-action {
          margin-top: 16px;
          padding-top: 12px;
          border-top: 1px dashed rgba(255, 255, 255, 0.08);
          display: flex;
          align-items: center;
          justify-content: space-between;
          color: rgba(0, 229, 255, 0.7);
          font-size: 11px;
          font-family: monospace !important;
          letter-spacing: 0.12em;
          font-weight: 700;
          transition: all 0.25s ease;
        }

        .action-arrow {
          font-size: 14px;
          transition: transform 0.25s ease;
        }

        .project-card-link:hover .card-footer-action {
          color: #00e5ff;
        }

        .project-card-link:hover .action-arrow {
          transform: translateX(4px);
        }

        /* Empty State */
        .empty-state {
          text-align: center;
          padding: 80px 20px;
          background: rgba(8, 14, 22, 0.6);
          border: 1px dashed rgba(0, 229, 255, 0.2);
          border-radius: 20px;
          max-width: 600px;
          margin: 0 auto;
        }

        .empty-icon {
          font-size: 40px;
          margin-bottom: 16px;
        }

        .empty-state h3 {
          font-size: 22px;
          font-weight: 700;
          color: #ffffff;
          margin: 0 0 8px;
        }

        .empty-state p {
          color: rgba(255, 255, 255, 0.6);
          font-size: 14px;
          margin-bottom: 24px;
        }

        .reset-filter-btn {
          background: #00e5ff;
          color: #05080c;
          border: none;
          padding: 10px 24px;
          border-radius: 50px;
          font-weight: 700;
          font-size: 13px;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .reset-filter-btn:hover {
          box-shadow: 0 0 20px rgba(0, 229, 255, 0.4);
          transform: translateY(-2px);
        }

        /* ── BOTTOM CTA BANNER ── */
        .portfolio-cta-banner {
          position: relative;
          background: linear-gradient(135deg, rgba(8, 16, 26, 0.95) 0%, rgba(5, 10, 16, 0.98) 100%);
          border: 1px solid rgba(0, 229, 255, 0.25);
          border-radius: 24px;
          padding: 64px 48px;
          text-align: center;
          overflow: hidden;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.6), inset 0 0 60px rgba(0, 229, 255, 0.04);
        }

        .cta-grid-decor {
          position: absolute;
          inset: 0;
          background-image: 
            linear-gradient(to right, rgba(0, 229, 255, 0.03) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0, 229, 255, 0.03) 1px, transparent 1px);
          background-size: 40px 40px;
          pointer-events: none;
        }

        .cta-blob-1 {
          position: absolute;
          top: -100px;
          left: -100px;
          width: 350px;
          height: 350px;
          background: radial-gradient(circle, rgba(0, 229, 255, 0.12) 0%, transparent 70%);
          pointer-events: none;
        }

        .cta-blob-2 {
          position: absolute;
          bottom: -100px;
          right: -100px;
          width: 350px;
          height: 350px;
          background: radial-gradient(circle, rgba(0, 102, 255, 0.12) 0%, transparent 70%);
          pointer-events: none;
        }

        .cta-banner-content {
          max-width: 780px;
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }

        .cta-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(0, 229, 255, 0.08);
          border: 1px solid rgba(0, 229, 255, 0.25);
          color: #00e5ff;
          font-size: 11px;
          font-family: monospace !important;
          letter-spacing: 0.2em;
          padding: 6px 16px;
          border-radius: 50px;
          margin-bottom: 20px;
        }

        .cta-banner-heading {
          font-size: clamp(28px, 4vw, 44px);
          font-weight: 900;
          color: #ffffff;
          line-height: 1.15;
          margin: 0 0 16px 0;
          letter-spacing: -1px;
        }

        .cta-banner-sub {
          font-size: 16px;
          color: rgba(255, 255, 255, 0.7);
          line-height: 1.6;
          margin: 0 auto 36px auto;
        }

        .cta-btns {
          display: flex;
          justify-content: center;
          gap: 16px;
          flex-wrap: wrap;
        }

        .cta-banner-btn-primary {
          background: #00e5ff;
          color: #05080c;
          border: none;
          border-radius: 50px;
          padding: 16px 36px;
          font-size: 15px;
          font-weight: 800;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
          box-shadow: 0 0 25px rgba(0, 229, 255, 0.35);
        }

        .cta-banner-btn-primary:hover {
          transform: translateY(-3px);
          box-shadow: 0 0 35px rgba(0, 229, 255, 0.6);
          background: #ffffff;
        }

        .cta-banner-btn-outline {
          background: transparent;
          color: #ffffff;
          border: 1px solid rgba(255, 255, 255, 0.25);
          border-radius: 50px;
          padding: 16px 32px;
          font-size: 15px;
          font-weight: 700;
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .cta-banner-btn-outline:hover {
          border-color: #00e5ff;
          color: #00e5ff;
          background: rgba(0, 229, 255, 0.05);
          transform: translateY(-3px);
        }

        /* ── RESPONSIVE BREAKPOINTS ── */
        @media (max-width: 1200px) {
          .projects-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 22px;
          }
          .hero-stats {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .portfolio-content-wrapper {
            padding: 20px 20px 60px;
          }
          .portfolio-hero {
            padding: 40px 0 30px;
          }
          .hero-stats {
            grid-template-columns: 1fr;
          }
          .projects-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }
          .filter-bar {
            justify-content: flex-start;
            overflow-x: auto;
            padding-bottom: 8px;
            width: 100%;
          }
          .portfolio-cta-banner {
            padding: 40px 24px;
          }
        }
      `}</style>
    </main>
  );
}
