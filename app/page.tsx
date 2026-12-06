"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDownRight, ArrowUpRight, ArrowRight, Mail, Menu, X, Database, Layers3, Workflow, Sparkles, Search } from "lucide-react";
import { GlassButton, GlassCard, GlassInput, GlassLayer, GlassTabs } from "@/components/liquid-glass";
import { gatherPage } from "@/components/liquid-glass/glass-gather";

const roles = [
  { period: "MAY 2026 — NOW", company: "Deloitte", role: "Data Engineer 2", desc: "Building AWS infrastructure for Ataccama Data Quality at a leading U.S. banking organization, across cloud foundations, Databricks workflows and enterprise data governance.", tags: ["AWS", "Terraform", "Databricks", "Ataccama"] },
  { period: "NOV 2022 — MAY 2026", company: "Cognizant Technology Solutions", role: "Data Engineer", desc: "Engineered lakehouse platforms, ingestion frameworks, MDM / Golden Record solutions, APIs and governed ETL pipelines across enterprise data environments.", tags: ["PySpark", "Apache Iceberg", "AWS S3", "SQL"] },
  { period: "2018 — 2022", company: "Modern College of Engineering · SPPU", role: "B.E. Electronics & Telecommunications", desc: "Engineering degree with Honors in Artificial Intelligence & Machine Learning. CGPA 9.34 / 10.", tags: ["Engineering", "AI / ML"] },
];
const featured = [
  { n: "01", title: "AWS Data Quality Platform", kind: "orb", eyebrow: "CLOUD · GOVERNANCE", desc: "Cloud foundations for governed data-quality workloads, combining AWS infrastructure, Terraform and Databricks.", stack: "AWS / TERRAFORM / DATABRICKS", href: "https://www.linkedin.com/in/yashdantale" },
  { n: "02", title: "Databricks Lakehouse", kind: "layers", eyebrow: "DATA PLATFORMS", desc: "10TB+ legacy migration to Apache Iceberg on S3, with scalable PySpark processing and governed lakehouse patterns.", stack: "PYSPARK / ICEBERG / S3", href: "https://github.com/yashdantale" },
  { n: "03", title: "Golden Record", kind: "network", eyebrow: "MDM · DATA QUALITY", desc: "Identity-resolution workflows reconciling disparate records into a trusted, quality-checked source of truth.", stack: "MDM / XREF / SQL", href: "https://github.com/yashdantale" },
];
const builds = [
  ["SQL Lineage Visualizer", "Interactive table- and column-level SQL lineage with multi-dialect parsing, focus highlighting and export.", "Python · FastAPI · SQLGlot · React Flow", "https://github.com/yashdantale/sql-lineage-visualizer", "https://sql-lineage-visualizer.netlify.app/"],
  ["SparkTune Pro", "A resource calculator that helps data engineers reason about Spark cluster sizing and configuration.", "Apache Spark · React · Vite", "https://github.com/yashdantale/SparkTune-Pro", "https://sparktunepro.netlify.app/"],
  ["Ether-Cloud", "A decentralized cloud-storage application built around Ethereum smart contracts and IPFS storage.", "Ethereum · IPFS · Truffle", "https://github.com/yashdantale/Ether-Cloud", ""],
  ["Image Fourier Transform", "An interactive tool to explore frequency-domain image representations and inverse reconstruction.", "Python · NumPy · SciPy · Streamlit", "https://github.com/yashdantale/Image-Fourier-Transform-", "https://yashdantale-image-fourier-transform--app-z0w9m2.streamlit.app/"],
];
const metrics = [["4 YEARS", "professional experience"], ["10TB+", "legacy data migrated"], ["10M+", "records processed daily"], ["30%", "Spark execution improvement"], ["40%", "reporting lag reduced"], ["15+ hrs", "saved each week"], ["25%", "fewer data-quality errors"]];
const techGroups = { all: ["AWS", "Terraform", "Databricks", "PySpark", "Apache Iceberg", "Python", "SQL", "Spark", "Docker", "React", "Azure", "Hadoop", "Scala", "Airflow", "LangChain", "RAG", "Vector databases"], cloud: ["AWS", "Terraform", "Azure", "Docker"], data: ["Databricks", "PySpark", "Apache Iceberg", "SQL", "Spark", "Hadoop", "Airflow"], ai: ["LangChain", "RAG", "Vector databases"], engineering: ["Python", "React", "Scala"] } as const;

function LinkedinIcon({ size = 16 }: { size?: number }) { return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z"/></svg>; }

function GithubIcon({ size = 16 }: { size?: number }) { return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 .1.76 2.13 3.16 1.6.1-.73.4-1.23.7-1.51-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.16-3-.12-.28-.5-1.42.11-2.96 0 0 .95-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.1-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.16 1.78 1.16 3 0 4.29-2.61 5.23-5.1 5.51.4.35.75 1.03.75 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"/></svg>; }

function Mark({ kind }: { kind: string }) { return <div className={`artwork artwork-${kind}`} aria-hidden="true"><span className="art-orbit orbit-a"/><span className="art-orbit orbit-b"/><span className="art-orbit orbit-c"/><span className="art-core">{kind === "layers" ? <Layers3/> : kind === "network" ? <Workflow/> : <Database/>}</span><i className="art-node node-a"/><i className="art-node node-b"/><i className="art-node node-c"/><span className="art-caption">SYSTEMS / IN MOTION</span></div> }
function Reveal({ children, className = "", id, glass = false }: { children: React.ReactNode; className?: string; id?: string; glass?: boolean }) { return <div id={id} className={`reveal ${glass ? "reveal-glass-wrap" : className}`}>{glass ? <GlassCard material="clear" tint={0.34} blur={5} className={`mobile-glass-surface ${className}`}>{children}</GlassCard> : children}</div> }

export default function Home() {
  const [toolGroup, setToolGroup] = useState<keyof typeof techGroups>("all");
  const [projectQuery, setProjectQuery] = useState("");
  const [isMobile, setIsMobile] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!menuOpen) return;
    const closeOnOutside = (event: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) setMenuOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("pointerdown", closeOnOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 760px)");
    const syncMobile = () => setIsMobile(mobileQuery.matches);
    syncMobile();
    mobileQuery.addEventListener("change", syncMobile);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const onPageAction = (event: MouseEvent) => {
      if (reduceMotion || event.defaultPrevented || event.button !== 0) return;
      const target = event.target instanceof Element
        ? event.target.closest<HTMLElement>('button, a, [role="button"], [role="tab"], input[type="submit"], input[type="button"]')
        : null;
      if (!target || target.hasAttribute("disabled") || target.getAttribute("aria-disabled") === "true") return;
      const link = target.closest<HTMLAnchorElement>("a");
      if (link && (link.target === "_blank" || link.hasAttribute("download") || /^(mailto:|tel:)/i.test(link.href))) return;
      // Wait for hash navigation and React's click update so the effect starts at the
      // control's final position after the browser has handled the tap.
      window.requestAnimationFrame(() => {
        if (!target.isConnected) return;
        const bounds = target.getBoundingClientRect();
        const point = { x: bounds.left + bounds.width / 2, y: bounds.top + bounds.height / 2 };
        if (coarsePointer) {
          // A small compositor-only ring gives touch devices feedback without taking a
          // full DOM/WebGL snapshot for every tap.
          const ripple = document.createElement("span");
          ripple.className = "touch-page-ripple";
          ripple.setAttribute("aria-hidden", "true");
          ripple.style.left = `${point.x}px`;
          ripple.style.top = `${point.y}px`;
          document.body.appendChild(ripple);
          const animation = ripple.animate(
            [
              { opacity: 0, transform: "translate(-50%, -50%) scale(.28)" },
              { opacity: 0.52, offset: 0.18, transform: "translate(-50%, -50%) scale(.62)" },
              { opacity: 0, transform: "translate(-50%, -50%) scale(1)" },
            ],
            { duration: 520, easing: "cubic-bezier(.2,.8,.2,1)" },
          );
          animation.onfinish = () => ripple.remove();
          animation.oncancel = () => ripple.remove();
          return;
        }
        gatherPage(point, { span: 340, haze: 8, keep: target });
      });
    };
    document.addEventListener("click", onPageAction);
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); } }), { threshold: .1, rootMargin: "0px 0px -4% 0px" });
    document.querySelectorAll(".reveal").forEach((el, i) => { (el as HTMLElement).style.setProperty("--reveal-index", String(i % 5)); observer.observe(el); });
    // Keep both the desktop navigation and the phone dock in sync with the section in view.
    const navigationSections = ["approach", "experience", "work", "contact"];
    let ticking = false;
    const updateScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        document.documentElement.style.setProperty("--scroll-progress", `${max > 0 ? (window.scrollY / max) * 100 : 0}%`);
        document.body.classList.toggle("has-scrolled", window.scrollY > 140);
        const marker = window.innerHeight * 0.42;
        let active = "";
        navigationSections.forEach(id => {
          const section = document.getElementById(id);
          if (section && section.getBoundingClientRect().top <= marker) active = id;
        });
        if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 8) active = "contact";
        document.querySelectorAll<HTMLAnchorElement>(".nav-links a, .mobile-dock a").forEach(link => {
          if (active && link.hash === `#${active}`) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
        ticking = false;
      });
    };
    // Scroll state also drives the mobile dock, so keep this listener even when motion is reduced.
    window.addEventListener("scroll", updateScroll, { passive: true });
    updateScroll();
    return () => { observer.disconnect(); window.removeEventListener("scroll", updateScroll); document.removeEventListener("click", onPageAction); mobileQuery.removeEventListener("change", syncMobile); };
  }, []);
  return <main>
    <div className="scroll-progress" aria-hidden="true"><i/></div><div className="grain" aria-hidden="true"/><header data-glass-host="" className="topbar liquid-surface liquid-nav"><GlassLayer material="tinted" tint={0.12} blur={12} swell={false} /><a className="wordmark" href="#top" aria-label="Yash Dantale home"><span>YD</span><i/></a><nav id="primary-navigation" className="nav-links" aria-label="Main navigation"><a href="#approach">Approach</a><a href="#experience">Experience</a><a href="#work">Selected work</a><a href="#contact">Contact</a></nav><div className="nav-right"><span className="status-static"><i aria-hidden="true"/> AVAILABLE FOR THE RIGHT CONVERSATION</span><GlassButton asChild material="tinted" size="sm" pull={false} icon={<ArrowDownRight size={14}/>} className="resume-action"><a href="/resume.pdf" download="Yash-Dantale-Resume.pdf" aria-label="Download resume">Resume</a></GlassButton></div><div className="mobile-glass-menu" ref={menuRef}>
      <button type="button" data-glass-host="" className="mobile-menu-trigger" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="mobile-navigation-panel" onClick={() => setMenuOpen(value => !value)}>
        <GlassLayer material="tinted" tint={0.18} blur={18} swell={false}/>
        <span className="mobile-menu-icon">{menuOpen ? <X size={20}/> : <Menu size={20}/>}</span>
      </button>
      {menuOpen && <GlassCard id="mobile-navigation-panel" material="tinted" className="mobile-menu-surface">
        <nav aria-label="Mobile navigation">
          <a href="#approach" onClick={() => setMenuOpen(false)}><span>01</span> Approach <ArrowUpRight size={15}/></a>
          <a href="#experience" onClick={() => setMenuOpen(false)}><span>02</span> Experience <ArrowUpRight size={15}/></a>
          <a href="#work" onClick={() => setMenuOpen(false)}><span>03</span> Selected work <ArrowUpRight size={15}/></a>
          <a href="#contact" onClick={() => setMenuOpen(false)}><span>04</span> Contact <ArrowUpRight size={15}/></a>
        </nav>
      </GlassCard>}
    </div></header>
    <section className="hero" id="top"><div className="hero-left"><div className="eyebrow"><span className="eyebrow-line"/> DATA ENGINEER · PUNE, INDIA</div><div className="hero-name-lockup"><span className="name-kicker">ENGINEER / BUILDER</span><span className="hero-name">YASH <b>DANTALE</b></span><span className="name-rule" aria-hidden="true"/></div><h1>Building the<br/><em>flow</em> behind<br/>trusted data<span className="period">.</span></h1><p className="hero-intro">I’m Yash Dantale — a data engineer working across cloud infrastructure, lakehouse platforms and data quality. I turn complex data systems into something dependable.</p><div className="hero-actions"><GlassButton asChild material="tinted" size="md" className="button button-bright liquid-control" pull={false}><a href="#work">Explore my work <ArrowDownRight size={16}/></a></GlassButton><a className="text-link" href="mailto:yashdantale@gmail.com">Let’s talk <ArrowUpRight size={15}/></a></div><div className="hero-meta"><span>01 / ENGINEERING</span><span>02 / SYSTEMS THINKING</span><span>03 / TRUSTED DATA</span></div></div><div className="hero-art-wrap"><GlassCard material="clear" tint={0.3} blur={2} live className="hero-art caustic liquid-surface liquid-hero-surface"><div className="art-label label-top"><span>FIG. 001</span><span>DATA SYSTEMS</span></div><div className="hero-sphere"><div className="sphere-inner"/><div className="sphere-ring ring-one"/><div className="sphere-ring ring-two"/><div className="sphere-ring ring-three"/><div className="sphere-glint"/></div><div className="art-coordinate coord-one">18°31' N<br/>73°51' E</div><div className="art-coordinate coord-two">FLOW STATE<br/><b>ACTIVE</b></div><div className="art-label label-bottom"><span>STRUCTURE / SIGNAL</span><span>2026</span></div></GlassCard><div className="art-note"><span className="note-dot"/> Designed for scale. Built for trust.</div></div><a className="scroll-cue" href="#approach"><span>SCROLL TO EXPLORE</span><i/></a></section>
    <section className="manifesto section-pad" id="approach"><div className="section-index"><span>01</span><span>THE APPROACH</span></div><div className="manifesto-content"><Reveal><p className="overline">BEYOND THE PIPELINE</p><h2>Good data engineering is invisible.<br/><span>Its impact isn’t.</span></h2></Reveal><div className="manifesto-bottom"><p>I care about the layer beneath the interface: the infrastructure that stays reproducible, the pipelines that stay performant, and the quality checks that make people trust what they see.</p><div className="principles"><div><span>01</span><b>Build with intent</b><p>Infrastructure and workflows designed to be understandable, repeatable and maintainable.</p></div><div><span>02</span><b>Make quality structural</b><p>Validation, lineage and governance belong in the flow—not as an afterthought.</p></div><div><span>03</span><b>Optimize the real bottleneck</b><p>Balance performance, scale and cost with outcomes that can be measured.</p></div></div></div></div></section>
    <section className="metrics-band"><div className="metrics-head"><span>SELECTED IMPACT</span><span>MEASURED IN PRODUCTION</span></div><div className="metrics-grid">{metrics.map(([value,label],i)=><Reveal key={value} className="metric-cell" glass={isMobile}><strong>{value}</strong><span>{label}</span><i>0{i+1}</i></Reveal>)}</div></section>
    <section className="systems section-pad" id="systems"><div className="section-index"><span>02</span><span>HOW THE SYSTEM FLOWS</span></div><div className="systems-heading"><Reveal><p className="overline">FROM SOURCE TO TRUST</p><h2>Make complexity<br/><em>visible.</em></h2></Reveal><p>Reliable data products are built as a chain of observable, testable stages. This is the mental model behind my work across cloud infrastructure, processing and quality.</p></div><Reveal className="flow-panel caustic liquid-surface" glass={isMobile}><div className="flow-top"><span>REFERENCE ARCHITECTURE / 001</span><span><i/> DATA PATH</span></div><div className="flowchart" role="img" aria-label="Data architecture flow from sources through ingestion, lakehouse processing, data quality and trusted outputs"><div className="flow-node"><span className="flow-node-icon">01</span><b>Sources</b><small>APIs · Files · DBs</small></div><span className="flow-link"><i/></span><div className="flow-node"><span className="flow-node-icon">02</span><b>Ingest</b><small>Orchestrate · Validate</small></div><span className="flow-link"><i/></span><div className="flow-node flow-node-active"><span className="flow-node-icon">03</span><b>Lakehouse</b><small>S3 · Iceberg · Spark</small></div><span className="flow-link"><i/></span><div className="flow-node"><span className="flow-node-icon">04</span><b>Quality</b><small>Rules · Lineage · MDM</small></div><span className="flow-link"><i/></span><div className="flow-node"><span className="flow-node-icon">05</span><b>Trusted data</b><small>Serve · Govern · Use</small></div></div><div className="flow-foot"><span>OBSERVABILITY</span><div className="flow-observe"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div><span>QUALITY THROUGH THE PIPELINE</span></div></Reveal><div className="analytics-grid"><Reveal className="analytics-card liquid-surface" glass={isMobile}><div className="analytics-title"><div><span className="overline">PERFORMANCE</span><h3>Engineering impact</h3></div><span className="chart-label">SELECTED METRICS</span></div><div className="bar-chart" role="img" aria-label="Selected relative engineering improvements: Spark execution 30 percent, reporting lag reduction 40 percent, data quality errors reduced 25 percent"><div className="bar-row"><span>Spark execution</span><div className="bar-track"><i style={{width:"30%"}}/></div><b>30%</b></div><div className="bar-row"><span>Reporting lag</span><div className="bar-track"><i style={{width:"40%"}}/></div><b>40%</b></div><div className="bar-row"><span>Data quality errors</span><div className="bar-track"><i style={{width:"25%"}}/></div><b>25%</b></div></div><p className="chart-note">Reported improvements from prior engineering work; each metric describes a different outcome.</p></Reveal><Reveal className="analytics-card scale-card liquid-surface" glass={isMobile}><div className="analytics-title"><div><span className="overline">DATA AT SCALE</span><h3>Platform footprint</h3></div><Database size={18}/></div><div className="scale-stats"><div><strong>10<span>TB+</span></strong><small>LEGACY DATA MIGRATED</small></div><div><strong>10<span>M+</span></strong><small>RECORDS / DAY</small></div></div><svg className="sparkline" viewBox="0 0 480 90" role="img" aria-label="Illustrative data processing trend, not a measured time series"><defs><linearGradient id="sparkFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#c9f36a" stopOpacity=".22"/><stop offset="100%" stopColor="#c9f36a" stopOpacity="0"/></linearGradient></defs><path d="M0 76 C30 70 42 73 65 58 S102 65 130 46 S168 53 195 39 S238 48 267 28 S309 41 338 24 S382 32 405 14 S448 19 480 5 L480 90 L0 90Z" fill="url(#sparkFill)"/><path d="M0 76 C30 70 42 73 65 58 S102 65 130 46 S168 53 195 39 S238 48 267 28 S309 41 338 24 S382 32 405 14 S448 19 480 5" fill="none" stroke="#c9f36a" strokeWidth="2" vectorEffect="non-scaling-stroke"/><path d="M0 89H480" stroke="currentColor" strokeOpacity=".15" strokeDasharray="3 5"/></svg><p className="chart-note">Illustrative visual only—not production telemetry or a time-series chart.</p></Reveal></div></section>
    <section className="experience section-pad" id="experience"><div className="section-index"><span>03</span><span>EXPERIENCE & EDUCATION</span></div><div className="experience-head"><Reveal><p className="overline">THE WORK SO FAR</p><h2>Learn. Build.<br/><em>Improve.</em></h2></Reveal><p className="experience-summary">From data platforms and large-scale migration to cloud infrastructure and enterprise data quality, each chapter has added another layer to how I approach engineering.</p></div><div className="role-list">{roles.map((role,i)=><Reveal key={role.company} className="role-row liquid-surface" glass={isMobile}><div className="role-period">{role.period}<span>0{i+1}</span></div><div className="role-main"><div className="role-title-line"><div><h3>{role.company}</h3><p>{role.role}</p></div>{i===0 && <span className="current-tag"><i/> CURRENT</span>}</div><p className="role-desc">{role.desc}</p><div className="tag-list">{role.tags.map(t=><span key={t}>{t}</span>)}</div></div><ArrowUpRight className="role-arrow" size={18}/></Reveal>)}</div><div className="cert-strip"><div><Sparkles size={17}/><span>CREDENTIALS</span></div><p>Databricks Certified Data Engineer Associate <i/> Databricks Certified Generative AI Engineer Associate <i/> Microsoft Azure Data Fundamentals <i/> GSI NVIDIA Technologies Curriculum</p></div></section>
    <section className="work section-pad" id="work"><div className="section-index"><span>04</span><span>SELECTED WORK</span></div><div className="work-heading"><Reveal><p className="overline">SYSTEMS WITH A PURPOSE</p><h2>Work that moves<br/><em>data forward.</em></h2></Reveal><p>Enterprise platforms and personal builds, connected by one question: how can this system be more useful, resilient and clear?</p></div><div className="featured-list">{featured.map((project,i)=><Reveal key={project.n} className={`featured-card foil-card liquid-surface ${i===0 ? "featured-wide" : ""}`} glass={isMobile}><a href={project.href} target="_blank" rel="noreferrer" className="featured-inner"><div className="featured-art"><Mark kind={project.kind}/><span className="art-index">PROJECT / {project.n}</span></div><div className="featured-copy"><div className="project-eyebrow"><span>{project.eyebrow}</span><span>{project.n} — 03</span></div><h3>{project.title}</h3><p>{project.desc}</p><div className="project-bottom"><span>{project.stack}</span><i><ArrowUpRight size={17}/></i></div></div></a></Reveal>)}</div><div className="open-source-head"><div><p className="overline">OUTSIDE THE DAY JOB</p><h3>Small experiments.<br/><em>Useful tools.</em></h3></div><a className="text-link" href="https://github.com/yashdantale" target="_blank" rel="noreferrer">All projects on GitHub <ArrowUpRight size={15}/></a></div><div className="project-search"><GlassInput aria-label="Search personal projects" placeholder="Find a project..." value={projectQuery} onValueChange={setProjectQuery} start={<Search size={18}/>} clearable clearLabel="Clear project search" material="clear" tint={0.72} blur={10} className="w-full" inputClassName="placeholder:text-neutral-500"/></div><div className="build-grid">{builds.filter(([title,desc,stack])=>`${title} ${desc} ${stack}`.toLowerCase().includes(projectQuery.trim().toLowerCase())).map(([title,desc,stack,href,demo],i)=><Reveal key={title} id={`build-${builds.findIndex(([name])=>name===title)}`} className="build-card liquid-surface" glass={isMobile}><div className="build-top"><span>BUILD / 0{i+1}</span><a href={href} target="_blank" rel="noreferrer" aria-label={`View ${title} source`}><ArrowUpRight size={17}/></a></div><h4>{title}</h4><p>{desc}</p><span className="build-stack">{stack}</span><div className="build-links"><a href={href} target="_blank" rel="noreferrer"><GithubIcon size={14}/> SOURCE</a>{demo && <a href={demo} target="_blank" rel="noreferrer">LIVE DEMO <ArrowUpRight size={13}/></a>}</div></Reveal>)}</div>{builds.filter(([title,desc,stack])=>`${title} ${desc} ${stack}`.toLowerCase().includes(projectQuery.trim().toLowerCase())).length===0 && <p className="search-empty">No projects match “{projectQuery}”. Try another keyword.</p>}</section>
    <section className="toolkit section-pad"><div className="section-index"><span>05</span><span>TOOLKIT</span></div><div className="toolkit-layout"><Reveal><p className="overline">THE MATERIALS</p><h2>Tools are choices.<br/><em>Principles are constant.</em></h2><p className="toolkit-copy">Cloud, data processing, infrastructure-as-code and software development. The stack changes with the problem; reliability and clarity stay the same.</p></Reveal><Reveal className="toolkit-stack"><GlassTabs aria-label="Filter toolkit by category" value={toolGroup} onValueChange={setToolGroup} size="md" highlightClassName="bg-[#c9f36a] text-[#17201b]" options={[{value:"all",label:"All"},{value:"cloud",label:"Cloud"},{value:"data",label:"Data"},{value:"ai",label:"AI"},{value:"engineering",label:"Engineering"}]}/><div className="tool-cloud" data-glass-host={isMobile ? "" : undefined}>{isMobile && <GlassLayer material="clear" tint={0.34} blur={8} swell={false}/>}{techGroups[toolGroup].map((t,i)=><span key={t} style={{"--i":i} as React.CSSProperties}>{t}</span>)}</div></Reveal></div></section>
    <section className="contact section-pad" id="contact"><div className="section-index"><span>06</span><span>START A CONVERSATION</span></div><GlassCard material="tinted" className="contact-panel caustic liquid-surface liquid-contact"><div className="contact-top"><span>HAVE A GOOD PROBLEM?</span><span>OPEN TO THE RIGHT OPPORTUNITY <i/></span></div><h2>Let’s make<br/><em>something matter.</em></h2><div className="contact-bottom"><p>Interesting engineering work, thoughtful collaborations, or a conversation about building dependable data systems — my inbox is open.</p><GlassButton asChild material="tinted" size="md" className="button button-bright liquid-control" pull={false}><a href="mailto:yashdantale@gmail.com">Get in touch <ArrowRight size={16}/></a></GlassButton></div><div className="contact-glow"/></GlassCard><div className="social-tabs-wrap"><p className="social-tabs-label">FIND ME AROUND THE WEB</p><div className="social-glass-links">
        <a className="social-glass-link" href="mailto:yashdantale@gmail.com"><GlassLayer material="tinted" tint={0.18} blur={16} swell={false}/><span className="social-glass-content"><Mail size={17}/> Email <ArrowUpRight size={14}/></span></a>
        <a className="social-glass-link" href="https://www.linkedin.com/in/yashdantale" target="_blank" rel="noopener noreferrer"><GlassLayer material="tinted" tint={0.18} blur={16} swell={false}/><span className="social-glass-content"><LinkedinIcon size={17}/> LinkedIn <ArrowUpRight size={14}/></span></a>
        <a className="social-glass-link" href="https://github.com/yashdantale" target="_blank" rel="noopener noreferrer"><GlassLayer material="tinted" tint={0.18} blur={16} swell={false}/><span className="social-glass-content"><GithubIcon size={17}/> GitHub <ArrowUpRight size={14}/></span></a>
      </div></div></section>
    <nav className="mobile-dock" data-glass-host="" aria-label="Quick navigation"><GlassLayer material="tinted" tint={0.22} blur={16} swell={false}/><a href="#approach"><span>01</span>About</a><a href="#experience"><span>02</span>Career</a><a href="#work"><span>03</span>Work</a><a href="#contact"><span>04</span>Contact</a></nav>
    <footer className="footer"><a className="wordmark" href="#top"><span>YD</span><i/></a><span>ENGINEERING THE FLOW · © 2026 YASH DANTALE</span><a href="#top">BACK TO TOP ↑</a></footer>
  </main>;
}
