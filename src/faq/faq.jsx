const faqs = [
  {
    question: "À qui s’adressent vos services ?",
    answer:
      "Les entreprises, associations, institutions publiques, professions réglementées, structures de santé et autres organismes peuvent nous solliciter. L’accompagnement est défini selon votre activité, vos traitements et vos besoins.",
  },
  {
    question: "Pouvez-vous accompagner un projet de vidéosurveillance ?",
    answer:
      "Nous pouvons vous aider à examiner les traitements envisagés et à identifier les démarches à vérifier auprès de l’APDP. Les formalités dépendent de la situation et doivent être confirmées avec l’autorité compétente.",
  },
];

function FaqPage() {
  return (
    <section aria-labelledby="faq-title" className="faq-section" id="faq">
      <div className="section-shell faq-layout">
        <div>
          <p className="section-kicker">Questions fréquentes</p>
          <h2 id="faq-title">
            Les informations <em>essentielles.</em>
          </h2>
        </div>
        <div className="faq-list">
          {faqs.map((item) => (
            <details key={item.question}>
              <summary>{item.question}<span>+</span></summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FaqPage;
