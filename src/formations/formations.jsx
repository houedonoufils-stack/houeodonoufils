const courses = [
  {
    id: "formation-droit-numerique",
    menuTitle: "Droit numérique",
    title: "Droit du Numérique",
    description:
      "Approche complète du cadre juridique applicable aux activités numériques, incluant la protection des données personnelles, le droit de l’intelligence artificielle, le commerce électronique et la cybersécurité.",
    program:
      "Loi n° 2017-20 du 20 avril 2018 portant Code du numérique en République du Bénin, cybersécurité, commerce électronique, environnement juridique du numérique au travail et blanchiment.",
    audience: "Juristes, DSI, RSSI, RH, conformité…",
    duration: "25h",
    price: "150.000 FCFA",
  },
  {
    id: "formation-droit-cybersecurite",
    menuTitle: "Droit cyber",
    title: "Droit de la Cybersécurité",
    description:
      "Approche juridique de la cybersécurité : obligations, référentiels et gestion des risques cyber.",
    program:
      "Intrusions, conformité, documentation sécurité, bug bounty, audit cyber et pseudonymisation.",
    audience: "Juristes, RSSI, auditeurs…",
    duration: "35h",
    price: "200.000 FCFA",
  },
  {
    id: "formation-cybersecurite-donnees",
    menuTitle: "Cyber & données",
    title: "Cybersécurité et Protection des Données Personnelles",
    description:
      "Formation transverse à la sécurité et protection des données personnelles.",
    program:
      "Loi n°2017-20 du 20 avril 2018 portant Code du numérique en République du Bénin, gouvernance cyber, obligations métiers, analyse de risques, plan d’actions.",
    audience: "Juristes, DSI, RH, conformité…",
    duration: "25h",
    price: "150.000 FCFA",
  },
  {
    id: "formation-lcb-ft-finance",
    menuTitle: "LCB-FT — Finance",
    title: "Lutte contre le Blanchiment - Banques, Microfinances, Assurances",
    description: "À programmer",
    program: "À programmer",
    audience: "À programmer",
    duration: "À programmer",
    price: "À programmer",
  },
  {
    id: "formation-lcb-ft-immobilier",
    menuTitle: "LCB-FT — Immobilier",
    title: "Lutte contre le Blanchiment - Secteur Immobilier",
    description: "À programmer",
    program: "À programmer",
    audience: "À programmer",
    duration: "À programmer",
    price: "À programmer",
  },
  {
    id: "formation-lcb-ft-juridique",
    menuTitle: "LCB-FT — Juridique",
    title: "Lutte contre le Blanchiment - Professions Juridiques (Avocats, Notaires)",
    description: "À programmer",
    program: "À programmer",
    audience: "À programmer",
    duration: "À programmer",
    price: "À programmer",
  },
];

function TrainingPage() {
  return (
    <section
      aria-labelledby="training-title"
      className="training-section"
      id="formations"
    >
      <div className="section-shell">
        <div className="section-heading">
          <div>
            <p className="section-kicker">Notre offre de formation</p>
            <h2 id="training-title">Notre offre de formation</h2>
          </div>
          <p>
            Dans le cadre de nos activités, nous proposons deux modalités de formation.
          </p>
        </div>
        <div className="course-grid">
          {courses.map((course) => (
            <article className="course-card" id={course.id} key={course.id}>
              <h3>{course.title}</h3>
              <p className="course-description">{course.description}</p>
              <div className="course-facts">
                <p>
                  <span>Durée</span>
                  <strong>{course.duration}</strong>
                </p>
                <p>
                  <span>Tarif</span>
                  <strong>{course.price}</strong>
                </p>
              </div>
              <div className="course-details">
                <div>
                  <h4>Programme / Contenu</h4>
                  <p>{course.program}</p>
                </div>
                <div>
                  <h4>Public visé</h4>
                  <p>{course.audience}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="training-formats">
          <strong>Formations INTRA :</strong> organisées sur mesure en entreprise.
        </p>
        <p className="training-formats">
          <strong>Formations INTER :</strong> organisées en sessions collectives ouvertes à tous.
        </p>
      </div>
    </section>
  );
}

export default TrainingPage;
