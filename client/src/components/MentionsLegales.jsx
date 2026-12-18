import { useEffect } from 'react';

/*
 * Page « Mentions légales » de Weezo.
 * Informations de l'éditeur (Lace-X). Les champs entre [crochets] restent à compléter.
 */
const EDITEUR = {
  societe: 'Lace-X',
  forme: '[Forme juridique, ex. SARL / SUARL]',
  capital: '[Montant du capital social]',
  siege: '17 Cours des Merveilles, [Code postal] [Ville]',
  siren: '977 472 869',
  tva: 'FR76977472869',
  directeur: 'Kone Jacques',
  email: 'lacexapp@gmail.com',
};

const HEBERGEUR = {
  nom: 'OVH SAS',
  adresse: '2 rue Kellermann, 59100 Roubaix, France',
  site: 'https://www.ovhcloud.com',
};

export default function MentionsLegales() {
  useEffect(() => {
    document.title = 'Mentions légales — Weezo';
    window.scrollTo(0, 0);
  }, []);

  return (
    <section className="legal">
      <div className="container legal__inner">
        <a href="/" className="legal__back">← Retour à l'accueil</a>
        <p className="eyebrow">Informations légales</p>
        <h1 className="h2">Mentions <em>légales</em></h1>
        <p className="muted legal__updated">Dernière mise à jour : décembre 2026</p>

        <article className="card legal__card">
          <h2>1. Éditeur du site</h2>
          <p>
            Le site Weezo et l'application mobile Weezo sont édités par la société <strong>{EDITEUR.societe}</strong>,
            {' '}{EDITEUR.forme} au capital de {EDITEUR.capital}.
          </p>
          <ul>
            <li><span>Siège social</span>{EDITEUR.siege}</li>
            <li><span>SIREN</span>{EDITEUR.siren}</li>
            <li><span>N° TVA intracommunautaire</span>{EDITEUR.tva}</li>
            <li><span>E-mail</span><a href={`mailto:${EDITEUR.email}`}>{EDITEUR.email}</a></li>
            <li><span>Directeur de la publication</span>{EDITEUR.directeur}</li>
          </ul>

          <h2>2. Hébergement</h2>
          <p>Le site est hébergé par :</p>
          <ul>
            <li><span>Hébergeur</span>{HEBERGEUR.nom}</li>
            <li><span>Adresse</span>{HEBERGEUR.adresse}</li>
            <li><span>Site web</span><a href={HEBERGEUR.site} target="_blank" rel="noreferrer">{HEBERGEUR.site}</a></li>
          </ul>

          <h2>3. Propriété intellectuelle</h2>
          <p>
            L'ensemble des éléments du site et de l'application Weezo (textes, logos, graphismes, interface, code)
            est la propriété exclusive de {EDITEUR.societe}, sauf mention contraire. Toute reproduction,
            représentation ou adaptation, totale ou partielle, sans autorisation écrite préalable de{' '}
            {EDITEUR.societe} est interdite.
          </p>
          <p>
            Les noms de marques, de produits et de boutiques affichés dans l'application ou sur ce site appartiennent
            à leurs propriétaires respectifs et sont cités à titre informatif.
          </p>

          <h2>4. Rôle de Weezo et liens vers les boutiques</h2>
          <p>
            Weezo identifie un produit à partir d'une photo et redirige l'utilisateur vers des boutiques tierces qui le
            proposent. Les achats sont conclus directement avec ces boutiques : {EDITEUR.societe} n'est pas vendeur
            des produits et ne peut être tenue responsable des prix, de la disponibilité, de la livraison ou du
            contenu des sites tiers. Les prix affichés sont indicatifs et peuvent évoluer.
          </p>

          <h2>5. Données personnelles</h2>
          <p>
            Les informations transmises via le formulaire de contact (nom, e-mail, message) et l'inscription à la
            newsletter (e-mail) sont utilisées uniquement pour répondre à vos demandes et vous informer des nouveautés
            Weezo. Elles ne sont ni vendues ni cédées à des tiers.
          </p>
          <p>
            Conformément au Règlement général sur la protection des données (RGPD) et à la loi Informatique et
            Libertés, vous disposez d'un droit d'accès, de rectification, d'effacement, d'opposition et de
            portabilité de vos données. Pour l'exercer, écrivez à{' '}
            <a href={`mailto:${EDITEUR.email}`}>{EDITEUR.email}</a>. Vous pouvez également introduire une
            réclamation auprès de la CNIL (<a href="https://www.cnil.fr" target="_blank" rel="noreferrer">www.cnil.fr</a>).
          </p>

          <h2>6. Cookies</h2>
          <p>
            Le site Weezo n'utilise pas de cookies publicitaires ni de traceurs de mesure d'audience. Seules des
            données strictement nécessaires à son fonctionnement peuvent être conservées dans votre navigateur.
          </p>

          <h2>7. Responsabilité</h2>
          <p>
            {EDITEUR.societe} s'efforce d'assurer l'exactitude des informations diffusées sur ce site, sans pouvoir
            en garantir l'exhaustivité. {EDITEUR.societe} ne saurait être tenue responsable d'une interruption du
            site ou de dommages résultant de son utilisation.
          </p>

          <h2>8. Contact</h2>
          <p>
            Pour toute question concernant ces mentions légales, contactez-nous à{' '}
            <a href={`mailto:${EDITEUR.email}`}>{EDITEUR.email}</a> ou via le{' '}
            <a href="/#contact">formulaire de contact</a>.
          </p>
        </article>
      </div>
    </section>
  );
}
