# Weezo — API (Node.js / Express)

API autonome du site vitrine Weezo. Elle ne dépend pas du client et peut être déployée seule
(Render, Railway, VPS, Docker…).

## Démarrer

```bash
cp .env.example .env
npm install
npm run dev     # développement (rechargement auto)
npm start       # production
```

Prérequis : Node.js 22.9+

## Variables d'environnement

| Variable      | Défaut                  | Rôle                                                        |
|---------------|-------------------------|-------------------------------------------------------------|
| `PORT`        | `4000`                  | Port d'écoute                                               |
| `CORS_ORIGIN` | `http://localhost:5173` | Origines autorisées, séparées par des virgules (`*` = toutes) |
| `DATA_DIR`    | `./data`                | Dossier où sont stockés contacts et inscriptions           |

## Routes

| Méthode | Route             | Rôle                                         |
|---------|-------------------|----------------------------------------------|
| GET     | `/api/health`     | Vérifier que l'API répond                    |
| GET     | `/api/stats`      | Chiffres clés affichés sur le site           |
| GET     | `/api/stores`     | Boutiques partenaires                        |
| POST    | `/api/contact`    | `{ name, email, message }` → `contacts.json` |
| POST    | `/api/newsletter` | `{ email }` → `newsletter.json`              |

Pour une vraie base de données (MongoDB, PostgreSQL…), remplacer `readJson` / `appendJson` dans `index.js`.
