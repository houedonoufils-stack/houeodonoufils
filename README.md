# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Envoi du formulaire par WhatsApp

Le formulaire envoie les demandes automatiquement à HOUEDONOU & FILS via la fonction serveur Vercel [api/contact.js](./api/contact.js). Le site et l’API sont déployés ensemble; en production, l’API utilise la même origine que le site. En développement local, lancez le serveur Node avec `npm start --prefix backend`.

Ajoutez les variables de [backend/.env.example](./backend/.env.example) aux variables d’environnement du projet Vercel. Le numéro WhatsApp d’envoi doit être inscrit sur la plateforme Meta. Le modèle WhatsApp doit être approuvé, être dans la langue configurée et contenir exactement un paramètre dans le corps du message, qui recevra les détails du formulaire.

Les demandes sont adressées au **+229 01 61 61 47 47**. L’identifiant `WHATSAPP_PHONE_NUMBER_ID` correspond au numéro d’envoi inscrit sur Meta, pas au numéro destinataire. Si l’API est hébergée ailleurs que sur Vercel, définissez `VITE_CONTACT_API_URL` avec son URL.

Ne placez jamais le jeton d’accès Meta dans le code ou dans une variable `VITE_*` : il doit rester uniquement dans les variables d’environnement privées du serveur backend.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
