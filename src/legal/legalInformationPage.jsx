import { legalPages } from "./legalPages.js";

function LegalInformationPage({ page }) {
  const content = legalPages[page];

  return (
    <section
      aria-labelledby="legal-page-title"
      className={`legal-page${page === "cookies" ? " legal-page--cookies" : ""}`}
    >
      <div className="section-shell legal-page-shell">
        <p className="section-kicker">HOUEDONOU &amp; FILS</p>
        <h1 id="legal-page-title">{content.title}</h1>
        <p className="legal-page-intro">{content.intro}</p>
        {page === "cookies" && (
          <aside
            aria-labelledby="cookie-status-title"
            className="cookie-status"
          >
            <div className="cookie-status-summary">
              <p className="cookie-status-label">Situation actuelle</p>
              <h2 id="cookie-status-title">
                Aucun outil de mesure d’audience ou de publicité n’est configuré.
              </h2>
              <p>
                Le site ne propose pas de panneau de consentement pour des cookies
                optionnels.
              </p>
            </div>
            <dl className="cookie-status-list">
              <div>
                <dt>Mesure d’audience</dt>
                <dd>Non configurée</dd>
              </div>
              <div>
                <dt>Publicité</dt>
                <dd>Non configurée</dd>
              </div>
              <div>
                <dt>Gestionnaire de consentement</dt>
                <dd>Non proposé</dd>
              </div>
            </dl>
          </aside>
        )}
        <div
          className={`legal-sections${page === "cookies" ? " legal-sections--cookies" : ""}`}
        >
          {content.sections.map((section, index) => (
            <section
              aria-labelledby={`legal-section-${page}-${index}`}
              className="legal-section"
              key={section.title}
            >
              <h2 id={`legal-section-${page}-${index}`}>{section.title}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}
        </div>
        {page === "privacy" && (
          <a className="legal-inline-link" href="/gestion-cookies">
            Consulter la page de gestion des cookies
          </a>
        )}
        {page === "cookies" && (
          <a className="legal-inline-link" href="/politique-confidentialite">
            Consulter la politique de confidentialité
          </a>
        )}
      </div>
    </section>
  );
}

export default LegalInformationPage;
