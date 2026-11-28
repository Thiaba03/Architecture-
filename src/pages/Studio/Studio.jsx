import React from "react";
import styles from "./Studio.module.css";
export default function Studio() {
  return <section className={`page-shell ${styles.studio}`}>
    <span className="eyebrow">ATELIER — NOTRE IDENTITÉ</span>
    <h1 className="page-title">Penser les lieux,<br /><em>imaginer la vie.</em></h1>
    <div className={styles.content}>
      <img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1500" alt="Intérieur contemporain aux matières naturelles" />
      <div><span className="eyebrow">NOTRE PHILOSOPHIE</span><p>Nous concevons des espaces sensibles et durables, où la lumière, les matières et les usages dialoguent avec justesse. Cette présentation est un contenu provisoire à personnaliser avec l'histoire réelle du cabinet.</p></div>
    </div>
  </section>;
}