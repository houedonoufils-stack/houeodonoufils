function SiteFooter() {
  return (
    <footer className="site-footer">
      <a aria-label="HOUEDONOU & FILS — accueil" className="footer-brand" href="/">
        <span aria-hidden="true" className="footer-logo-crop">
          <img src="/houedonou-fils-logo.jpg" alt="" />
        </span>
        <span>HOUEDONOU <span>&amp; FILS</span></span>
      </a>
      <div className="footer-links">
        <a href="/a-propos">À propos</a>
        <a href="/expertises">Expertises</a>
        <a href="/conformite-apdp">Conformité APDP</a>
        <a href="/conformite-ars">Conformité ARS</a>
        <a href="/formations">Formations</a>
        {/**<a href="/sante">Santé</a>**/}
        <a href="/contact">Contact</a>
        <a href="/faq">FAQ</a>
      </div>
      <nav aria-label="Réseaux sociaux" className="footer-social-links">
        <a
          href="https://www.facebook.com/profile.php?id=61594779686704"
          rel="noopener noreferrer"
          target="_blank"
        >
          Suivre HOUEDONOU &amp; FILS sur Facebook
        </a>
        <a
          href="https://www.linkedin.com/search/results/companies/?keywords=Houedonou%20%26%20Fils"
          rel="noopener noreferrer"
          target="_blank"
        >
          Rechercher HOUEDONOU &amp; FILS sur LinkedIn
        </a>
      </nav>
      <nav aria-label="Informations légales" className="footer-legal-links">
        <a href="/mentions-legales">Mentions légales</a>
        <a href="/politique-confidentialite">Politique de confidentialité</a>
        <a href="/cgu">Conditions générales d’utilisation (CGU)</a>
        <a href="/cgv">Conditions générales de vente (CGV)</a>
        <a href="/gestion-cookies">Gestion des cookies</a>
      </nav>
      <p className="footer-copyright">
        © {new Date().getFullYear()} HOUEDONOU &amp; FILS. Tous droits réservés.
      </p>
    </footer>
  );
}

export default SiteFooter;
