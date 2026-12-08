function HealthPage() {
  return (
    <section aria-labelledby="health-title" className="health-page" id="sante">
      <div className="health-page-hero">
        <div className="section-shell">
          <p className="section-kicker">Établissements de santé</p>
          <h2 id="health-title">
            Santé : promouvoir des établissements de soins mieux organisés et sécurisés
          </h2>
          <p>
            Les établissements de santé doivent disposer d'un environnement adapté,
            de dispositifs médicaux appropriés et d'une organisation permettant
            d'assurer la qualité des prestations et la sécurité des patients.
          </p>
          <p>
            HOUEDONOU &amp; FILS s'inscrit dans cette dynamique à travers son
            intérêt pour l'accompagnement des établissements de santé dans leurs
            démarches de conformité, d'organisation et d'évaluation.
          </p>
        </div>
      </div>

      <div className="section-shell health-page-content">
        <section aria-labelledby="health-devices-title" className="health-content-section">
          <div className="health-section-heading">
            <p className="section-kicker">01 — Équipements et environnement</p>
            <h3 id="health-devices-title">Les dispositifs adaptés dans les établissements de santé</h3>
            <p>
              Un établissement de santé doit disposer de dispositifs et
              d'équipements adaptés à ses activités et aux besoins des patients.
            </p>
          </div>
          <ul className="health-feature-list">
            <li><strong>Dispositifs de surveillance :</strong> équipements permettant le suivi des paramètres vitaux des patients.</li>
            <li><strong>Équipements de soins :</strong> matériels nécessaires aux actes de soins et aux interventions.</li>
            <li><strong>Dispositifs d'urgence :</strong> équipements destinés à la prise en charge des situations urgentes.</li>
            <li><strong>Hygiène et stérilisation :</strong> matériels et installations contribuant à la prévention des infections.</li>
            <li><strong>Équipements de protection :</strong> dispositifs permettant de protéger les patients et les professionnels de santé.</li>
          </ul>

          <div aria-label="Exemples en établissement de santé" className="health-image-grid">
            <figure>
              <img alt="Professionnel de santé utilisant un équipement d'imagerie médicale" loading="lazy" src="/images/sante/dispositifs.png" />
              <figcaption>Dispositifs et équipements médicaux</figcaption>
            </figure>
            <figure>
              <img alt="Soignante surveillant les paramètres d'une patiente" loading="lazy" src="/images/sante/surveillance.png" />
              <figcaption>Surveillance des patients</figcaption>
            </figure>
            <figure>
              <img alt="Équipe examinant l'organisation d'un établissement de santé" loading="lazy" src="/images/sante/evaluation.png" />
              <figcaption>Évaluation et organisation</figcaption>
            </figure>
            <figure>
              <img alt="Professionnels de santé en tenue de protection auprès d'une patiente" loading="lazy" src="/images/sante/hygiene.png" />
              <figcaption>Hygiène et prévention des infections</figcaption>
            </figure>
            <figure>
              <img alt="Professionnelles consultant des documents dans un espace de pharmacie" loading="lazy" src="/images/sante/organisation.png" />
              <figcaption>Organisation des services</figcaption>
            </figure>
          </div>
        </section>

        <div className="health-info-grid">
          <section aria-labelledby="health-quality-title" className="health-content-section">
            <p className="section-kicker">02 — Qualité</p>
            <h3 id="health-quality-title">Qualité et sécurité des soins</h3>
            <p>La qualité des soins repose également sur :</p>
            <ul>
              <li>Le respect des procédures de soins.</li>
              <li>La prévention des risques associés aux soins.</li>
              <li>La disponibilité des équipements nécessaires.</li>
              <li>La bonne organisation des services.</li>
              <li>Le suivi et l'évaluation des pratiques professionnelles.</li>
            </ul>
          </section>

          <section aria-labelledby="health-evaluation-title" className="health-content-section">
            <p className="section-kicker">03 — Évaluation</p>
            <h3 id="health-evaluation-title">Évaluation des établissements de santé</h3>
            <p>
              L'évaluation des établissements de santé permet d'examiner
              différents aspects de leur fonctionnement, notamment :
            </p>
            <ul>
              <li>Les conditions d'accueil et de prise en charge des patients.</li>
              <li>La disponibilité et l'adaptation des équipements.</li>
              <li>L'organisation des services.</li>
              <li>Les mesures de prévention des risques.</li>
              <li>Les pratiques relatives à la sécurité des patients.</li>
            </ul>
          </section>
        </div>

        <section aria-labelledby="health-commitment-title" className="health-commitment">
          <p className="section-kicker">04 — Notre engagement</p>
          <h3 id="health-commitment-title">Conformité, évaluation et sécurité des patients</h3>
          <p>
            HOUEDONOU &amp; FILS souhaite contribuer à une meilleure organisation
            des établissements de santé en mettant l'accent sur la conformité,
            l'évaluation et la sécurité des patients.
          </p>
          <p>
            Notre approche s'inscrit dans une logique d'accompagnement et
            d'amélioration continue, en tenant compte des exigences applicables
            au secteur sanitaire.
          </p>
        </section>
      </div>
    </section>
  );
}

export default HealthPage;
