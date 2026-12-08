const expertiseAreas = [
  {
    id: "apdp",
    number: "01",
    category: "Conformité APDP",
    title: "Accompagnement à la conformité APDP",
    description:
      "Un appui pour identifier et préparer les démarches relatives aux traitements de données personnelles auprès de l’APDP.",
    points: [
      "Analyse de la situation et des formalités applicables",
      "Accompagnement des démarches de déclaration",
      "Préparation des demandes d’autorisation",
      "Conseils adaptés à votre activité",
    ],
  },
  {
    id: "ars",
    number: "02",
    category: "Conformité ARS",
    title: "Accompagnement et assistance dans la conformité ARS",
    description:
      "Un accompagnement adapté aux besoins des établissements de santé pour organiser leurs démarches et leurs dispositifs.",
    points: [
      "Évaluation des besoins de l’établissement",
      "Appui à l’organisation des démarches",
      "Accompagnement à la mise en place de procédures adaptées",
      "Assistance aux équipes selon les exigences applicables",
    ],
  },
  {
    id: "archivage",
    number: "03",
    category: "Formation",
    title: "Formation à l’archivage physique et électronique",
    description:
      "Des formations et un accompagnement pour organiser le traitement et la conservation des archives et de l’information documentaire.",
    points: [
      "Organisation des archives et des centres documentaires",
      "Archivage physique et électronique",
      "Dématérialisation des courriers, factures et actes",
      "Formation des équipes",
    ],
  },
  {
    id: "ged",
    number: "04",
    category: "Gestion documentaire",
    title: "Gestion électronique des documents",
    description:
      "Conseil et accompagnement pour structurer les documents, les bibliothèques et les systèmes d’information documentaire.",
    points: [
      "Audit documentaire et étude des besoins",
      "Intégration d’une solution de GED libre ou propriétaire",
      "Bibliothèques virtuelles et bases documentaires",
      "Informatisation des centres d’archives",
    ],
  },
  {
    id: "lcb-ft",
    number: "05",
    category: "Conformité",
    title: "Lutte contre le blanchiment des capitaux",
    description:
      "Formations sur la prévention du blanchiment de capitaux et du financement du terrorisme, adaptées aux secteurs concernés.",
    points: [
      "Banques, microfinances et assurances",
      "Secteur immobilier",
      "Professions juridiques",
      "Vigilance, contrôles et obligations sectorielles",
    ],
  },
];

function ExpertisesPage({ page = "expertises" }) {
  const visibleExpertiseAreas = page === "archives"
    ? expertiseAreas.filter((area) => area.id === "archivage" || area.id === "ged")
    : expertiseAreas;

  return (
    <section aria-labelledby="expertise-title" className="expertise-section" id="expertises">
              <div className="section-shell">
                <div className="section-heading">
                  <div>
                    <p className="section-kicker">
                      {page === "archives" ? "Archives & gestion documentaire" : "Nos activités"}
                    </p>
                    <h2 id="expertise-title">
                      {page === "archives"
                        ? <>Organiser et valoriser votre <em>information.</em></>
                        : <>Nos domaines d’intervention, au service de votre <em>organisation.</em></>}
                    </h2>
                  </div>
                  <p>
                    {page === "archives"
                      ? "Découvrez nos services en archivage physique et électronique ainsi qu’en gestion électronique des documents."
                      : "Nos domaines d’intervention, présentés dans leur périmètre, avec des modalités adaptées à vos besoins."}
                  </p>
                </div>

                <div className="expertise-grid">
                  {visibleExpertiseAreas.map((area) => (
                    <article className="expertise-card" id={area.id} key={area.number}>
                      <div className="expertise-card-top">
                        <span className="expertise-number">{area.number}</span>
                        <span className="expertise-category">{area.category}</span>
                      </div>
                      <h3>{area.title}</h3>
                      <p className="expertise-description">{area.description}</p>
                      <ul>
                        {area.points.map((point) => <li key={point}>{point}</li>)}
                      </ul>
                    </article>
                  ))}
                </div>
              </div>
            </section>
  );
}

export default ExpertisesPage;
