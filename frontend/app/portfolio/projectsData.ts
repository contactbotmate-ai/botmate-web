export interface Project {
  slug: string;
  client: string;
  industry: string;
  category: string;
  gradient: string;
  initials: string;
  tagline: string;
  result: string;
  metrics: string[];
  challenge: string;
  solution: string;
  website: string;
  topBadge: string;
  cardBgType: "light" | "dark";
  tags: string[];
  metricBadge: string;
  metricValue: string;
  metricLabel: string;
  logoUrl?: string;
  youtubeEmbedId?: string;
  instagramEmbedId?: string;
  testimonial?: {
    author: string;
    role: string;
    avatarUrl?: string;
    text: string;
    rating: number;
    instagramUrl?: string;
  };
}

export const PROJECTS: Project[] = [
  {
    slug: "wonderla-bhubaneswar",
    client: "Wonderla Parks and Resorts",
    industry: "Entertainment, Amusement Parks & Tourism",
    category: "Social Media",
    gradient: "linear-gradient(135deg, #1c1438 0%, #351c75 50%, #100b21 100%)",
    initials: "WL",
    tagline: "High-adrenaline launch campaigns, influencer preview days, and viral ticket contests for Odisha's premier 50-acre amusement park.",
    result: "2.5M+ Launch Impressions",
    metrics: ["2.5M+ Video Impressions", "40+ Regional Creators Activated", "Opening Week Sold Out", "5.0★ Client Rating"],
    challenge: "Wonderla Holidays Ltd. launched Wonderla Bhubaneswar—a ₹190 Crore mega amusement & water park spread across 50 acres. They required high-impact regional marketing, widespread creator collaborations, and viral short-form video coverage to build massive anticipation and drive opening-week footfall across Odisha and neighboring states.",
    solution: "BotMate directed and executed the comprehensive Influencer Marketing and Cinematic Video Production campaign for Wonderla Bhubaneswar. We orchestrated exclusive creator preview days, produced high-adrenaline ride point-of-view reels, coordinated viral ticket giveaways, and managed localized Meta campaigns that resulted in packed park admissions throughout the launch season.",
    website: "https://wonderla.com",
    topBadge: "AMUSEMENT PARK & RESORTS",
    cardBgType: "dark",
    tags: ["Influencer Marketing", "Cinematic Video Production", "Park Launch", "Viral Giveaways"],
    metricBadge: "↑ 2.5M+ Launch Reach",
    metricValue: "2.5M+",
    metricLabel: "CAMPAIGN IMPRESSIONS",
    logoUrl: "/images/wonderla-clean.png",
    testimonial: {
      author: "Marketing & Park Operations",
      role: "Regional Marketing, Wonderla Bhubaneswar",
      text: "BotMate's creator management and cinematic video coverage for the Wonderla Bhubaneswar grand launch was phenomenal. Their high-energy reels and influencer promotions built massive excitement across the state and helped us deliver sold-out opening weekends!",
      rating: 5
    }
  },
  {
    slug: "dot-and-key",
    client: "Dot & Key Skincare",
    industry: "D2C Beauty & Clinical Skincare",
    category: "Branding",
    gradient: "linear-gradient(135deg, #2b1120 0%, #521c3b 50%, #180812 100%)",
    initials: "DK",
    tagline: "Scaling clinical fruit-forward skincare through high-conversion beauty creator reels, UGC funnels, and D2C performance marketing.",
    result: "3.5× Campaign ROAS",
    metrics: ["3.5× Paid Campaign ROAS", "1.8M+ Reel Views", "50+ Micro-Creators Mobilized", "4.9★ Client Rating"],
    challenge: "Dot & Key, a leading D2C skincare brand backed by Nykaa, needed creative influencer marketing and short-form video campaigns to spotlight their barrier-repair moisturizers and fruit-active serums to Gen-Z and millennial skincare enthusiasts in regional high-growth tier-1 and tier-2 markets.",
    solution: "BotMate deployed an aesthetic user-generated content (UGC) and influencer marketing funnel. We scripted and produced relatable skincare routine reels, dermatologist-backed educational breakdowns, and seasonal hydration campaigns—delivering exceptional click-through rates and driving scalable acquisition across Meta and YouTube.",
    website: "https://dotandkey.com",
    topBadge: "D2C SKINCARE & BEAUTY",
    cardBgType: "dark",
    tags: ["Influencer Marketing", "UGC Video Production", "Performance Creative", "D2C Scaling"],
    metricBadge: "↑ 3.5× Campaign ROAS",
    metricValue: "3.5×",
    metricLabel: "PERFORMANCE ROAS",
    logoUrl: "/images/dot-and-key-clean.png",
    testimonial: {
      author: "Growth Marketing Team",
      role: "D2C Brand Marketing, Dot & Key Skincare",
      text: "BotMate's influencer creative direction and short-form video production helped us crack regional engagement with remarkable efficiency. Their content converted brilliantly across our acquisition funnels!",
      rating: 5
    }
  },
  {
    slug: "maybelline-new-york",
    client: "Maybelline New York",
    industry: "Global Cosmetics & Beauty",
    category: "Branding",
    gradient: "linear-gradient(135deg, #1f0b0e 0%, #4a121b 50%, #120406 100%)",
    initials: "MN",
    tagline: "Driving viral beauty trends and retail glam activations through high-impact beauty influencer collaborations and cinematic product reels.",
    result: "2M+ Video Views",
    metrics: ["2.0M+ Campaign Views", "30+ Beauty Vloggers", "+55% Retail Uplift", "5.0★ Client Rating"],
    challenge: "Maybelline New York required localized beauty influencer marketing, trend-jacking makeup reels, and retail product showcase videos to drive buzz around key cosmetic launches (including SuperStay, Sky High, and Fit Me ranges) across regional retail counters and e-commerce platforms.",
    solution: "BotMate produced high-gloss 4K makeup tutorial reels, before-and-after transformation showcases, and swatching demonstrations featuring leading regional beauty creators. We coordinated live in-store beauty demos and digital creator distribution that amplified brand visibility and store counter sales.",
    website: "https://maybelline.co.in",
    topBadge: "GLOBAL COSMETICS & BEAUTY",
    cardBgType: "dark",
    tags: ["Beauty Influencers", "Glam Video Production", "Product Showcases", "Retail Activations"],
    metricBadge: "↑ 2M+ Video Views",
    metricValue: "2M+",
    metricLabel: "CAMPAIGN VIEWS",
    logoUrl: "/images/maybelline-clean.png",
    testimonial: {
      author: "Regional Marketing Lead",
      role: "Brand Activations, Maybelline New York",
      text: "BotMate's production quality and beauty creator network delivered exceptional impact for our cosmetic campaigns. Their trendy visual pacing and flawless makeup videography elevated our product launches effortlessly!",
      rating: 5
    }
  },
  {
    slug: "starbucks-esplanade",
    client: "Starbucks (Nexus Esplanade)",
    industry: "F&B • Specialty Coffee & Retail",
    category: "Social Media",
    gradient: "linear-gradient(135deg, #002b1c 0%, #006241 50%, #001810 100%)",
    initials: "SB",
    tagline: "High-energy influencer marketing and cinematic video production for Odisha's premier Starbucks at Nexus Esplanade Mall.",
    result: "1.2M+ Reach & Viral Reels",
    metrics: ["1.2M+ Video Impressions", "25+ Top Influencers Activated", "40K+ Store Footfall Boost", "4.9★ Client Rating"],
    challenge: "Starbucks' flagship outlet at Nexus Esplanade Mall, Bhubaneswar (Odisha's landmark debut store operated by Tata Starbucks Private Limited) needed to generate massive buzz, engage youthful lifestyle audiences, and drive high-intent footfall across the twin cities during seasonal beverage launches and festive campaigns.",
    solution: "BotMate directed and executed comprehensive Influencer Marketing and Cinematic Video Production. We collaborated with top regional lifestyle creators, fashion influencers, and food vloggers to produce aesthetic cafe walkthroughs, seasonal beverage tasting reels, and viral short-form storytelling that positioned Starbucks Esplanade as the ultimate youth lifestyle hub.",
    website: "https://starbucks.in",
    topBadge: "INFLUENCER MARKETING & VIDEO PRODUCTION",
    cardBgType: "dark",
    tags: ["Influencer Marketing", "Video Production", "Cinematic Reels", "Store Footfall"],
    metricBadge: "↑ 1.2M+ Video Impressions",
    metricValue: "1.2M+",
    metricLabel: "CAMPAIGN REACH",
    logoUrl: "/images/starbucks-clean.png",
    testimonial: {
      author: "Store Operations & Retail Experience",
      role: "Nexus Esplanade Store Management, Tata Starbucks Pvt. Ltd.",
      text: "BotMate's influencer marketing coordination and video production quality exceeded all expectations. Their viral reels and creator collaborations captured the vibrant Starbucks store vibe perfectly, driving packed tables and remarkable social media buzz across Bhubaneswar.",
      rating: 5
    }
  },
  {
    slug: "idestiny-apple",
    client: "iDestiny (Apple Premium Partner)",
    industry: "Consumer Tech & Apple Retail",
    category: "Social Media",
    gradient: "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #020617 100%)",
    initials: "iD",
    tagline: "Spotlighting Apple flagship launches and festive retail campaigns through high-impact influencer marketing and cinematic video production.",
    result: "800K+ Tech Video Reach",
    metrics: ["800K+ Video Views", "18+ Tech & Lifestyle Creators", "+65% Festive Footfall", "5.0★ Client Rating"],
    challenge: "iDestiny (CS Trade Link Private Limited), the premier Apple Premium Partner at Nexus Esplanade Mall, Bhubaneswar, required high-octane digital marketing and cinematic promotional video content for new iPhone / MacBook launches, festive trade-in offers, and student discount campaigns to drive in-store traffic and device upgrades.",
    solution: "BotMate executed a multi-tiered Influencer Marketing and Cinematic Video Production strategy. We produced sleek unboxing reels, in-store hands-on experience videos, and partnered with prominent tech vloggers and lifestyle creators to highlight exchange bonuses, instant bank cashbacks, and device ecosystem demos—sparking major footfall spikes at Nexus Esplanade.",
    website: "https://idestiny.in",
    topBadge: "APPLE PREMIUM PARTNER",
    cardBgType: "dark",
    tags: ["Influencer Marketing", "Cinematic Video Production", "Apple Launches", "Retail Promotions"],
    metricBadge: "↑ 65% In-Store Footfall",
    metricValue: "+65%",
    metricLabel: "STORE FOOTFALL BOOST",
    logoUrl: "/images/idestiny-clean.png",
    testimonial: {
      author: "Mr. Vijay Dugar",
      role: "Founder, iDestiny & Director, CS Trade Link Pvt. Ltd.",
      text: "BotMate took our Apple flagship product launches at Nexus Esplanade Mall to another level. Their influencer marketing collaborations and cinematic 4K unboxing and store walkthrough videos captured the Apple elegance flawlessly, resulting in packed stores and massive festive trade-in sales across Bhubaneswar.",
      rating: 5
    }
  },
  {
    slug: "pranveda-ayurveda",
    client: "PRANVED",
    industry: "Ayurvedic Wellness & Holistic Health",
    category: "Branding",
    gradient: "linear-gradient(135deg, #0e2912 0%, #1a5223 50%, #06180a 100%)",
    initials: "PV",
    tagline: "Scaling a modern Vedic wellness and holistic health brand through premium digital branding, luxury packaging design, and performance funnels.",
    result: "3.8× D2C Order Growth",
    metrics: ["3.8× D2C Revenue Growth", "Holistic Wellness Launch", "45K+ Community Size", "4.9★ Client Rating"],
    challenge: "PRANVED, a contemporary Ayurvedic wellness brand merging ancient Charaka Samhita wisdom with holistic health practices, needed an authoritative digital brand identity, luxury visual storytelling, and high-conversion e-commerce funnels to compete in the premium wellness market.",
    solution: "BotMate designed a comprehensive digital growth strategy for PRANVED. We developed high-gloss visual brand assets, chakra and wellness educational reels, and high-converting Meta and Google ad funnels tailored for holistic lifestyle consumers. We highlighted their authentic, natural Ayurvedic philosophy, generating consistent pan-India repeat orders.",
    website: "https://pranveda.in",
    topBadge: "AYURVEDIC WELLNESS & HOLISTIC HEALTH",
    cardBgType: "dark",
    tags: ["Ayurvedic Branding", "D2C Performance Ads", "Holistic Content Strategy", "Chakra & Wellness"],
    metricBadge: "↑ 3.8× D2C Growth",
    metricValue: "3.8×",
    metricLabel: "D2C REVENUE SCALED",
    logoUrl: "/images/pranveda-clean.png",
    testimonial: {
      author: "Founding Team",
      role: "Leadership, PRANVED",
      text: "BotMate understood the soul of PRANVED's classical Ayurvedic philosophy immediately. Their branding, visual content production, and performance funnels drove a remarkable 3.8× surge in our orders across India. True visionaries in holistic brand storytelling!",
      rating: 5
    }
  },
  {
    slug: "ruchi-masala",
    client: "Ruchi Masala",
    industry: "FMCG & Food Processing",
    category: "Branding",
    gradient: "linear-gradient(135deg, #0c2414 0%, #1a4f29 50%, #08170c 100%)",
    initials: "RM",
    tagline: "Capturing legacy taste and premier food product launches through cinematic event & product shoots.",
    result: "5.0★ Event & Product Shoots",
    metrics: ["5.0★ Client Rating", "4K Commercial Shoots", "100+ Products Shot", "100% Brand Elevation"],
    challenge: "Ruchi Foodline, an iconic household brand since 1976, required ultra-high-definition visual production for major corporate events and their extensive product catalogue. They needed cinematic storytelling that honoured their decades-long legacy while appealing to contemporary consumers across national and regional markets.",
    solution: "We directed and executed comprehensive event video coverage and premium commercial product shoots for Mr. Arbind Sahoo and the Ruchi Foodline team. Employing 4K cinematic camera rigs, customized studio lighting, and post-production color grading, we delivered high-converting visual assets optimized for digital campaigns, television, and print packaging.",
    website: "https://ruchifoodline.com",
    topBadge: "FMCG / FOOD PROCESSING",
    cardBgType: "dark",
    tags: ["Event Shoots", "Product Shoots", "Cinematic Videography", "Commercial Ads"],
    metricBadge: "↑ 5.0★ Heritage Quality",
    metricValue: "4K",
    metricLabel: "CINEMATIC SHOOTS",
    logoUrl: "/images/ruchi-masala-clean.png",
    testimonial: {
      author: "Mr. Arbind Sahoo",
      role: "Director, Ruchi Foodline",
      avatarUrl: "/images/arbind-sahoo.jpg",
      text: "BotMate's production quality for our corporate event shoots and product photography was top-notch. Their cinematic coverage and eye for detail highlighted Ruchi's heritage and brand stature wonderfully. Highly recommended!",
      rating: 5
    }
  },
  {
    slug: "nif-global",
    client: "NIF Global",
    industry: "Fashion & Design Institute",
    category: "Branding",
    gradient: "linear-gradient(135deg, #1f0b27 0%, #451553 50%, #120417 100%)",
    initials: "NG",
    tagline: "Master event planning for NAVYATA 2026, managing celebrity guests, runway production, and influencer hype.",
    result: "NAVYATA 2026 Planned & Executed",
    metrics: ["NAVYATA 2026 Event Planned", "15+ Celebrities & Influencers", "500K+ Event Impressions", "5.0★ Client Rating"],
    challenge: "NIF Global Bhubaneswar (New York Institute of Fashion Global) required an elite event planning and talent management partner for NAVYATA 2026, their flagship annual fashion runway. The production demanded seamless end-to-end event planning, high-profile celebrity and influencer coordination, stage direction, and multi-channel hype generation.",
    solution: "BotMate served as the official Event Planner of NAVYATA 2026. We oversaw comprehensive event architecture—from runway stage setup, lighting, and timeline execution to full VIP management of visiting celebrities and top fashion influencers. In tandem, we produced real-time viral reels, press coordination, and event coverage that maximized brand prestige across Odisha and beyond.",
    website: "https://nifglobalbbsr.com",
    topBadge: "EVENT PLANNING & MANAGEMENT",
    cardBgType: "dark",
    tags: ["Event Planning", "Celebrity Management", "Influencer Marketing", "NAVYATA 2026"],
    metricBadge: "↑ NAVYATA 2026 Milestone",
    metricValue: "15+",
    metricLabel: "CELEBS & INFLUENCERS",
    logoUrl: "/images/nif-global-clean.png",
    testimonial: {
      author: "Mr. Asutosh Panda",
      role: "Center Director, NIF Global BBSR",
      avatarUrl: "/images/asutosh-panda.jpg",
      text: "BotMate worked as the Event Planner of NAVYATA 2026 and did an incredible job managing our celebrity guests, influencers, and overall stage operations. Their precision, creative energy, and coordination made NAVYATA 2026 a resounding success for NIF Global Bhubaneswar!",
      rating: 5
    }
  },
  {
    slug: "property-odisha",
    client: "Property Odisha",
    industry: "Real Estate & Property Advisory",
    category: "SEO & Ads",
    gradient: "linear-gradient(135deg, #021226 0%, #06244d 50%, #010a17 100%)",
    initials: "PO",
    tagline: "Managing full-spectrum 360° digital marketing, high-impact promotions, and buyer acquisition across Odisha.",
    result: "+45% High-Intent Leads",
    metrics: ["Entire Digital Marketing Managed", "₹5Cr+ Pipeline Sourced", "+45% High-Intent Leads", "5.0★ Client Rating"],
    challenge: "Property Odisha, led by Founder & Managing Director Mr. Biswajit Panigrahi, needed an end-to-end digital growth partner to handle their complete digital marketing, promotional strategy, and high-intent buyer acquisition across Odisha.",
    solution: "BotMate took complete charge of Property Odisha's entire digital marketing and promotional ecosystem. We engineered targeted Meta and Google ad funnels, high-performing organic social media campaigns, and local search visibility—consistently generating verified buyer and investor inquiries for their premium real estate inventory.",
    website: "https://propertyodisha.com",
    topBadge: "DIGITAL MARKETING & PROMOTIONS",
    cardBgType: "dark",
    tags: ["Digital Marketing", "Meta & Google Ads", "Social Promotions", "Lead Funnels"],
    metricBadge: "↑ 360° Digital Promotions",
    metricValue: "+45%",
    metricLabel: "QUALIFIED LEADS",
    logoUrl: "/images/property-odisha-clean.png",
    testimonial: {
      author: "Mr. Biswajit Panigrahi",
      role: "Founder & Managing Director, Property Odisha",
      text: "BotMate manages the entire digital marketing and promotions for Property Odisha. From strategic ad funnels to daily social visibility, their dedicated efforts have significantly grown our client reach and generated consistent high-ticket property inquiries across Odisha.",
      rating: 5
    }
  },
  {
    slug: "andy-makeup-artist",
    client: "ANDY Make-up & Arts",
    industry: "Celebrity Makeup & Bridal Styling",
    category: "Branding",
    gradient: "linear-gradient(135deg, #1f0b18 0%, #451536 50%, #12040e 100%)",
    initials: "AM",
    tagline: "Full-scale digital marketing, 4K videography, and cinematic edits for Odisha's premier celebrity makeup artist.",
    result: "500K+ Viral Video Views",
    metrics: ["Entire Digital Marketing Managed", "4K Cinematic Videography", "500K+ Viral Reel Views", "5.0★ Client Rating"],
    challenge: "Mr. A Palai AKA ANDY, a celebrated makeup artist renowned for celebrity makeovers, bridal artistry, and masterclasses, required an elite media agency to manage their complete digital marketing, on-location videography, and cinematic post-production edits.",
    solution: "BotMate took complete charge of ANDY Make-up & Arts' end-to-end digital marketing and creative visual production. We directed on-location videography with cinematic 4K camera gear, crafted trend-setting color-graded edits, and executed organic distribution strategies across Instagram and Meta that fueled viral engagement and calendar-filling bridal bookings.",
    website: "https://instagram.com",
    topBadge: "CELEBRITY MAKEUP & CINEMATIC EDITS",
    cardBgType: "dark",
    tags: ["Digital Marketing", "Videography", "Cinematic Editing", "Reels & Social Growth"],
    metricBadge: "↑ 4.2× Booking Inquiries",
    metricValue: "4.2×",
    metricLabel: "BOOKING INQUIRIES",
    logoUrl: "/images/andy-makeup-clean.png",
    testimonial: {
      author: "Mr. A Palai AKA ANDY",
      role: "Founder, ANDY Make-up & Arts",
      avatarUrl: "/images/andy-palai.jpg",
      text: "BotMate manages our entire digital marketing, videography, and cinematic edits with incredible artistic precision. They know how to capture the nuances of makeup artistry on camera and package it into viral, cinematic content that keeps our bookings full year-round!",
      rating: 5
    }
  },
  {
    slug: "motwani-constructions",
    client: "Motwani Constructions",
    industry: "Real Estate & Construction",
    category: "Web Development",
    gradient: "linear-gradient(135deg, #1c1917 0%, #44403c 50%, #0c0a09 100%)",
    initials: "MC",
    tagline: "Building a high-converting digital presence and PMAY award-winning brand identity for top builders in Odisha.",
    result: "25+ Yrs Legacy Digitized",
    metrics: ["25+ Years Legacy", "PMAY Award Winner 2025", "100% Brand Alignment", "4.9★ Client Rating"],
    challenge: "Motwani Constructions, with over 25 years of real estate excellence and 40 years of leadership in Odisha, needed a modern digital portal and brand strategy to showcase ongoing premium projects like Anantam, Anandam, and Codename Cascade to homebuyers.",
    solution: "We engineered a high-performance web platform and digital branding suite for Motwani Constructions. Highlighting their PMAY Award 2025 recognition, sustainable building practices, and project tours, we established an authoritative online presence that continuously generates high-intent homeowner inquiries.",
    website: "https://motwaniconstructions.com",
    topBadge: "BUILDERS & DEVELOPERS",
    cardBgType: "dark",
    tags: ["Web Development", "Brand Identity", "Real Estate Marketing", "UI/UX Design"],
    metricBadge: "↑ 25+ Yrs Trust Digitized",
    metricValue: "25+",
    metricLabel: "YEARS LEGACY",
    logoUrl: "/images/motwani-constructions-clean.png",
    testimonial: {
      author: "Saroj Kumar Das",
      role: "Founder and Managing Director, Motwani Constructions",
      text: "BotMate captured the true essence of our 25-year legacy and PMAY award-winning projects. Their web design and digital branding elevated Motwani Constructions' online presence to match our offline reputation of trust and quality. Exceptional team!",
      rating: 5,
      avatarUrl: "/images/saroj-kumar-das.jpg"
    }
  },
  {
    slug: "shree-radha-groups",
    client: "Shree Radha Groups",
    industry: "Real Estate & Construction",
    category: "Social Media",
    gradient: "linear-gradient(135deg, #2b1f07 0%, #594210 50%, #1a1304 100%)",
    initials: "SR",
    tagline: "Building a powerful digital brand and generating ₹3 Lac sales organically.",
    result: "+31% Sales Growth",
    metrics: ["31% Sales Growth", "₹3 Lac Sales Done", "100K+ Public Reach", "4.8★ Rated Work"],
    challenge: "Shree Radha Groups wanted to establish an online identity, build trust in their real estate developments, and drive high-intent leads without overspending on paid ads.",
    solution: "We deployed a robust organic Social Media Marketing strategy combined with targeted local SEO. We focused on high-quality real estate project tours, customer review videos, and local intent keywords to capture and convert buyers.",
    website: "https://shreeradhagroups.com",
    topBadge: "REAL ESTATE",
    cardBgType: "dark",
    tags: ["Social Media", "Local SEO", "Content Strategy"],
    metricBadge: "↑ 31% Sales Growth",
    metricValue: "31%",
    metricLabel: "SALES GROWTH",
    logoUrl: "/images/shree-radha-groups-clean.png",
    youtubeEmbedId: "dQw4w9WgXcQ",
    testimonial: {
      author: "Mr. Satya Narayan Senapaty",
      role: "Founder & Owner, Shree Radha Groups",
      text: "BotMate has completely transformed our online marketing. Their Social Media and SEO strategies have boosted our organic sales growth by 31% and generated over ₹3 Lac in sales. We are extremely pleased with their professionalism!",
      rating: 5,
      avatarUrl: "/images/satya-narayan-senapaty.jpg"
    }
  },
  {
    slug: "firstcry-intellitots",
    client: "FirstCry Intellitots Gajapati Nagar",
    industry: "Education & Childcare",
    category: "Social Media",
    gradient: "linear-gradient(135deg, #0e2a47 0%, #1b4975 50%, #0a1c30 100%)",
    initials: "FC",
    tagline: "Showcasing vibrant childcare spaces through cinematic shoots.",
    result: "5★ Rating & Max Enrollment",
    metrics: ["5.0★ Client Rating", "100% Enrollment Goal", "50K+ Video Views", "2.4× Admission Inquiries"],
    challenge: "FirstCry Intellitots Gajapati Nagar wanted to showcase their state-of-the-art campus and nurture-first philosophy to parents. They needed top-tier creative assets to increase admissions enquiries in Bhubaneswar.",
    solution: "We directed and produced a series of high-quality cinematic tours and advertisement shoots highlighting safety protocols, interactive play areas, and classroom activities. We launched these creatives via local hyper-targeted campaigns.",
    website: "https://www.instagram.com/p/CqM0LFly-jw/",
    topBadge: "PRESCHOOL / DAYCARE",
    cardBgType: "dark",
    tags: ["Cinematic Shoot", "Commercial Ads", "Social Media"],
    metricBadge: "↑ 5.0★ Rated Review",
    metricValue: "5.0★",
    metricLabel: "CLIENT RATING",
    logoUrl: "/images/firstcry-intellitots-clean.png",
    youtubeEmbedId: "dQw4w9WgXcQ",
    instagramEmbedId: "CqM0LFly-jw",
    testimonial: {
      author: "Nikesh Patro",
      role: "Owner, Gajapati Nagar Branch",
      text: "BotMate delivered an exceptional cinematic shoot that perfectly captured our preschool's vibrant spirit. Their advertising campaign reached thousands of local parents, boosting our enrollment queries beyond expectations. Professional, creative, and highly recommended!",
      rating: 5,
      instagramUrl: "https://www.instagram.com/p/DSDQ7ydgVrJ/",
      avatarUrl: "/images/nikesh-patro.jpg"
    }
  },
  {
    slug: "sandal-verse",
    client: "Sandal Verse Pvt. Ltd.",
    industry: "Agro-Forestry & Farming",
    category: "Branding",
    gradient: "linear-gradient(135deg, #0f3818 0%, #1b5e2b 50%, #0a2410 100%)",
    initials: "SV",
    tagline: "Capturing the scale of sandalwood contract farming through cinematic videography.",
    result: "5★ Rating & High Brand Value",
    metrics: ["5.0★ Client Rating", "4K Video Quality", "250+ Acres Showcased", "100% Client Satisfaction"],
    challenge: "Sandal Verse Pvt. Ltd. needed to present the expansive scale, scientific management, and long-term value of their sandalwood contract farming plantation to global investors and buyers.",
    solution: "We directed and produced a premium cinematic brand film using professional 4K cameras and high-end drone shoots. This captured the vastness of the plantation, soil management techniques, and climate-positive impact, boosting their brand equity.",
    website: "https://sandalverse.com",
    topBadge: "AGRO-FORESTRY",
    cardBgType: "dark",
    tags: ["Cinematic Shoot", "Drone Videography", "Brand Video"],
    metricBadge: "↑ 5.0★ Rated Review",
    metricValue: "4K",
    metricLabel: "VIDEO QUALITY",
    logoUrl: "/images/sandal-verse-clean.png",
    youtubeEmbedId: "dQw4w9WgXcQ",
    testimonial: {
      author: "Mr. Amitanshu Rout",
      role: "CEO, Sandal Verse Pvt. Ltd.",
      text: "The cinematic and drone shoot produced by BotMate exceeded our expectations. They beautifully captured the scale and vision of our white sandalwood project, providing us with an invaluable asset for investor pitching and marketing. Absolute professionals!",
      rating: 5,
      avatarUrl: "/images/amitanshu-rout.jpg"
    }
  },
  {
    slug: "kippl",
    client: "KIPPL",
    industry: "Real Estate & Infrastructure",
    category: "Branding",
    gradient: "linear-gradient(135deg, #0e1d33 0%, #1b3861 50%, #091321 100%)",
    initials: "KP",
    tagline: "Designing premium brochures and informative brand assets for infrastructure leaders.",
    result: "4.7★ Rating & Max Alignment",
    metrics: ["4.7★ Client Rating", "15+ Creative Assets", "100% Brand Alignment", "4.8/5 Design Score"],
    challenge: "Kapilash Infrasol Project Pvt. Ltd. (KIPPL), based at DLF Cyber City, Patia, Bhubaneswar, needed professional corporate brochures, flyers, and informative branding assets to pitch their infrastructure projects to enterprise clients and government bodies.",
    solution: "We designed a complete set of premium marketing brochures, corporate profile decks, and technical infographics. The layouts perfectly incorporated their brand guidelines and highlighted project delivery timelines, leading to successful corporate bidding.",
    website: "https://kippl.in",
    topBadge: "INFRASTRUCTURE",
    cardBgType: "dark",
    tags: ["Brochure Design", "Information Design", "Corporate Identity"],
    metricBadge: "↑ 4.7★ Rated Designs",
    metricValue: "15+",
    metricLabel: "ASSETS DELIVERED",
    logoUrl: "/images/kippl-clean.png",
    youtubeEmbedId: "dQw4w9WgXcQ",
    testimonial: {
      author: "Mr. Ankit Singla",
      role: "CEO, KIPPL",
      text: "The brochure designs and corporate presentation decks provided by BotMate were of outstanding quality. They perfectly aligned with our corporate identity and helped us pitch our projects to corporate clients with great success. Highly recommended!",
      rating: 5,
      avatarUrl: "/images/ankit-singla.jpg"
    }
  },
  {
    slug: "technest-solutions",
    client: "TechNest Solutions",
    industry: "B2B SaaS",
    category: "SEO & Ads",
    gradient: "linear-gradient(135deg, #4d2600 0%, #994d00 50%, #331a00 100%)",
    initials: "TN",
    tagline: "5× ROAS. Every single month.",
    result: "5× ROAS Consistently",
    metrics: ["5× ROAS on Meta Ads", "₹80K/Month Ad Budget Managed", "+95% MQL Growth", "Cost per Lead reduced by 60%"],
    challenge: "TechNest was spending ₹80,000/month on Meta Ads with a 1.2× ROAS and no clear attribution model. Their targeting was broad and their creatives hadn't been refreshed in 6 months.",
    solution: "We rebuilt their entire paid ads funnel — new audience segmentation by job title and company size, fresh creative sets every 3 weeks, a retargeting ladder from awareness to demo-booking, and weekly budget reallocation based on ROAS data.",
    website: "https://technestsolutions.com",
    topBadge: "HEALTH & WELLNESS",
    cardBgType: "light",
    tags: ["Meta Ads", "Audience Segmentation", "Funnel Optimization"],
    metricBadge: "↑ 5x ROAS in 30 days",
    metricValue: "5x",
    metricLabel: "ROAS",
    logoUrl: "/images/technest-clean.png",
    youtubeEmbedId: "dQw4w9WgXcQ",
    testimonial: {
      author: "Mr. Rajesh Malhotra",
      role: "VP Marketing, TechNest Solutions",
      text: "BotMate rebuilt our entire paid ads funnel from scratch. Achieving a consistent 5× ROAS month after month has allowed us to scale our acquisition with complete clarity. Exceptional performance marketing execution!",
      rating: 5,
      avatarUrl: "/images/satya-narayan-senapaty.jpg"
    }
  },
  {
    slug: "glowbox-india",
    client: "GlowBox India",
    industry: "Beauty & D2C",
    category: "Branding",
    gradient: "linear-gradient(135deg, #4d1000 0%, #992100 50%, #290b00 100%)",
    initials: "GB",
    tagline: "80% of queries handled by AI. Before 9am.",
    result: "80% Queries Automated",
    metrics: ["80% Customer Queries Automated", "3× Faster Response Time", "4.8★ Customer Satisfaction", "₹1.2L/Month Support Cost Saved"],
    challenge: "GlowBox India's support team was handling 400+ daily WhatsApp and Instagram DM queries manually. Response time averaged 6 hours, causing cart abandonment and negative reviews.",
    solution: "We built a custom AI chatbot integrated with their product catalog, FAQ database, and order tracking API. The bot handles size queries, order status, returns, and product recommendations — escalating only complex issues to humans.",
    website: "https://glowboxindia.com",
    topBadge: "SAAS / B2B",
    cardBgType: "light",
    tags: ["AI Chatbot", "WhatsApp API", "CRM Integration"],
    metricBadge: "↑ 80% Queries Automated",
    metricValue: "80%",
    metricLabel: "QUERIES AUTOMATED",
    logoUrl: "/images/glowbox-clean.png",
    youtubeEmbedId: "dQw4w9WgXcQ",
    testimonial: {
      author: "Priya Sharma",
      role: "Operations Lead, GlowBox India",
      text: "The AI chatbot system built by BotMate handles 80% of our customer queries before 9 AM every single day. Response times dropped from hours to instant resolution, boosting customer delight!",
      rating: 5,
      avatarUrl: "/images/nikesh-patro.jpg"
    }
  }
];
