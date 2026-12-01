// Client HTTP vers l'API Weezo, déployée séparément.
// L'URL vient de la variable d'environnement VITE_API_URL (fichier .env).
// Si l'API est injoignable, le site reste fonctionnel grâce aux valeurs de repli.
const BASE = (import.meta.env.VITE_API_URL || 'http://localhost:4000').replace(/\/$/, '');

export async function getJson(path, fallback) {
  try {
    const res = await fetch(`${BASE}${path}`);
    if (!res.ok) throw new Error(res.statusText);
    return await res.json();
  } catch {
    return fallback;
  }
}

export async function postJson(path, body) {
  try {
    const res = await fetch(`${BASE}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    return await res.json();
  } catch {
    return { ok: false, error: 'Serveur injoignable. Réessayez dans un instant.' };
  }
}
