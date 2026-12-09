import { contactEmail } from "../constants.js";

export const legalPages = {
  legal: {
    title: "Mentions légales",
    intro:
      "Les informations ci-dessous identifient l’éditeur et l’hébergeur du site. Les éléments signalés « À compléter » nécessitent les renseignements officiels de la structure.",
    sections: [
      {
        title: "Éditeur du site",
        paragraphs: [
          "Le site www.houedonou.com est édité par HOUEDONOU & FILS.",
          "HOUEDONOU & FILS, société à responsabilité limitée (SARL).",
          "Capital social : 1 000 000 FCFA.",
          "Siège social : Lot 147 Foun-Foun Sodji, Porto-Novo, République du Bénin.",
          "Numéro RCCM : RB/PNO/24 B 5316 du 17/05/2024.",
          "Numéro IFU : 320 265 9045 743.",
        ],
      },
      {
        title: "Directeur de la publication",
        paragraphs: [
          "Le directeur de la publication est M. GBENOU Habib Isaac, en qualité de Directeur Général.",
          `Il peut être joint à ${contactEmail}.`,
        ],
      },
      {
        title: "Contact",
        paragraphs: [
          `E-mail : ${contactEmail}`,
          "Téléphone : +229 01 6161 4747",
        ],
      },
      {
        title: "Hébergement",
        paragraphs: [
          "Hébergeur : Hostinger.",
          "Dénomination juridique et adresse de l’hébergeur : À compléter à partir des informations du contrat d’hébergement.",
        ],
      },
    ],
  },
  privacy: {
    title: "Politique de confidentialité",
    intro:
      "Cette page décrit les informations saisies dans le formulaire de contact et leur transmission telle qu’elle est mise en œuvre sur le site.",
    sections: [
      {
        title: "Informations concernées",
        paragraphs: [
          "Le formulaire peut contenir le nom, le prénom, l’adresse e-mail, le domaine de la demande et le message. Le téléphone et l’organisation sont facultatifs.",
        ],
      },
      {
        title: "Utilisation et transmission",
        paragraphs: [
          "Lorsque vous envoyez le formulaire, les informations saisies sont transmises au serveur du site, qui les envoie au numéro WhatsApp de HOUEDONOU & FILS via l’API officielle WhatsApp Business. Le site ne les enregistre pas dans une base de données. Meta et WhatsApp appliquent leurs propres conditions et règles de confidentialité.",
          "La durée de conservation des messages reçus dans WhatsApp est à préciser par la structure.",
        ],
      },
      {
        title: "Base juridique, conservation et droits",
        paragraphs: [
          "Base juridique du traitement des demandes reçues, durée de conservation, modalités d’exercice des droits et autorité compétente : À compléter par HOUEDONOU & FILS selon les règles applicables.",
          `Pour toute question relative à cette politique, vous pouvez écrire à ${contactEmail}.`,
        ],
      },
      {
        title: "Cookies",
        paragraphs: [
          "Le code actuel du site ne configure aucun outil de mesure d’audience ou de publicité. Consultez la page « Gestion des cookies » pour les informations disponibles et les moyens de contrôle dans votre navigateur.",
        ],
      },
    ],
  },
  terms: {
    title: "Conditions générales d’utilisation",
    intro:
      "Les présentes conditions encadrent l’accès au site www.houedonou.com et l’utilisation des informations relatives aux activités de HOUEDONOU & FILS.",
    sections: [
      {
        title: "Objet du site",
        paragraphs: [
          "Le site présente les expertises de HOUEDONOU & FILS en matière de conformité, de protection des données personnelles, d’archivage, de gestion électronique des documents, de lutte contre le blanchiment des capitaux et de formations professionnelles.",
          "Il permet à l’utilisateur de découvrir les services proposés et de préparer une demande de contact. Il ne propose ni création de compte, ni paiement en ligne.",
        ],
      },
      {
        title: "Accès et utilisation",
        paragraphs: [
          "L’utilisateur s’engage à utiliser le site conformément aux lois applicables, à respecter les droits de HOUEDONOU & FILS et des tiers, et à ne pas tenter de perturber son fonctionnement.",
          "HOUEDONOU & FILS s’efforce de maintenir l’accès au site et l’exactitude des informations publiées. Des erreurs, interruptions ou mises à jour peuvent toutefois intervenir.",
        ],
      },
      {
        title: "Demandes de contact",
        paragraphs: [
          "Les demandes envoyées depuis le formulaire sont transmises à HOUEDONOU & FILS pour traitement et prise de contact. Elles ne constituent ni devis automatique, ni engagement contractuel.",
          `Pour toute demande relative au contenu du site, contactez ${contactEmail} ou le +229 01 6161 4747.`,
        ],
      },
      {
        title: "Contenus et propriété intellectuelle",
        paragraphs: [
          "Les textes, éléments graphiques, logos, images et documents présents sur le site appartiennent à HOUEDONOU & FILS ou sont utilisés avec les autorisations nécessaires.",
          "Toute reproduction, représentation ou réutilisation non autorisée du contenu du site peut être soumise aux règles applicables en matière de propriété intellectuelle.",
        ],
      },
      {
        title: "Responsabilité",
        paragraphs: [
          "Les contenus sont fournis à titre d’information générale. Leur utilisation ne remplace pas une analyse juridique, administrative ou technique adaptée à la situation de chaque organisation.",
          "HOUEDONOU & FILS ne garantit pas que les informations publiées répondent à toutes les évolutions réglementaires et invite les utilisateurs à solliciter une prise en charge personnalisée.",
        ],
      },
      {
        title: "Données personnelles",
        paragraphs: [
          "Les modalités de collecte, d’utilisation et de conservation des données saisies dans le formulaire sont détaillées dans la politique de confidentialité.",
        ],
      },
      {
        title: "Modifications et droit applicable",
        paragraphs: [
          "HOUEDONOU & FILS peut modifier les présentes conditions afin de tenir compte des évolutions du site ou des exigences applicables. Les utilisateurs sont invités à les consulter régulièrement.",
          "Sauf disposition obligatoire contraire, les présentes conditions sont soumises aux règles applicables en République du Bénin.",
        ],
      },
    ],
  },
  cookies: {
    title: "Gestion des cookies",
    intro:
      "Informations sur les cookies et les moyens de les gérer lors de votre navigation sur le site HOUEDONOU & FILS.",
    sections: [
      {
        title: "Comprendre les cookies",
        paragraphs: [
          "Un cookie est un petit fichier texte enregistré sur votre terminal lors de la consultation d’un site. Il peut être conservé pendant votre visite (cookie de session) ou lors de visites ultérieures (cookie persistant). Un cookie propriétaire est déposé par le site consulté ; un cookie tiers provient d’un autre domaine.",
        ],
      },
      {
        title: "Gérer les cookies dans votre navigateur",
        paragraphs: [
          "Vous pouvez consulter, bloquer ou supprimer les cookies depuis les paramètres de votre navigateur. Les modalités varient selon le navigateur ; consultez son aide pour connaître les étapes à suivre.",
        ],
      },
    ],
  },
};
