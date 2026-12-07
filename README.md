# QCM d'entraînement — Google Cloud Digital Leader (Cloudflare Workers + D1)

Application QCM sobre pour les étudiants avec **suivi centralisé dans Cloudflare D1** et **Espace prof invisible côté étudiant**, accessible uniquement via votre **lien secret personnel + mot de passe**.

> Voir aussi le [Guide d'utilisation simplifié](GUIDE_UTILISATION.md) pour la prise en main quotidienne (étudiant et professeur).

## Architecture du projet

```text
.
├── wrangler.jsonc                 # Configuration Cloudflare Workers + Static Assets + D1
├── package.json                   # Scripts dev / deploy / migrations D1
├── .dev.vars.example              # Modèle des 3 secrets pour le dev local
├── migrations/
│   └── 0001_init.sql              # Schéma SQL Cloudflare D1
├── src/
│   ├── worker.js                  # API sécurisée (D1, lien secret, mot de passe, cookie HMAC HttpOnly, anti-brute-force)
│   └── teacher-page.js            # Page & script Espace prof (servis uniquement sur votre lien secret)
└── public/                        # Assets statiques publics (UNIQUEMENT espace étudiant)
    ├── _headers                   # En-têtes HTTP de sécurité (CSP stricte, X-Frame-Options, nosniff)
    ├── index.html                 # Interface étudiant (aucun lien ni onglet Espace prof)
    ├── css/style.css              # Design clair, sobre, tableaux alignés
    ├── data/
    │   ├── config.js              # Réglages publics (aucun secret)
    │   └── questions/
    │       ├── d1.js … d6.js      # 180 questions modifiables facilement (30 par domaine)
    └── js/
        ├── store.js               # Synchronisation API + statistiques + export CSV protégé
        ├── quiz.js                # Passage de QCM côté étudiant
        └── student-app.js         # Initialisation côté étudiant
```

---

## Déployer sur Cloudflare (Workers + D1)

> Prérequis : compte Cloudflare (le plan **Free** suffit largement) et Node.js 20+ (`wrangler`) ou Node.js 22.18+ (`cf`).

### 1. Créer la base Cloudflare D1
```bash
npx wrangler login
npx wrangler d1 create qcm-cdl-db
```
Copiez le `database_id` affiché par la commande dans `wrangler.jsonc` (à la place de `REMPLACER_PAR_VOTRE_DATABASE_ID`).

### 2. Appliquer la migration SQL sur D1
```bash
npx wrangler d1 migrations apply qcm-cdl-db --remote
```

### 3. Configurer vos 3 secrets Cloudflare (jamais dans le code !)
```bash
# 1) Votre lien secret personnel (ex : /prof-9k4m2x7q8p) — gardez-le pour vous
npx wrangler secret put TEACHER_PATH

# 2) Votre mot de passe Espace prof (10+ caractères recommandés)
npx wrangler secret put TEACHER_PASSWORD

# 3) Clé aléatoire pour signer les cookies de session (32+ caractères aléatoires)
npx wrangler secret put SESSION_SECRET
```

### 4. Déployer
```bash
npx wrangler deploy
```

- **Lien à donner aux étudiants** : `https://qcm-cloud-digital-leader.<votre-sous-domaine>.workers.dev/`
- **Votre lien personnel Espace prof** : `https://qcm-cloud-digital-leader.<votre-sous-domaine>.workers.dev/<votre-TEACHER_PATH>` (toute autre URL renvoie `404`).

---

## Tester en local

1. Copiez `.dev.vars.example` en `.dev.vars` et renseignez vos valeurs locales.
2. Initialisez la base D1 locale puis lancez le serveur :
   ```bash
   npx wrangler d1 migrations apply qcm-cdl-db --local
   npx wrangler dev
   ```

---

## Modifier ou ajouter des questions facilement

Deux options :
1. **Depuis votre Espace prof → Banque de questions** : ajoutez, modifiez ou supprimez une question directement en ligne (enregistré dans D1 et actif immédiatement pour tous les étudiants). Vous pouvez aussi cliquer sur **Exporter le fichier .js** pour archiver les changements dans `public/data/questions/`.
2. **Directement dans `public/data/questions/d1.js` à `d6.js`** : chaque question est un objet lisible `{ id, domain, notion, q, options, answer, explanation }`, puis redéployez avec `npx wrangler deploy`.

---

## Mesures de sécurité incluses

- **Aucune exposition côté étudiant** : ni bouton, ni onglet, ni fichier prof dans `public/`.
- **Lien secret + mot de passe vérifiés côté Worker** en temps constant (`SHA-256` + `crypto.subtle.timingSafeEqual`).
- **Protection anti-brute-force** : blocage temporaire (HTTP 429) après 8 échecs de connexion sur 15 minutes par IP hashée.
- **Session par cookie signé HMAC-SHA256** (`HttpOnly`, `Secure` en HTTPS, `SameSite=Strict`, durée 12 h).
- **Requêtes SQL D1 100 % paramétrées** et validation stricte de la taille et du format des payloads.
- **En-têtes HTTP de sécurité** (`CSP` sans script inline, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer`, `X-Robots-Tag: noindex, nofollow` sur la page prof) et protection contre l'injection de formules Excel dans les exports CSV.
