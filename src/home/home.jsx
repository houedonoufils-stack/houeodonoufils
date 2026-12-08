import Icon from "../components/icon.jsx";
import HeroArtwork from "../heroartwork/heroartwork.jsx";

function HomePage() {
  return (
    <section aria-labelledby="hero-title" className="hero" id="accueil">
      <div className="hero-copy">
        <p className="eyebrow">
          <span className="eyebrow-rule" />
          Numérique · Données · Archives
        </p>
        <h1 id="hero-title">
          Le numérique,
          <br />
          en <em>confiance.</em>
        </h1>
        <p className="hero-description">
          Conseil, accompagnement et formation pour aider les organisations
          à protéger leurs données, maîtriser leurs risques et faire évoluer
          leurs pratiques.
        </p>
        <div className="hero-actions">
          <a className="button button-dark" href="/expertises">
            Découvrir nos expertises
            <Icon name="arrow" />
          </a>
        </div>
        <div className="hero-assurance">
          <span aria-hidden="true" className="assurance-line" />
          <span>Accompagnement sur mesure</span>
        </div>
      </div>
      <HeroArtwork />
      <span aria-hidden="true" className="hero-index">CONSEIL — FORMATION</span>
    </section>
  );
}

export default HomePage;
