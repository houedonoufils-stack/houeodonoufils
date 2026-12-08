function NotFoundPage() {
  return (
    <section className="intro-section">
      <div className="section-shell">
        <h1>Page introuvable</h1>
        <p>Cette page n’existe pas ou a été déplacée.</p>
        <a className="button button-dark" href="/">Retour à l’accueil</a>
      </div>
    </section>
  );
}

export default NotFoundPage;
