import React from "react";
import { Link } from "react-router-dom";
export default function NotFound() {
  return <section className="page-shell"><span className="eyebrow">ERREUR 404</span><h1 className="page-title">Cette page<br /><em>n'existe pas.</em></h1><Link to="/">Retour à l'accueil ↗</Link></section>;
}