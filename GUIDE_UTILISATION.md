# Guide d'utilisation simplifié - QCM Google Cloud Digital Leader

Ce guide explique comment utiliser l'application au quotidien côté **étudiant** et côté **professeur**.

---

## 1. Côté étudiant

1. Ouvrez le lien public du QCM.
2. En haut de la page, saisissez votre **Prénom et nom** (exemple : `Camille Laurent`).
   - Ce nom permet d'enregistrer automatiquement votre avancement et de le relier au suivi du professeur.
3. Choisissez un mode d'entraînement :
   - **Test par domaine** (`D1` à `D6`) : 30 questions, 30 minutes, avec correction immédiate optionnelle après chaque question.
   - **Examen blanc complet** : 60 questions mélangées sur les 6 domaines, 90 minutes, correction complète à la fin (seuil visé : 85 %).
   - **Réviser mes erreurs** : relance uniquement les questions auxquelles vous avez mal répondu.
4. **Raccourcis clavier pendant un QCM** :
   - `1` à `4` (ou `A` à `D`) : sélectionner une réponse
   - `Entrée` : valider la réponse (en mode correction immédiate)
   - `←` / `→` : question précédente / suivante

> Une sauvegarde manuelle au format `.json` reste disponible en haut de la page (`Sauvegarde locale (.json)`) si besoin.

---

## 2. Côté professeur (Espace prof)

L'Espace prof n'apparaît nulle part sur le site étudiant. Il est accessible uniquement via **votre lien secret personnel** et **votre mot de passe**.

1. Ouvrez votre lien privé dans le navigateur (ex. `https://votre-worker.workers.dev/<votre-lien-secret>`).
2. Saisissez votre mot de passe enseignant.
   - La session reste active 12 heures (cookie sécurisé).
   - Par sécurité, 8 erreurs de mot de passe consécutives bloquent temporairement les tentatives pendant 15 minutes.

### Ce que vous voyez dans l'Espace prof

- **Indicateurs en haut** : nombre d'étudiants, score moyen, avancement moyen, nombre d'étudiants à renforcer (`< 70 %`).
- **Tableau des étudiants** : avancement par domaine (`D1` à `D6`), avancement global (`%`), score, statut (`Prêt`, `En cours`, `À renforcer`, `Non commencé`) et dernière activité.
- **Filtres & export** :
  - Recherche par nom, filtre par statut, tri par activité / nom / score / avancement.
  - Bouton **Exporter CSV** : génère un tableau directement ouvrable dans Excel.
  - Bouton **Charger des exemples** : ajoute 5 profils fictifs pour tester l'interface (effaçables en un clic via **Effacer les exemples**).
- **Fiche détaillée d'un étudiant** (cliquez sur une ligne du tableau) :
  - Taux de réussite par domaine.
  - Liste des **notions où l'étudiant bloque**, triées des plus faibles aux plus élevées (cliquez sur **Voir** pour afficher les erreurs correspondantes).
  - Tableau filtrable de toutes ses **bonnes et mauvaises réponses**.

---

## 3. Ajouter ou modifier des questions

Deux méthodes simples :

### Méthode A - En direct depuis l'Espace prof (sans code)
1. Ouvrez l'onglet **Banque de questions** dans l'Espace prof.
2. Cliquez sur **+ Ajouter une question** (ou **Modifier** / **Suppr.** sur une question existante).
3. Enregistrez : la modification est sauvegardée dans Cloudflare D1 et **immédiatement visible** pour tous les étudiants.

### Méthode B - Dans les fichiers du projet (`d1.js` à `d6.js`)
1. Ouvrez le fichier du domaine concerné dans `public/data/questions/` (`d1.js` à `d6.js`).
2. Ajoutez ou modifiez un bloc question :
   ```js
   {
     "id": 181,
     "domain": "D1",
     "notion": "Modèle économique (CAPEX/OPEX, TCO, ROI)",
     "q": "Énoncé de la question...",
     "options": [
       "Réponse A",
       "Réponse B",
       "Réponse C",
       "Réponse D"
     ],
     "answer": 1,
     "explanation": "Explication affichée à la correction."
   }
   ```
   - `answer` : `0` = A, `1` = B, `2` = C, `3` = D.
3. Déployez ou poussez sur GitHub pour mettre à jour le site.

---

## 4. Images & logos

Les images sont stockées dans `public/images/` :
- `public/images/header_logo.png` : logo affiché dans la barre supérieure (côté étudiant et côté prof).
- `public/images/Cloud-Digital-Leader.png` : badge de certification affiché sur la page d'accueil étudiant.

---

## 5. Changer le lien secret ou le mot de passe prof

Dans le dashboard Cloudflare :
**Workers & Pages → `qcm-cloud-digital-leader` → Settings → Variables and Secrets** :
- `TEACHER_PATH` : votre chemin URL secret (doit commencer par `/`, ex. `/prof-mon-lien`).
- `TEACHER_PASSWORD` : votre mot de passe enseignant.
