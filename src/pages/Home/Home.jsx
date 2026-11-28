import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import projects from "../../data/projects";
import styles from "./Home.module.css";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const pageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
      intro.from(".heroLabel", { opacity: 0, y: 20, duration: .8 })
        .from(".heroTitle", { opacity: 0, y: 85, duration: 1.1 }, "-=.4")
        .from(".heroImage", { scale: 1.12, duration: 1.5 }, "-=1")
        .from(".heroBottom", { opacity: 0, y: 20, duration: .8 }, "-=.8");

      gsap.from(".introContent", {
        scrollTrigger: { trigger: ".introSection", start: "top 75%" },
        y: 60, opacity: 0, duration: 1, ease: "power3.out"
      });
      gsap.utils.toArray(".projectReveal").forEach(item => {
        gsap.from(item, {
          scrollTrigger: { trigger: item, start: "top 85%" },
          y: 55, opacity: 0, duration: .9, ease: "power3.out"
        });
      });
      gsap.to(".heroImage", {
        yPercent: 10, ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
      });
    }, pageRef);
    return () => ctx.revert();
  }, []);

  const featured = projects.filter(project => project.featured);

  return (
    <div ref={pageRef} className={styles.home}>
      <section className={`hero ${styles.hero}`}>
        <div className={styles.heroImageWrapper}>
          <img className={`heroImage ${styles.heroImage}`}
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=2200"
            alt="Architecture contemporaine baignée de lumière" />
        </div>
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <span className={`heroLabel ${styles.heroLabel}`}>STUDIO D'ARCHITECTURE — FRANCE</span>
          <h1 className={`heroTitle ${styles.heroTitle}`}>L'espace<br />devient <em>émotion.</em></h1>
          <div className={`heroBottom ${styles.heroBottom}`}>
            <p>Nous imaginons des espaces singuliers,<br />façonnés par la lumière et la matière.</p>
            <a href="#intro" className={styles.scrollButton}>DÉCOUVRIR <ArrowDown size={16} /></a>
          </div>
        </div>
        <span className={styles.heroNumber}>01 / 05</span>
      </section>

      <section id="intro" className={`introSection ${styles.intro}`}>
        <div className={styles.introTop}><span>01 — NOTRE VISION</span><span>ARCHITECTURE / DESIGN / ESPACES</span></div>
        <div className="introContent">
          <p className={styles.introText}>L'architecture ne consiste pas seulement à construire des espaces. Elle consiste à créer des lieux qui racontent une histoire et donnent du sens à notre quotidien.</p>
          <Link to="/studio" className={styles.textLink}>DÉCOUVRIR NOTRE UNIVERS <ArrowUpRight size={17} /></Link>
        </div>
      </section>

      <section className={styles.projects}>
        <div className={styles.sectionHeading}>
          <div><span className={styles.sectionLabel}>02 — NOS RÉALISATIONS</span><h2>Des lieux.<br />Des <em>histoires.</em></h2></div>
          <Link to="/projets" className={styles.allProjects}>TOUS LES PROJETS <ArrowUpRight size={17} /></Link>
        </div>
        <div className={styles.projectGrid}>
          {featured.map((project, index) => (
            <Link to={`/projet/${project.slug}`} className={`projectReveal ${styles.projectCard}`} key={project.id}>
              <div className={styles.projectImageWrapper}>
                <img src={project.cover} alt={project.title} loading="lazy" />
                <span className={styles.projectIndex}>0{index + 1}</span>
                <span className={styles.projectArrow}><ArrowUpRight size={22} /></span>
              </div>
              <div className={styles.projectInfo}>
                <div><h3>{project.title}</h3><span>{project.location}</span></div>
                <span className={styles.projectCategory}>{project.category}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className={styles.cta}>
        <span>03 — DONNONS VIE À VOS IDÉES</span>
        <h2>Et si votre<br />prochain espace<br /><em>commençait ici ?</em></h2>
        <Link to="/contact">PARLONS DE VOTRE PROJET <ArrowUpRight size={18} /></Link>
      </section>
    </div>
  );
}