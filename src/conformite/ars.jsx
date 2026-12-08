function ArsPage() {
  return (
    <section aria-labelledby="ars-title" className="expertise-section">
      <div className="section-shell">
        <div className="section-heading">
          <div>
            <p className="section-kicker">Conformité ARS</p>
            <h2 id="ars-title">Accompagnement et assistance des établissements de santé.</h2>
          </div>
          <p>
            Un appui adapté à l’activité de chaque établissement et aux
            exigences applicables à sa situation.
          </p>
        </div>
        <div className="course-grid">
          <article className="course-card">
            <h3>Accompagnement</h3>
            <p className="course-description">
              Nous aidons l’établissement à faire le point sur ses besoins
              et à organiser ses démarches de conformité auprès de l’ARS.
            </p>
            <div className="course-details">
              <div>
                <h4>Selon vos besoins</h4>
                <p>
                  État des lieux, identification des actions à conduire et
                  accompagnement dans la mise en place de procédures adaptées.
                </p>
              </div>
            </div>
          </article>
          <article className="course-card">
            <h3>Assistance</h3>
            <p className="course-description">
              Un soutien pratique aux équipes pour structurer et suivre
              les dispositifs retenus par l’établissement.
            </p>
            <div className="course-details">
              <div>
                <h4>Appui aux équipes</h4>
                <p>
                  Aide à l’organisation, à la préparation des documents et
                  au suivi des actions, en lien avec les exigences applicables.
                </p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export default ArsPage;
