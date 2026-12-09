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
      "Les présentes informations concernent l’accès au site HOUEDONOU & FILS, qui présente les activités de la structure et permet de préparer une demande de contact.",
    sections: [
      {
        title: "Utilisation du site",
        paragraphs: [
          "L’utilisateur s’engage à utiliser le site conformément aux lois et règlements applicables et à ne pas perturber son fonctionnement.",
          "Le site ne propose pas de création de compte ni de dépôt public de contenu.",
        ],
      },
      {
        title: "Contenus et disponibilité",
        paragraphs: [
          "Titularité des contenus, conditions de réutilisation, modalités de disponibilité du site et limites de responsabilité : À compléter par HOUEDONOU & FILS.",
        ],
      },
      {
        title: "Droit applicable",
        paragraphs: [
          "Droit applicable et modalités de règlement des différends : À compléter par HOUEDONOU & FILS.",
        ],
      },
    ],
  },
  sales: {
    title: "Conditions générales de vente",
    intro:
      "Les informations commerciales ci-dessous restent à préciser par HOUEDONOU & FILS. Le site ne comporte pas de commande ni de paiement en ligne.",
    sections: [
      {
        title: "Offres et tarifs",
        paragraphs: [
          "Le site présente des prestations et des formations. Les modalités de commande, la confirmation des disponibilités, les tarifs applicables et leur traitement fiscal sont à compléter et à confirmer avant tout engagement.",
        ],
      },
      {
        title: "Commande et paiement",
        paragraphs: [
          "Procédure de commande, moyens et échéances de paiement, conditions d’acceptation d’une commande : À compléter.",
        ],
      },
      {
        title: "Réalisation, annulation et réclamation",
        paragraphs: [
          "Modalités de réalisation des prestations et formations, règles d’annulation ou de report, remboursements et traitement des réclamations : À compléter.",
        ],
      },
      {
        title: "Droit applicable",
        paragraphs: [
          "Droit applicable et modalités de règlement des différends commerciaux : À compléter par HOUEDONOU & FILS.",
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
