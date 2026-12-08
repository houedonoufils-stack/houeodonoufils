import { useState } from "react";
import Icon from "./icon.jsx";

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <a
        aria-label="HOUEDONOU & FILS — accueil"
        className="brand"
        href="/"
        onClick={closeMenu}
      >
        <span aria-hidden="true" className="brand-logo-crop">
          <img src="/houedonou-fils-logo.jpg" alt="" />
        </span>
        <span className="brand-copy">
          <span className="brand-name">HOUEDONOU <span>&amp; FILS</span></span>
        </span>
      </a>

      <button
        aria-controls="primary-navigation"
        aria-expanded={menuOpen}
        aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        type="button"
      >
        <Icon name={menuOpen ? "close" : "menu"} />
      </button>

      <nav
        aria-label="Navigation principale"
        className={`primary-navigation${menuOpen ? " is-open" : ""}`}
        id="primary-navigation"
      >
        <a href="/" onClick={closeMenu}>Accueil</a>
        <a href="/a-propos" onClick={closeMenu}>À propos</a>
        <a href="/expertises" onClick={closeMenu}>Expertises</a>
        <a href="/conformite-apdp" onClick={closeMenu}>Conformité APDP</a>
        <a href="/conformite-ars" onClick={closeMenu}>Conformité ARS</a>
        <a href="/formations" onClick={closeMenu}>Formations</a>
        {/**<a href="/sante" onClick={closeMenu}>Santé</a>**/}
        <a href="/faq" onClick={closeMenu}>FAQ</a>
        <a href="/contact" onClick={closeMenu}>Contact</a>
      </nav>
    </header>
  );
}

export default SiteHeader;
