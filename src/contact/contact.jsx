import { useState } from "react";
import Icon from "../components/icon.jsx";
import { contactEmail } from "../constants.js";

function ContactPage() {
  const [contactSubmission, setContactSubmission] = useState({
    status: "idle",
    message: "",
  });

  async function handleContactSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = {
      lastName: String(formData.get("lastName") ?? "").trim(),
      firstName: String(formData.get("firstName") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      phone: String(formData.get("phone") ?? "").trim(),
      organization: String(formData.get("organization") ?? "").trim(),
      topic: String(formData.get("topic") ?? "").trim(),
      message: String(formData.get("message") ?? "").trim(),
    };

    // Numéro WhatsApp de HOUEDONOU & FILS
    // Format international sans +, ni espace
    const whatsappNumber = "22961614747";

    // Construction du message WhatsApp
    const whatsappMessage = `
  ━━━━━━━━━━━━━━━━━━━━
  🏢 HOUEDONOU & FILS
  📩 NOUVELLE DEMANDE DE CONTACT
  ━━━━━━━━━━━━━━━━━━━━

  👤 INFORMATIONS DU CONTACT

  • Nom : ${payload.lastName}
  • Prénom : ${payload.firstName}
  • Organisation : ${payload.organization || "Non renseignée"}

  📞 COORDONNÉES

  • Téléphone : ${payload.phone}
  • Adresse e-mail : ${payload.email}

  📌 OBJET DE LA DEMANDE

  ${payload.topic}

  📝 MESSAGE DU CLIENT

  ${payload.message}

  ━━━━━━━━━━━━━━━━━━━━
  📍 Origine : Formulaire du site web
  🌐 Site : https://www.houedonou.com
  ━━━━━━━━━━━━━━━━━━━━

  Message transmis depuis le formulaire de contact HOUEDONOU & FILS.
    `.trim();

    setContactSubmission({
      status: "sending",
      message: "Préparation de votre demande...",
    });

    try {
      const whatsappUrl =
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

      window.open(whatsappUrl, "_blank", "noopener,noreferrer");

      setContactSubmission({
        status: "success",
        message:
          "Votre demande est prête. WhatsApp vient de s'ouvrir. Cliquez sur Envoyer pour transmettre votre message.",
      });

      form.reset();

    } catch (error) {
      console.error("WhatsApp contact error:", error);

      setContactSubmission({
        status: "error",
        message:
          "Impossible d'ouvrir WhatsApp. Veuillez réessayer.",
      });
    }
  }

  return (
    <section aria-labelledby="contact-title" className="contact-section" id="contact">
      <div className="section-shell contact-layout">
        <div className="contact-copy">
          <p className="section-kicker">Contact</p>
          <h2 id="contact-title">Écrire à HOUEDONOU &amp; FILS.</h2>
          <p>
            Renseignez les champs ci-dessous pour envoyer directement votre
            demande sur WhatsApp à HOUEDONOU &amp; FILS.
          </p>
          <address aria-label="Coordonnées de HOUEDONOU & FILS" className="contact-details">
            <div>
              <span>E-mail</span>
              <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
            </div>
            <div>
              <span>Téléphone</span>
              <a href="tel:0161614747">0161614747</a>
            </div>
          </address>
        </div>
        <form
          aria-busy={contactSubmission.status === "sending"}
          className="contact-form"
          onSubmit={handleContactSubmit}
        >
          <div className="contact-form-grid">
            <label>
              Nom *
              <input autoComplete="family-name" name="lastName" required />
            </label>
            <label>
              Prénom *
              <input autoComplete="given-name" name="firstName" required />
            </label>
            <label>
              Adresse e-mail *
              <input autoComplete="email" name="email" required type="email" />
            </label>
            <label>
              Téléphone (facultatif)
              <input autoComplete="tel" name="phone" type="tel" />
            </label>
          </div>
          <label>
            Organisation (facultatif)
            <input autoComplete="organization" name="organization" />
          </label>
          <label>
            Domaine concerné *
            <select defaultValue="" name="topic" required>
              <option disabled value="">Choisir un domaine</option>
              <option>Conformité APDP</option>
              <option>Conformité ARS</option>
              <option>Dispositifs adaptés aux établissements de santé</option>
              <option>Notre offre de formation</option>
              <option>Formation à l’archivage physique et électronique</option>
              <option>Gestion électronique des documents</option>
              <option>Lutte contre le blanchiment des capitaux</option>
              <option>Autre demande</option>
            </select>
          </label>
          <label>
            Votre message *
            <textarea minLength={10} name="message" required rows={5} />
          </label>
          <p className="contact-form-note">
            Votre demande sera envoyée par WhatsApp. Évitez d’inclure des
            données sensibles ou des pièces confidentielles. En cas de
            difficulté, écrivez à{" "}
            <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
          </p>
          {contactSubmission.status !== "idle" && (
            <p
              aria-live={
                contactSubmission.status === "error" ? "assertive" : "polite"
              }
              className={`contact-form-feedback contact-form-feedback--${contactSubmission.status}`}
              role={
                contactSubmission.status === "error" ? "alert" : "status"
              }
            >
              {contactSubmission.message}
            </p>
          )}
          <button
            className="button button-dark"
            disabled={contactSubmission.status === "sending"}
            type="submit"
          >
            {contactSubmission.status === "sending"
              ? "Envoi en cours…"
              : "Envoyer mon message"}{" "}
            <Icon name="arrow" />
          </button>
        </form>
      </div>
    </section>
  );
}

export default ContactPage;
