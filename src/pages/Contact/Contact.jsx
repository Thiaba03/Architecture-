import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import styles from "./Contact.module.css";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", type: "", budget: "", message: "" });
  const update = (event) => setForm({ ...form, [event.target.name]: event.target.value });
  const submit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return <section className={`page-shell ${styles.contact}`}>
    <span className="eyebrow">CONTACT — PARLONS DE VOTRE PROJET</span>
    <h1 className="page-title">Une idée à<br /><em>concrétiser ?</em></h1>
    <div className={styles.layout}>
      <div><p>Décrivez-nous votre projet. Ce formulaire est une démonstration front-end : connectez-le à un backend ou à un service d'e-mail pour recevoir réellement les demandes.</p><a href="mailto:bonjour@atelier.example">bonjour@atelier.example <ArrowUpRight size={16} /></a></div>
      {submitted ? <div className={styles.success}>Merci {form.name} ! Votre formulaire de démonstration a bien été validé. Aucun e-mail n'a été envoyé.</div> :
      <form className={styles.form} onSubmit={submit}>
        <label>Nom et prénom<input name="name" value={form.name} onChange={update} required /></label>
        <label>Adresse e-mail<input type="email" name="email" value={form.email} onChange={update} required /></label>
        <label>Téléphone (facultatif)<input name="phone" value={form.phone} onChange={update} /></label>
        <label>Type de projet<select name="type" value={form.type} onChange={update} required><option value="">Sélectionner</option><option>Maison individuelle</option><option>Rénovation</option><option>Aménagement intérieur</option><option>Projet commercial</option><option>Autre</option></select></label>
        <label>Budget indicatif (facultatif)<input name="budget" value={form.budget} onChange={update} placeholder="Ex. : 100 000 €" /></label>
        <label>Parlez-nous de votre projet<textarea name="message" rows="5" value={form.message} onChange={update} required /></label>
        <button type="submit">Envoyer ma demande <ArrowUpRight size={17} /></button>
      </form>}
    </div>
  </section>;
}