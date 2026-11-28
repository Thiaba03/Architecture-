import React from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import projects from "../../data/projects";
import ModelViewer from "../../components/ModelViewer/ModelViewer";
import styles from "./ProjectDetails.module.css";

export default function ProjectDetails() {
  const { slug } = useParams();
  const project = projects.find(p => p.slug === slug);
  if (!project) return <section className="page-shell"><h1 className="page-title">Projet introuvable</h1><Link to="/projets">Retour aux projets</Link></section>;

  return (
    <article className={styles.detail}>
      <div className={styles.back}><Link to="/projets"><ArrowLeft size={16} /> Tous les projets</Link></div>
      <div className={styles.heading}>
        <span className="eyebrow">{project.category} — {project.location}</span>
        <h1>{project.title}<em>.</em></h1>
        <p>{project.description}</p>
      </div>
      <img className={styles.cover} src={project.cover} alt={project.title} />
      <div className={styles.meta}>
        <div><span>ANNÉE</span><strong>{project.year}</strong></div>
        <div><span>LOCALISATION</span><strong>{project.location}</strong></div>
        <div><span>SURFACE</span><strong>{project.surface}</strong></div>
        <div><span>TYPOLOGIE</span><strong>{project.category}</strong></div>
      </div>
      <div className={styles.gallery}>
        {project.images.map((image, i) => <img key={image} src={image} alt={`${project.title} — vue ${i + 1}`} loading="lazy" />)}
      </div>
      <section className={styles.modelSection}>
        <span className="eyebrow">EXPLORATION 3D</span>
        <h2>Le projet en volume.</h2>
        {project.model ? <ModelViewer modelUrl={project.model} /> :
          <p>Le modèle 3D de ce projet n'est pas encore disponible. Ajoutez un fichier GLB dans public/models puis renseignez son chemin dans projects.js.</p>}
      </section>
      <Link className={styles.next} to="/projets">Découvrir les autres projets <ArrowUpRight /></Link>
    </article>
  );
}