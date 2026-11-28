import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import projects from "../../data/projects";
import styles from "./Projects.module.css";

export default function Projects() {
  const [filter, setFilter] = useState("Tous");
  const categories = ["Tous", ...new Set(projects.map(p => p.category))];
  const visible = useMemo(() => filter === "Tous" ? projects : projects.filter(p => p.category === filter), [filter]);
  return (
    <section className={`page-shell ${styles.page}`}>
      <span className="eyebrow">PORTFOLIO — SÉLECTION DE PROJETS</span>
      <h1 className="page-title">Nos <em>réalisations.</em></h1>
      <div className={styles.filters} aria-label="Filtrer les projets">
        {categories.map(category => <button key={category} onClick={() => setFilter(category)}
          className={filter === category ? styles.selected : ""}>{category}</button>)}
      </div>
      <div className={styles.grid}>
        {visible.map((project, i) => (
          <Link to={`/projet/${project.slug}`} key={project.id} className={styles.card}>
            <div className={styles.image}><img src={project.cover} alt={project.title} loading="lazy" />
              <span className={styles.number}>0{i + 1}</span><span className={styles.arrow}><ArrowUpRight /></span>
            </div>
            <div className={styles.info}><div><h2>{project.title}</h2><p>{project.location}</p></div><span>{project.category}</span></div>
          </Link>
        ))}
      </div>
    </section>
  );
}