# Weezo — site vitrine (React / Vite)

Front autonome du site vitrine Weezo. Il ne dépend pas du code serveur : il appelle l'API
uniquement via HTTP, à l'adresse définie dans `VITE_API_URL`. Il se déploie seul comme site statique
(Netlify, Vercel, GitHub Pages, Nginx…).

## Démarrer

```bash
cp .env.example .env    # puis renseigner l'URL de l'API
npm install
npm run dev             # http://localhost:5173
npm run build           # génère dist/ (site statique)
npm run preview         # prévisualise le build
```

## Variable d'environnement

| Variable       | Exemple                     | Rôle                  |
|----------------|-----------------------------|-----------------------|
| `VITE_API_URL` | `https://api.weezo.app`     | Adresse de l'API Weezo |

Si l'API est injoignable, le site s'affiche quand même (chiffres et boutiques par défaut) ;
seuls les formulaires affichent un message d'erreur.

Penser à ajouter l'adresse du site dans `CORS_ORIGIN` côté API.

## Personnaliser

- Liens App Store / Google Play : `StoreButtons` dans `src/components/Sections.jsx`
- Démo du scan : `src/components/Demo.jsx`
- Couleurs et polices : variables en haut de `src/styles.css`
