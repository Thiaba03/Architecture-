import React from "react";
import { ArrowUpRight } from "lucide-react";
import styles from "./Services.module.css";

const services = [
  ["01", "Architecture résidentielle", "Conception de maisons et de lieux de vie pensés autour de leurs habitants."],
  ["02", "Architecture commerciale", "Création d'espaces professionnels cohérents avec votre activité et votre identité."],
  ["03", "Aménagement intérieur", "Travail des volumes, des matières, de la lumière et du mobilier."],
  ["04", "Rénovation", "Révéler le potentiel d'un lieu existant et lui donner une nouvelle vie."],
  ["05", "Visualisation 3D", "Donner forme aux intentions architecturales grâce à des rendus et maquettes 3D."]
];

export default function Services() {
  return <section className={`page-shell ${styles.services}`}>
    <span className="eyebrow">NOTRE SAVOIR-FAIRE</span>
    <h1 className="page-title">Des idées aux<br /><em>espaces vécus.</em></h1>
    <div className={styles.list}>{services.map(([number,title,description]) =>
      <article key={number} className={styles.item}>
        <span>{number}</span><div><h2>{title}</h2><p>{description}</p></div><ArrowUpRight />
      </article>
    )}</div>
  </section>;
}