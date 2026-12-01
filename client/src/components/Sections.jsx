import { useEffect, useState } from 'react';
import Phone from './Phone.jsx';
import { getJson, postJson } from '../api.js';
import { ScanIcon, SparkIcon, BagIcon, TagIcon, HeartIcon, FilterIcon, BellIcon, AppleIcon, PlayIcon } from './Icons.jsx';

/* ---------------- Navbar ---------------- */
export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const links = [['#fonctionnement', 'Comment ça marche'], ['#fonctionnalites', 'Fonctionnalités'], ['#demo', 'Démo'], ['#apercu', 'Aperçu'], ['#contact', 'Contact']];
  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="container nav__inner">
        <a href="#top" className="logo">weezo<span>.</span></a>
        <nav className={`nav__links ${open ? 'is-open' : ''}`}>
          {links.map(([href, label]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
        <a href="#telecharger" className="btn btn--dark btn--sm nav__cta">Télécharger</a>
        <button className="nav__burger" aria-label="Menu" onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
      </div>
    </header>
  );
}

/* ---------------- Store buttons ---------------- */
export function StoreButtons() {
  return (
    <div className="stores-btns">
      <a className="store-btn" href="#telecharger">
        <AppleIcon /><span><small>Télécharger sur l'</small>App Store</span>
      </a>
      <a className="store-btn store-btn--light" href="#telecharger">
        <PlayIcon /><span><small>Disponible sur</small>Google Play</span>
      </a>
    </div>
  );
}

/* ---------------- Hero ---------------- */
export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero__grid">
        <div className="hero__text">
          <p className="eyebrow">Shopping visuel · Reconnaissance IA</p>
          <h1 className="h1">Achetez sans<br />lever le <em>petit doigt.</em></h1>
          <p className="lead">
            Prenez en photo n'importe quel produit. Weezo reconnaît le modèle exact et vous redirige vers les
            boutiques qui le vendent, au meilleur prix.
          </p>
          <StoreButtons />
          <div className="hero__proof">
            <div className="avatars"><span /><span /><span /></div>
            <p><strong>4,8/5</strong> · déjà adopté par des milliers de chasseurs de bonnes affaires</p>
          </div>
        </div>
        <div className="hero__visual">
          <div className="hero__circle" />
          <Phone src="/screens/s-recherche.png" alt="Résultats de recherche Weezo" scanning className="hero__phone" />
          <div className="float-card float-card--a">
            <ScanIcon width={18} height={18} /> Modèle reconnu en 1,4 s
          </div>
          <div className="float-card float-card--b">
            <strong>€64.95</strong><small>meilleur prix trouvé</small>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Stats (depuis l'API Node) ---------------- */
export function Stats() {
  const [s, setS] = useState({ stores: 120, products: '2M+', recognitionTime: '< 2 s', rating: 4.8 });
  useEffect(() => { getJson('/api/stats', s).then(setS); }, []);
  const items = [[`${s.stores}+`, 'boutiques partenaires'], [s.products, 'produits indexés'], [s.recognitionTime, 'pour reconnaître un modèle'], [`${s.rating}/5`, 'note moyenne']];
  return (
    <section className="stats">
      <div className="container stats__grid">
        {items.map(([v, l]) => (
          <div key={l}><span className="stats__value">{v}</span><span className="stats__label">{l}</span></div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- How it works ---------------- */
export function HowItWorks() {
  const steps = [
    { icon: <ScanIcon />, title: 'Scannez', text: "Photographiez un produit ou importez une image depuis votre galerie : sneakers, sac, veste…" },
    { icon: <SparkIcon />, title: 'Weezo reconnaît', text: "Notre IA identifie la marque, le modèle et la variante en quelques secondes." },
    { icon: <BagIcon />, title: 'Achetez', text: "Comparez les offres des boutiques et finalisez l'achat directement chez le vendeur." },
  ];
  return (
    <section className="section" id="fonctionnement">
      <div className="container">
        <p className="eyebrow center">Comment ça marche</p>
        <h2 className="h2 center">Trois gestes, <em>zéro recherche.</em></h2>
        <div className="steps">
          {steps.map((s, i) => (
            <article className="card step" key={s.title}>
              <div className="step__top">
                <span className="step__icon">{s.icon}</span>
                <span className="step__num">0{i + 1}</span>
              </div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Features ---------------- */
export function Features() {
  const features = [
    { icon: <TagIcon />, title: 'Comparateur de prix', text: 'Toutes les offres côte à côte, triées par pertinence ou par prix.' },
    { icon: <FilterIcon />, title: 'Filtres intelligents', text: 'Taille, prix, marque, état : affinez les résultats en un tap.' },
    { icon: <HeartIcon />, title: 'Favoris', text: 'Gardez vos coups de cœur et retrouvez-les à tout moment.' },
    { icon: <BellIcon />, title: 'Rappels & alertes', text: 'Un petit rappel quand un article vous attend ou que son prix baisse.' },
  ];
  return (
    <section className="section section--dark" id="fonctionnalites">
      <div className="container features">
        <div className="features__intro">
          <p className="eyebrow">Fonctionnalités</p>
          <h2 className="h2">Pensé pour<br /><em>bien acheter.</em></h2>
          <p className="lead">Weezo ne se contente pas de reconnaître un produit : l'application vous aide à le trouver au bon endroit, au bon prix.</p>
          <Phone src="/screens/s-resultats.png" alt="Écran Résultats avec filtres" className="features__phone" />
        </div>
        <div className="features__list">
          {features.map((f) => (
            <article className="feature" key={f.title}>
              <span className="feature__icon">{f.icon}</span>
              <div><h3>{f.title}</h3><p>{f.text}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Screens showcase ---------------- */
export function Showcase() {
  const screens = [
    { src: '/screens/s-discover.png', title: 'Découvrir', text: 'Offres spéciales et articles populaires.' },
    { src: '/screens/s-recherche.png', title: 'Rechercher', text: 'Par photo ou par mot-clé.' },
    { src: '/screens/s-resultats.png', title: 'Comparer', text: 'Filtres, boutiques et prix.' },
  ];
  return (
    <section className="section" id="apercu">
      <div className="container">
        <p className="eyebrow center">Aperçu de l'application</p>
        <h2 className="h2 center">Simple, épurée, <em>efficace.</em></h2>
        <div className="showcase">
          {screens.map((s, i) => (
            <figure key={s.title} className={`showcase__item ${i === 1 ? 'is-center' : ''}`}>
              <Phone src={s.src} alt={`Écran ${s.title}`} />
              <figcaption><strong>{s.title}</strong><span>{s.text}</span></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Stores marquee (depuis l'API Node) ---------------- */
export function Stores() {
  const [stores, setStores] = useState(['JD Sports', 'Farfetch', 'Editorialist', 'Sneakin US', 'Footwearstorm', 'Zalando', 'Courir', 'Foot Locker']);
  useEffect(() => { getJson('/api/stores', stores).then(setStores); }, []);
  const row = [...stores, ...stores];
  return (
    <section className="marquee" aria-label="Boutiques partenaires">
      <p className="eyebrow center">Ils sont dans Weezo</p>
      <div className="marquee__track">
        {row.map((s, i) => <span key={i}>{s}</span>)}
      </div>
    </section>
  );
}

/* ---------------- Download CTA + newsletter ---------------- */
export function Download() {
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState(null);
  async function submit(e) {
    e.preventDefault();
    const res = await postJson('/api/newsletter', { email });
    setMsg({ ok: res.ok, text: res.ok ? res.message : res.error });
    if (res.ok) setEmail('');
  }
  return (
    <section className="section" id="telecharger">
      <div className="container">
        <div className="cta">
          <div className="cta__text">
            <h2 className="h2">Votre prochain coup de cœur est à <em>une photo</em> près.</h2>
            <p className="lead">Téléchargez Weezo gratuitement et commencez à scanner dès aujourd'hui.</p>
            <StoreButtons />
            <form className="newsletter" onSubmit={submit}>
              <input type="email" placeholder="Votre e-mail pour les nouveautés" value={email} onChange={(e) => setEmail(e.target.value)} required />
              <button className="btn btn--light">S'inscrire</button>
            </form>
            {msg && <p className={`form__status ${msg.ok ? 'ok' : 'err'}`}>{msg.text}</p>}
          </div>
          <Phone src="/screens/s-discover.png" alt="Écran Découvrir" className="cta__phone" />
        </div>
      </div>
    </section>
  );
}

/* ---------------- Footer ---------------- */
export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <a href="#top" className="logo">weezo<span>.</span></a>
        <p>© {new Date().getFullYear()} Weezo · Lamplight Mobile Systems. Tous droits réservés.</p>
        <nav>
          <a href="#contact">Contact</a>
          <a href="#">Mentions légales</a>
          <a href="#">Confidentialité</a>
        </nav>
      </div>
    </footer>
  );
}
