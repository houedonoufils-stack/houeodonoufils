import "./App.css";
import "./site.css";
import routes from "./routes.js";
import AboutPage from "./about/about.jsx";
import ApdpPage from "./conformite/apdp.jsx";
import ArsPage from "./conformite/ars.jsx";
import ContactPage from "./contact/contact.jsx";
import ExpertisesPage from "./expertises/expertises.jsx";
import FaqPage from "./faq/faq.jsx";
import TrainingPage from "./formations/formations.jsx";
import HomePage from "./home/home.jsx";
import LegalInformationPage from "./legal/legalInformationPage.jsx";
import NotFoundPage from "./notfound/notfound.jsx";
import HealthPage from "./sante/sante.jsx";
import SiteFooter from "./components/siteFooter.jsx";
import SiteHeader from "./components/siteHeader.jsx";

const pageComponents = {
  home: HomePage,
  about: AboutPage,
  expertises: ExpertisesPage,
  archives: ExpertisesPage,
  apdp: ApdpPage,
  ars: ArsPage,
  training: TrainingPage,
  health: HealthPage,
  faq: FaqPage,
  contact: ContactPage,
  legal: LegalInformationPage,
  privacy: LegalInformationPage,
  terms: LegalInformationPage,
  sales: LegalInformationPage,
  cookies: LegalInformationPage,
};

function App() {
  const page = routes[window.location.pathname] ?? "not-found";
  const Page = pageComponents[page] ?? NotFoundPage;

  return (
    <div className="site">
      <SiteHeader />
      <main>
        <Page page={page} />
      </main>
      <SiteFooter />
    </div>
  );
}

export default App;
