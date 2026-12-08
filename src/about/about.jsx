function AboutPage() {
  return (
    <>
      <section aria-labelledby="about-title" className="intro-section" id="a-propos">
        <div className="section-shell intro-grid">
          <div>
            <p className="section-kicker">Qui sommes-nous ?</p>
            <h2 id="about-title">
              HOUEDONOU &amp; FILS — Votre partenaire conformité.
            </h2>
          </div>
          <div className="intro-copy">
            <p>
              HOUEDONOU &amp; FILS accompagne les organisations dans leurs
              démarches de conformité et l’amélioration de leurs pratiques de gestion
              documentaire.
            </p>
            <div className="about-facts">
              <div className="about-fact">
                <h3>Nos domaines d’intervention</h3>
                <p>
                  Ils couvrent la conformité auprès de l’APDP, l’accompagnement
                  des établissements de santé dans leurs démarches de conformité
                  ARS, la formation à l’archivage physique et électronique, la
                  gestion électronique des documents et la lutte contre le
                  blanchiment des capitaux.
                </p>
              </div>
              <div className="about-fact">
                <h3>Un accompagnement adapté</h3>
                <p>
                  À travers ces domaines, HOUEDONOU &amp; FILS vise à
                  apporter aux organisations un accompagnement adapté à
                  leurs besoins en matière de conformité, de gestion de
                  l’information et de maîtrise de leurs obligations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section aria-labelledby="method-title" className="method-section" id="approche">
        <div className="section-shell method-layout">
          <div>
            <p className="section-kicker">Notre approche</p>
            <h2 id="method-title">
              Pragmatique, réactive et <em>opérationnelle.</em>
            </h2>
            <p className="method-intro">
              Les équipes savent s’intégrer rapidement dans les environnements
              les plus complexes, dans une démarche collaborative.
            </p>
          </div>
          <ol className="method-steps">
            <li>
              <span>01</span>
              <div>
                <h3>Pragmatiques</h3>
                <p>Savoir-faire et connaissances pratiques de terrain.</p>
              </div>
            </li>
            <li>
              <span>02</span>
              <div>
                <h3>Réactives et opérationnelles</h3>
                <p>Capables de s’intégrer rapidement dans des environnements complexes.</p>
              </div>
            </li>
            <li>
              <span>03</span>
              <div>
                <h3>Collaboratives</h3>
                <p>Une démarche collaborative dans l’accompagnement.</p>
              </div>
            </li>
          </ol>
        </div>
      </section>
    </>
  );
}

export default AboutPage;
