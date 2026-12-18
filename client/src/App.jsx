import { Navbar, Hero, Stats, HowItWorks, Features, Showcase, Stores, Download, Footer } from './components/Sections.jsx';
import Demo from './components/Demo.jsx';
import Contact from './components/Contact.jsx';
import MentionsLegales from './components/MentionsLegales.jsx';

// Routage minimal : nginx renvoie index.html pour toutes les URL (try_files),
// on choisit la page selon le chemin.
const path = window.location.pathname.replace(/\/+$/, '');

function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <HowItWorks />
      <Demo />
      <Features />
      <Showcase />
      <Stores />
      <Contact />
      <Download />
    </>
  );
}

export default function App() {
  return (
    <>
      <Navbar />
      <main>{path === '/mentions-legales' ? <MentionsLegales /> : <Home />}</main>
      <Footer />
    </>
  );
}
