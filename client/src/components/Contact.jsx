import { useState } from 'react';
import { postJson } from '../api.js';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null); // { ok, text }
  const [loading, setLoading] = useState(false);

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setLoading(true);
    const res = await postJson('/api/contact', form);
    setLoading(false);
    setStatus({ ok: res.ok, text: res.ok ? res.message : res.error });
    if (res.ok) setForm({ name: '', email: '', message: '' });
  }

  return (
    <section className="section" id="contact">
      <div className="container contact">
        <div>
          <p className="eyebrow">Contact</p>
          <h2 className="h2">Vous êtes une <em>boutique</em> ?</h2>
          <p className="lead">
            Rejoignez le réseau de partenaires Weezo et apparaissez en tête des résultats lorsqu'un client scanne
            un produit que vous vendez. Une question, un partenariat, une idée ? Écrivez-nous.
          </p>
          <ul className="contact__list">
            <li><strong>Badge « Partner »</strong> mis en avant dans les résultats</li>
            <li><strong>Trafic qualifié</strong> : des clients qui ont déjà choisi le produit</li>
            <li><strong>Intégration simple</strong> de votre catalogue</li>
          </ul>
        </div>

        <form className="card form" onSubmit={submit} noValidate>
          <label>
            Nom
            <input name="name" value={form.name} onChange={update} placeholder="Votre nom ou votre boutique" required />
          </label>
          <label>
            E-mail
            <input name="email" type="email" value={form.email} onChange={update} placeholder="vous@exemple.com" required />
          </label>
          <label>
            Message
            <textarea name="message" rows="5" value={form.message} onChange={update} placeholder="Parlez-nous de votre projet…" required />
          </label>
          <button className="btn btn--dark" disabled={loading}>{loading ? 'Envoi…' : 'Envoyer le message'}</button>
          {status && <p className={`form__status ${status.ok ? 'ok' : 'err'}`}>{status.text}</p>}
        </form>
      </div>
    </section>
  );
}
