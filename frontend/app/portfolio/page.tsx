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
  const [viewMode, setViewMode] = useState<"showcase" | "grid">("showcase");
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const { openGetStarted } = useGetStarted();

  const heroRef = useRef(null);
  const heroInView = useInView(heroRef, { once: true });

  // Top Flagship Projects for the Spotlight Showcase
  const spotlightProjects = useMemo(() => {
    return PROJECTS.filter((p) => p.featured).slice(0, 5);
  }, []);

  const currentSpotlight = spotlightProjects[spotlightIndex] || spotlightProjects[0] || PROJECTS[0];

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

  // Filter projects by category and search query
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
        (p.location && p.location.toLowerCase().includes(q)) ||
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
              <span className="tag-text">SYSTEM ARCHIVE // CLIENT WINS</span>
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
              From global retail icons like <strong>Starbucks</strong>, <strong>Apple Partner (iDestiny)</strong>, and <strong>Maybelline</strong> to high-growth Indian market leaders like <strong>GIVA</strong>, <strong>Dot &amp; Key</strong>, and <strong>Wonderla</strong> — explore how BotMate engineers viral reach, cinematic video production, and verifiable revenue.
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

        {/* ── FLAGSHIP SPOTLIGHT SHOWCASE (FEATURED PRESENTATION) ── */}
        {!searchQuery && activeCategory === "All" && (
          <section className="spotlight-section">
            <div className="section-hud-header">
              <div className="hud-header-left">
                <span className="hud-beacon" />
                <span className="hud-title">FEATURED ACTIVATION SPOTLIGHT</span>
              </div>
              <div className="hud-header-right">
                <span className="spotlight-counter">0{spotlightIndex + 1} / 0{spotlightProjects.length}</span>
              </div>
            </div>

            <div className="spotlight-card" style={{ borderTop: `2px solid ${currentSpotlight.accentColor || "#00e5ff"}` }}>
              <ARBrackets size={24} color={currentSpotlight.accentColor || "#00e5ff"} thickness={2} />
              
              <div className="spotlight-grid">
                {/* Left Column: Brand Story & Impact */}
                <div className="spotlight-info">
                  <div className="spotlight-badges-row">
                    <span className="badge-highlight" style={{ borderColor: currentSpotlight.accentColor || "#00e5ff", color: currentSpotlight.accentColor || "#00e5ff" }}>
                      ● {currentSpotlight.topBadge}
                    </span>
                    {currentSpotlight.location && (
                      <span className="badge-location">
                        📍 {currentSpotlight.location}
                      </span>
                    )}
                  </div>

                  <h2 className="spotlight-client-name">
                    {currentSpotlight.client}
                  </h2>
                  <p className="spotlight-tagline">
                    &ldquo;{currentSpotlight.tagline}&rdquo;
                  </p>

                  {/* Impact Stats Grid */}
                  <div className="spotlight-metrics-grid">
                    {currentSpotlight.metrics.map((m, i) => (
                      <div key={i} className="spotlight-metric-item">
                        <span className="metric-dot" style={{ background: currentSpotlight.accentColor || "#00e5ff" }} />
                        <span className="metric-text">{m}</span>
                      </div>
                    ))}
                  </div>

                  {/* Testimonial Quote Snippet */}
                  {currentSpotlight.testimonial && (
                    <div className="spotlight-quote-box">
                      <div className="quote-stars">★★★★★ 5.0 Verified Result</div>
                      <p className="quote-text">&ldquo;{currentSpotlight.testimonial.text}&rdquo;</p>
                      <span className="quote-author">
                        — {currentSpotlight.testimonial.author}, {currentSpotlight.testimonial.role}
                      </span>
                    </div>
                  )}

                  <div className="spotlight-action-row">
                    <Link href={`/portfolio/${currentSpotlight.slug}`} className="spotlight-cta-btn">
                      Explore Full Case Study →
                    </Link>
                    <a href={currentSpotlight.website} target="_blank" rel="noopener noreferrer" className="spotlight-web-link">
                      Official Site ↗
                    </a>
                  </div>
                </div>

                {/* Right Column: Cinematic Mockup Visual */}
                <div className="spotlight-visual-col">
                  <div 
                    className="cinema-phone-frame"
                    style={{ background: currentSpotlight.gradient }}
                  >
                    <div className="phone-camera-notch" />
                    
                    {/* Ambient Radial Halo */}
                    <div 
                      className="cinema-halo" 
                      style={{ background: `radial-gradient(circle, ${currentSpotlight.accentColor || "rgba(0, 229, 255, 0.4)"} 0%, transparent 70%)` }}
                    />

                    {/* Centered Brand Logo */}
                    {currentSpotlight.logoUrl && (
                      <div className="cinema-logo-wrap">
                        <img 
                          src={currentSpotlight.logoUrl} 
                          alt={currentSpotlight.client} 
                          className="cinema-logo-img" 
                        />
                      </div>
                    )}

                    {/* Video Player Floating Elements */}
                    <div className="cinema-overlay-content">
                      <div className="cinema-play-badge">
                        <span className="play-triangle">▶</span>
                        <span>4K REEL PRODUCTION</span>
                      </div>
                      <div className="cinema-result-badge">
                        {currentSpotlight.metricBadge}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

                {/* Bottom Selector Tabs */}
              <div className="spotlight-selector-bar">
                {spotlightProjects.map((proj, idx) => (
                  <button
                    key={proj.slug}
                    onClick={() => setSpotlightIndex(idx)}
                    className={`selector-tab ${spotlightIndex === idx ? "active" : ""}`}
                    style={spotlightIndex === idx ? { borderColor: proj.accentColor || "#00e5ff" } : {}}
                  >
                    <span className="tab-num">0{idx + 1}</span>
                    <span className="tab-name">{proj.client}</span>
                  </button>
                ))}
              </div>
            </div>
          </section>
        )}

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
                placeholder="Search by brand, industry, or service (e.g. Starbucks, GIVA, Skincare, Retail, Video)..."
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

            {/* Filter Pills with Count Badges & View Switcher */}
            <div className="filter-and-view-row">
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

              {/* View Mode Toggle (Showcase vs Grid) */}
              <div className="view-toggle-bar">
                <button 
                  onClick={() => setViewMode("showcase")}
                  className={`view-btn ${viewMode === "showcase" ? "active" : ""}`}
                  title="Showcase View with Deliverables & Quotes"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="8" rx="2" />
                    <rect x="3" y="13" width="18" height="8" rx="2" />
                  </svg>
                  <span>Showcase</span>
                </button>
                <button 
                  onClick={() => setViewMode("grid")}
                  className={`view-btn ${viewMode === "grid" ? "active" : ""}`}
                  title="Compact Grid View"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="7" height="7" rx="1" />
                    <rect x="14" y="3" width="7" height="7" rx="1" />
                    <rect x="3" y="14" width="7" height="7" rx="1" />
                    <rect x="14" y="14" width="7" height="7" rx="1" />
                  </svg>
                  <span>Grid</span>
                </button>
              </div>
            </div>

            {/* Results Count Readout */}
            <div className="results-readout">
              <span>SHOWING <strong>{filteredProjects.length}</strong> OF {PROJECTS.length} VERIFIED CLIENT CASE STUDIES</span>
            </div>
          </div>
        </section>

        {/* ── PROJECTS CARDS GRID (ELEVATED REPRESENTATION) ── */}
        <section className="grid-section">
          {filteredProjects.length > 0 ? (
            <StaggerReveal stagger={0.06} delay={0.05}>
              <div className={`projects-grid ${viewMode === "showcase" ? "projects-grid-showcase" : "projects-grid-compact"}`}>
                {filteredProjects.map((project) => {
                  const displayIndex = PROJECTS.findIndex((p) => p.slug === project.slug) + 1;
                  const formattedIndex = String(displayIndex).padStart(2, "0");
                  const isInfluencer = isInfluencerAndVideo(project);
                  const accent = project.accentColor || "#00e5ff";

                  return (
                    <RevealItem key={project.slug}>
                      <Link href={`/portfolio/${project.slug}`} className="project-card-link">
                        <div 
                          className={`project-card ${viewMode === "showcase" ? "project-card-showcase" : ""}`}
                          style={{ "--card-accent": accent } as React.CSSProperties}
                        >
                          <ARBrackets size={14} color={accent} thickness={1.5} />
                          
                          {/* Ambient Glow Line on Hover */}
                          <div className="card-top-glow" style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }} />

                          {/* Top Section: Dual-Tone Gradient Showcase Header */}
                          <div 
                            className="project-card-header"
                            style={{ background: project.gradient }}
                          >
                            {/* Radial Glow Highlight behind Logo */}
                            <div 
                              className="header-radial-glow"
                              style={{ background: `radial-gradient(circle at 50% 50%, ${accent}26 0%, transparent 75%)` }}
                            />

                            {/* Top HUD Badges */}
                            <div className="card-header-hud">
                              <span className="hud-status-badge">
                                <span className="hud-dot" style={{ background: accent, boxShadow: `0 0 8px ${accent}` }} />
                                {isInfluencer ? "INFLUENCER & VIDEO" : project.category.toUpperCase()}
                              </span>
                              <span className="case-index-tag">#{formattedIndex}</span>
                            </div>

                            {/* Cinematic Frame Preview Device */}
                            <div className="card-mockup-frame">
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
                                <div className="initials-avatar" style={{ color: accent, borderColor: accent }}>{project.initials}</div>
                              )}

                              {/* Glowing Reel / Case Study Indicator */}
                              <div className="mockup-reel-indicator">
                                <span className="reel-play-icon">▶</span>
                                <span>VERIFIED REEL</span>
                              </div>
                            </div>

                            {/* Industry & Location Sub-Label in Header */}
                            <div className="header-bottom-tag">
                              {project.location ? `📍 ${project.location}` : project.industry}
                            </div>
                          </div>

                          {/* Card Body: Glassmorphism Info Section */}
                          <div className="project-card-body">
                            <div className="card-header-text">
                              <div className="card-industry-meta">{project.industry}</div>
                              <h3 className="card-client-name">
                                <span>{project.client}</span>
                                <span className="arrow-external">↗</span>
                              </h3>
                              <p className="card-tagline">{project.tagline}</p>
                            </div>

                            {/* Campaign Deliverables Pills (Rich Representation) */}
                            {project.deliverables && project.deliverables.length > 0 && (
                              <div className="deliverables-box">
                                <span className="deliverables-label">CAMPAIGN DELIVERABLES:</span>
                                <div className="deliverables-pills">
                                  {project.deliverables.slice(0, 3).map((d) => (
                                    <span key={d} className="deliverable-pill">
                                      ✓ {d}
                                    </span>
                                  ))}
                                  {project.deliverables.length > 3 && (
                                    <span className="deliverable-pill-more">
                                      +{project.deliverables.length - 3} more
                                    </span>
                                  )}
                                </div>
                              </div>
                            )}

                            {/* Client Testimonial Snippet (In Showcase View) */}
                            {viewMode === "showcase" && project.testimonial && (
                              <div className="card-client-quote">
                                <div className="quote-micro-stars">★★★★★</div>
                                <p className="quote-micro-text">&ldquo;{project.testimonial.text}&rdquo;</p>
                                <span className="quote-micro-author">— {project.testimonial.author}</span>
                              </div>
                            )}

                            {/* Metrics HUD Row */}
                            <div className="card-metrics-row">
                              <div className="metric-badge-wrap">
                                <span className="metric-highlight-badge" style={{ borderColor: `${accent}40`, color: accent }}>
                                  {project.metricBadge}
                                </span>
                              </div>
                              <div className="metric-big-stat">
                                <span className="stat-val" style={{ color: accent, textShadow: `0 0 16px ${accent}40` }}>
                                  {project.metricValue}
                                </span>
                                <span className="stat-lbl">{project.metricLabel}</span>
                              </div>
                            </div>

                            {/* Interactive Footer Action */}
                            <div className="card-footer-action">
                              <span className="action-text">EXPLORE FULL CASE STUDY</span>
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
          background: #04070b;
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
          max-width: 1400px;
          margin: 0 auto;
          padding: 20px 40px 100px;
          position: relative;
          z-index: 1;
        }

        /* ── HERO SECTION ── */
        .portfolio-hero {
          position: relative;
          padding: 60px 0 50px;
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
          margin-bottom: 22px;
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
          max-width: 780px;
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
          background: rgba(6, 12, 20, 0.75);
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

        /* ── SPOTLIGHT FEATURED SHOWCASE ── */
        .spotlight-section {
          margin-bottom: 50px;
        }

        .section-hud-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 16px;
          padding: 0 4px;
        }

        .hud-header-left {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .hud-beacon {
          width: 8px;
          height: 8px;
          background: #00e5ff;
          border-radius: 50%;
          box-shadow: 0 0 10px #00e5ff;
          animation: pulseGlow 1.6s infinite;
        }

        .hud-title {
          font-size: 12px;
          font-weight: 700;
          font-family: monospace !important;
          color: #00e5ff;
          letter-spacing: 0.18em;
        }

        .spotlight-counter {
          font-size: 12px;
          font-family: monospace !important;
          color: rgba(255, 255, 255, 0.5);
          letter-spacing: 0.1em;
        }

        .spotlight-card {
          position: relative;
          background: linear-gradient(145deg, rgba(8, 16, 26, 0.85) 0%, rgba(4, 9, 15, 0.95) 100%);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(0, 229, 255, 0.2);
          border-radius: 24px;
          padding: 40px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.6), inset 0 0 40px rgba(0, 229, 255, 0.03);
          transition: all 0.3s ease;
        }

        .spotlight-grid {
          display: grid;
          grid-template-columns: 1.35fr 1fr;
          gap: 40px;
          align-items: center;
        }

        .spotlight-info {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .spotlight-badges-row {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          align-items: center;
        }

        .badge-highlight {
          font-size: 10px;
          font-family: monospace !important;
          font-weight: 700;
          letter-spacing: 0.12em;
          padding: 5px 12px;
          border-radius: 50px;
          background: rgba(0, 229, 255, 0.06);
          border: 1px solid #00e5ff;
        }

        .badge-location {
          font-size: 11px;
          color: rgba(255, 255, 255, 0.6);
          font-family: monospace !important;
          background: rgba(255, 255, 255, 0.04);
          padding: 4px 10px;
          border-radius: 50px;
        }

        .spotlight-client-name {
          font-size: clamp(28px, 3.5vw, 42px);
          font-weight: 900;
          color: #ffffff;
          line-height: 1.1;
          letter-spacing: -1px;
          margin: 0;
        }

        .spotlight-tagline {
          font-size: 16px;
          color: rgba(255, 255, 255, 0.75);
          line-height: 1.6;
          margin: 0;
        }

        .spotlight-metrics-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 10px;
          margin-top: 6px;
        }

        .spotlight-metric-item {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13.5px;
          color: rgba(255, 255, 255, 0.9);
          font-weight: 600;
        }

        .metric-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          flex-shrink: 0;
        }

        .spotlight-quote-box {
          background: rgba(255, 255, 255, 0.025);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-left: 3px solid #00e5ff;
          border-radius: 12px;
          padding: 16px 20px;
          margin-top: 4px;
        }

        .quote-stars {
          font-size: 11px;
          color: #ffd700;
          font-weight: 700;
          margin-bottom: 6px;
        }

        .quote-text {
          font-size: 13.5px;
          color: rgba(255, 255, 255, 0.8);
          font-style: italic;
          line-height: 1.5;
          margin: 0 0 6px;
        }

        .quote-author {
          font-size: 11px;
          color: rgba(255, 255, 255, 0.5);
          font-family: monospace !important;
        }

        .spotlight-action-row {
          display: flex;
          gap: 14px;
          align-items: center;
          margin-top: 8px;
        }

        .spotlight-cta-btn {
          background: #00e5ff;
          color: #05080c;
          font-weight: 800;
          font-size: 14px;
          padding: 12px 26px;
          border-radius: 50px;
          text-decoration: none;
          box-shadow: 0 0 20px rgba(0, 229, 255, 0.4);
          transition: all 0.25s ease;
        }

        .spotlight-cta-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 0 30px rgba(0, 229, 255, 0.6);
          background: #ffffff;
        }

        .spotlight-web-link {
          color: rgba(255, 255, 255, 0.7);
          font-size: 13px;
          text-decoration: none;
          padding: 12px 18px;
          border-radius: 50px;
          border: 1px solid rgba(255, 255, 255, 0.15);
          transition: all 0.2s ease;
        }

        .spotlight-web-link:hover {
          color: #00e5ff;
          border-color: #00e5ff;
        }

        /* Right Cinema Mockup */
        .spotlight-visual-col {
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .cinema-phone-frame {
          position: relative;
          width: 320px;
          height: 380px;
          border-radius: 28px;
          border: 2px solid rgba(255, 255, 255, 0.15);
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.7), 0 0 30px rgba(0, 229, 255, 0.15);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 24px;
        }

        .phone-camera-notch {
          position: absolute;
          top: 14px;
          width: 80px;
          height: 18px;
          background: #000000;
          border-radius: 12px;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .cinema-halo {
          position: absolute;
          inset: 0;
          opacity: 0.6;
          pointer-events: none;
        }

        .cinema-logo-wrap {
          position: relative;
          z-index: 2;
          width: 200px;
          height: 120px;
          display: flex;
          align-items: center;
          justify-content: center;
          filter: drop-shadow(0 10px 25px rgba(0, 0, 0, 0.7));
        }

        .cinema-logo-img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }

        .cinema-overlay-content {
          position: absolute;
          bottom: 24px;
          left: 20px;
          right: 20px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          align-items: center;
          z-index: 2;
        }

        .cinema-play-badge {
          background: rgba(0, 0, 0, 0.75);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(0, 229, 255, 0.3);
          color: #ffffff;
          font-size: 10.5px;
          font-family: monospace !important;
          padding: 6px 14px;
          border-radius: 50px;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .play-triangle {
          color: #00e5ff;
          font-size: 11px;
        }

        .cinema-result-badge {
          background: rgba(0, 229, 255, 0.15);
          border: 1px solid #00e5ff;
          color: #00e5ff;
          font-size: 11px;
          font-weight: 700;
          padding: 4px 12px;
          border-radius: 50px;
        }

        /* Bottom Selector Tabs */
        .spotlight-selector-bar {
          display: flex;
          gap: 12px;
          margin-top: 32px;
          padding-top: 24px;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          overflow-x: auto;
          scrollbar-width: none;
        }

        .selector-tab {
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 12px;
          padding: 10px 18px;
          display: flex;
          align-items: center;
          gap: 10px;
          color: rgba(255, 255, 255, 0.6);
          cursor: pointer;
          transition: all 0.2s ease;
          white-space: nowrap;
        }

        .selector-tab:hover {
          color: #ffffff;
          border-color: rgba(0, 229, 255, 0.3);
        }

        .selector-tab.active {
          background: rgba(0, 229, 255, 0.08);
          color: #ffffff;
          font-weight: 700;
          box-shadow: 0 0 15px rgba(0, 229, 255, 0.2);
        }

        .tab-num {
          font-family: monospace !important;
          font-size: 11px;
          color: #00e5ff;
          font-weight: 700;
        }

        .tab-name {
          font-size: 13px;
        }

        /* ── SEARCH & FILTER CONTROLS ── */
        .controls-section {
          padding: 20px 0 40px;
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
          max-width: 720px;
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

        .filter-and-view-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
          gap: 16px;
          flex-wrap: wrap;
        }

        .filter-bar {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          justify-content: center;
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

        /* View Mode Switcher */
        .view-toggle-bar {
          display: flex;
          background: rgba(7, 14, 24, 0.8);
          border: 1px solid rgba(0, 229, 255, 0.15);
          border-radius: 12px;
          padding: 4px;
          gap: 4px;
        }

        .view-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 6px 14px;
          border-radius: 8px;
          border: none;
          background: transparent;
          color: rgba(255, 255, 255, 0.6);
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .view-btn.active {
          background: rgba(0, 229, 255, 0.15);
          color: #00e5ff;
        }

        .results-readout {
          font-size: 11.5px;
          font-family: monospace !important;
          color: rgba(255, 255, 255, 0.45);
          letter-spacing: 0.12em;
        }

        .results-readout strong {
          color: #00e5ff;
        }

        /* ── PROJECTS CARDS GRID (ENHANCED) ── */
        .grid-section {
          margin-bottom: 90px;
        }

        .projects-grid {
          display: grid;
          gap: 28px;
          align-items: stretch;
        }

        .projects-grid-showcase {
          grid-template-columns: repeat(2, 1fr);
        }

        .projects-grid-compact {
          grid-template-columns: repeat(3, 1fr);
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
          background: rgba(7, 13, 20, 0.78);
          backdrop-filter: blur(16px);
          border: 1px solid rgba(0, 229, 255, 0.14);
          border-radius: 22px;
          overflow: hidden;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          transition: all 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);
          width: 100%;
          position: relative;
          height: 100%;
          box-shadow: 0 14px 40px rgba(0, 0, 0, 0.5);
        }

        .project-card-link:hover .project-card {
          border-color: var(--card-accent, #00e5ff);
          transform: translateY(-8px);
          box-shadow: 0 22px 55px rgba(0, 0, 0, 0.7), 0 0 35px rgba(0, 229, 255, 0.12);
        }

        .card-top-glow {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 2px;
          opacity: 0;
          transition: opacity 0.35s ease;
          z-index: 4;
        }

        .project-card-link:hover .card-top-glow {
          opacity: 1;
        }

        /* Top Header: Logo Showcase */
        .project-card-header {
          height: 200px;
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
          opacity: 0.6;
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
          background: rgba(5, 10, 16, 0.75);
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
          border-radius: 50%;
        }

        .case-index-tag {
          font-family: monospace !important;
          font-size: 11px;
          font-weight: 700;
          color: rgba(255, 255, 255, 0.45);
          letter-spacing: 0.05em;
        }

        /* Card Mockup Frame */
        .card-mockup-frame {
          position: relative;
          z-index: 2;
          width: 85%;
          height: 120px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 14px;
          background: rgba(0, 0, 0, 0.25);
          backdrop-filter: blur(6px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: inset 0 0 20px rgba(0, 0, 0, 0.4);
          transition: transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);
        }

        .project-card-link:hover .card-mockup-frame {
          transform: scale(1.05);
          border-color: rgba(255, 255, 255, 0.25);
        }

        .mockup-reel-indicator {
          position: absolute;
          bottom: -10px;
          background: rgba(5, 10, 16, 0.9);
          border: 1px solid rgba(0, 229, 255, 0.35);
          color: #ffffff;
          font-size: 9px;
          font-family: monospace !important;
          padding: 2px 8px;
          border-radius: 50px;
          display: flex;
          align-items: center;
          gap: 4px;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.6);
          opacity: 0.8;
          transition: all 0.25s ease;
        }

        .reel-play-icon {
          color: #00e5ff;
          font-size: 8px;
        }

        .project-card-link:hover .mockup-reel-indicator {
          opacity: 1;
          border-color: #00e5ff;
          transform: scale(1.05);
        }

        .card-logo-wrapper {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          height: 100%;
          padding: 14px;
        }

        .card-logo-img {
          width: 100%;
          height: 100%;
          max-height: 85px;
          max-width: 80%;
          object-fit: contain;
          filter: drop-shadow(0 6px 16px rgba(0, 0, 0, 0.6));
          transition: filter 0.35s ease;
        }

        .project-card-link:hover .card-logo-img {
          filter: drop-shadow(0 8px 24px rgba(0, 229, 255, 0.55)) brightness(1.15);
        }

        .initials-avatar {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background: rgba(0, 229, 255, 0.1);
          border: 1px solid rgba(0, 229, 255, 0.3);
          font-size: 22px;
          font-weight: 800;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .header-bottom-tag {
          position: absolute;
          bottom: 8px;
          left: 16px;
          right: 16px;
          text-align: center;
          font-size: 10px;
          color: rgba(255, 255, 255, 0.55);
          text-transform: uppercase;
          letter-spacing: 0.1em;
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
          background: rgba(6, 12, 19, 0.92);
        }

        .card-industry-meta {
          font-size: 11px;
          font-family: monospace !important;
          color: #00e5ff;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          margin-bottom: 6px;
        }

        .card-client-name {
          font-size: 22px;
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
          color: var(--card-accent, #00e5ff);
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
          color: rgba(255, 255, 255, 0.68);
          line-height: 1.55;
          margin: 0 0 16px;
          min-height: 42px;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        /* Deliverables Pills */
        .deliverables-box {
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: 10px;
          padding: 10px 12px;
          margin-bottom: 16px;
        }

        .deliverables-label {
          display: block;
          font-size: 9.5px;
          font-family: monospace !important;
          color: rgba(255, 255, 255, 0.4);
          letter-spacing: 0.12em;
          margin-bottom: 6px;
        }

        .deliverables-pills {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }

        .deliverable-pill {
          background: rgba(0, 229, 255, 0.05);
          border: 1px solid rgba(0, 229, 255, 0.18);
          color: rgba(255, 255, 255, 0.85);
          font-size: 11px;
          padding: 3px 8px;
          border-radius: 5px;
          font-weight: 500;
        }

        .deliverable-pill-more {
          color: #00e5ff;
          font-size: 11px;
          font-family: monospace !important;
          align-self: center;
        }

        /* Testimonial Quote in Showcase Mode */
        .card-client-quote {
          background: rgba(255, 255, 255, 0.02);
          border-left: 2px solid var(--card-accent, #00e5ff);
          border-radius: 4px;
          padding: 10px 14px;
          margin-bottom: 16px;
        }

        .quote-micro-stars {
          font-size: 10px;
          color: #ffd700;
          margin-bottom: 3px;
        }

        .quote-micro-text {
          font-size: 12px;
          color: rgba(255, 255, 255, 0.7);
          font-style: italic;
          line-height: 1.45;
          margin: 0 0 3px;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .quote-micro-author {
          font-size: 10px;
          color: rgba(255, 255, 255, 0.4);
          font-family: monospace !important;
        }

        /* Metrics HUD */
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
          background: rgba(0, 229, 255, 0.06);
          border: 1px solid rgba(0, 229, 255, 0.2);
          color: #00e5ff;
          font-size: 11px;
          font-weight: 700;
          padding: 6px 12px;
          border-radius: 50px;
          display: inline-block;
          max-width: 170px;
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
          line-height: 1;
          letter-spacing: -0.5px;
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
          .spotlight-grid {
            grid-template-columns: 1fr;
            gap: 30px;
          }
          .projects-grid-compact {
            grid-template-columns: repeat(2, 1fr);
          }
          .hero-stats {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 860px) {
          .projects-grid-showcase {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 768px) {
          .portfolio-content-wrapper {
            padding: 20px 20px 60px;
          }
          .portfolio-hero {
            padding: 40px 0 30px;
          }
          .spotlight-card {
            padding: 24px 20px;
          }
          .spotlight-action-row {
            flex-direction: column;
            align-items: stretch;
          }
          .spotlight-cta-btn, .spotlight-web-link {
            text-align: center;
          }
          .hero-stats {
            grid-template-columns: 1fr;
          }
          .projects-grid {
            grid-template-columns: 1fr !important;
            gap: 20px;
          }
          .filter-and-view-row {
            flex-direction: column;
            align-items: stretch;
          }
          .filter-bar {
            justify-content: flex-start;
            overflow-x: auto;
            padding-bottom: 8px;
            width: 100%;
          }
          .view-toggle-bar {
            align-self: center;
          }
          .portfolio-cta-banner {
            padding: 40px 24px;
          }
        }
      `}</style>
    </main>
  );
}
