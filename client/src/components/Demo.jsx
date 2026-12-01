import { useEffect, useState } from 'react';
import { ScanIcon, ArrowIcon } from './Icons.jsx';

const OFFERS = [
  { store: 'JD Sports', price: 85, delivery: 'Livraison 48 h', badge: 'Partenaire' },
  { store: 'Sneakin US', price: 92.5, delivery: 'Livraison 3–5 j' },
  { store: 'Farfetch', price: 109, delivery: 'Retour gratuit' },
  { store: 'Editorialist', price: 185, delivery: 'Édition Luxe' },
];

const STEPS = ['Analyse de la photo…', 'Détection de la forme et du logo…', 'Identification du modèle…', 'Recherche dans 120 boutiques…'];

export default function Demo() {
  const [phase, setPhase] = useState('idle'); // idle | scanning | done
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (phase !== 'scanning') return;
    setStep(0);
    const timers = STEPS.map((_, i) => setTimeout(() => setStep(i), i * 650));
    timers.push(setTimeout(() => setPhase('done'), STEPS.length * 650 + 200));
    return () => timers.forEach(clearTimeout);
  }, [phase]);

  return (
    <section className="section demo" id="demo">
      <div className="container demo__grid">
        <div>
          <p className="eyebrow">Démo interactive</p>
          <h2 className="h2">Une photo.<br /><em>Toutes les boutiques.</em></h2>
          <p className="lead">
            Pointez votre caméra sur une paire de sneakers croisée dans la rue. Weezo reconnaît le modèle exact
            et vous montre où l'acheter, du moins cher au plus exclusif.
          </p>
          <button
            className="btn btn--dark"
            onClick={() => setPhase(phase === 'done' ? 'idle' : 'scanning')}
            disabled={phase === 'scanning'}
          >
            <ScanIcon width={20} height={20} />
            {phase === 'idle' && 'Lancer le scan'}
            {phase === 'scanning' && 'Reconnaissance…'}
            {phase === 'done' && 'Recommencer'}
          </button>
        </div>

        <div className="demo__card">
          <div className={`demo__photo ${phase === 'scanning' ? 'is-scanning' : ''}`}>
            <img src="/screens/produit.png" alt="Sneaker scannée" />
            {phase === 'scanning' && (
              <div className="phone__scan" aria-hidden="true">
                <span className="corner tl" /><span className="corner tr" />
                <span className="corner bl" /><span className="corner br" />
                <span className="scanline" />
              </div>
            )}
          </div>

          <div className="demo__body" aria-live="polite">
            {phase === 'idle' && <p className="muted">Appuyez sur « Lancer le scan » pour voir Weezo en action.</p>}

            {phase === 'scanning' && (
              <ul className="demo__steps">
                {STEPS.map((s, i) => (
                  <li key={s} className={i < step ? 'done' : i === step ? 'active' : ''}>{s}</li>
                ))}
              </ul>
            )}

            {phase === 'done' && (
              <>
                <div className="demo__match">
                  <span className="pill pill--dark">Modèle reconnu · 98 %</span>
                  <h3>Nike Air Force 1 '07 LV8</h3>
                  <p className="muted">4 boutiques · à partir de €85.00</p>
                </div>
                <ul className="offers">
                  {OFFERS.map((o, i) => (
                    <li key={o.store} style={{ animationDelay: `${i * 90}ms` }}>
                      <div>
                        <strong>{o.store}</strong>
                        {o.badge && <span className="pill pill--tiny">{o.badge}</span>}
                        <small>{o.delivery}</small>
                      </div>
                      <span className="offers__price">€{o.price.toFixed(2)}</span>
                      <span className="offers__go" aria-label={`Aller chez ${o.store}`}><ArrowIcon width={18} height={18} /></span>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
