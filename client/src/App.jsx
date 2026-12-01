import { Navbar, Hero, Stats, HowItWorks, Features, Showcase, Stores, Download, Footer } from './components/Sections.jsx';
import Demo from './components/Demo.jsx';
import Contact from './components/Contact.jsx';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <HowItWorks />
        <Demo />
        <Features />
        <Showcase />
        <Stores />
        <Contact />
        <Download />
      </main>
      <Footer />
    </>
  );
}
