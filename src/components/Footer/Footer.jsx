import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Instagram } from "lucide-react";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <span className={styles.eyebrow}>UNE IDÉE EN TÊTE ?</span>
        <h2>Imaginons<br />votre prochain <span>espace.</span></h2>
        <Link to="/contact" className={styles.contactLink}>Démarrer un projet <ArrowUpRight size={20} /></Link>
      </div>
      <div className={styles.bottom}>
        <Link to="/" className={styles.brand}>ATELIER.<span>ARCHITECTURE & DESIGN</span></Link>
        <div className={styles.footerLinks}>
          <Link to="/projets">Projets</Link><Link to="/studio">Studio</Link>
          <Link to="/services">Services</Link><Link to="/contact">Contact</Link>
        </div>
        <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram" className={styles.social}>
          <Instagram size={18} />
        </a>
        <span className={styles.copyright}>© {new Date().getFullYear()} ATELIER — Tous droits réservés.</span>
      </div>
    </footer>
  );
}