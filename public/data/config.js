/**
 * Configuration publique de l'application QCM Google Cloud Digital Leader.
 */
window.APP_CONFIG = {
  appTitle: "QCM - Google Cloud Digital Leader",
  appSubtitle: "Entraînement par domaine et examen blanc",
  certificationUrl: "https://www.skills.google/paths/9?locale=fr",

  // Seuil de réussite visé (en %)
  passThreshold: 85,

  // Paramètres de l'examen blanc complet
  examQuestionsPerDomain: 10,
  examDurationMinutes: 90,

  // Formats du constructeur "Mix de domaines"
  customFormats: [
    { id: "fast", label: "Rapide", count: 15, durationMinutes: 15 },
    { id: "medium", label: "Moyen", count: 30, durationMinutes: 35 },
    { id: "long", label: "Long", count: 60, durationMinutes: 90 }
  ],

  // Liste des domaines (fichiers correspondants : public/data/questions/d1.js ... d6.js)
  domains: [
    {
      id: "D1",
      num: 1,
      shortLabel: "D1",
      title: "La transformation numérique avec Google Cloud",
      duration: 30
    },
    {
      id: "D2",
      num: 2,
      shortLabel: "D2",
      title: "Explorer la transformation des données avec Google Cloud",
      duration: 30
    },
    {
      id: "D3",
      num: 3,
      shortLabel: "D3",
      title: "Innover avec l'intelligence artificielle de Google Cloud",
      duration: 30
    },
    {
      id: "D4",
      num: 4,
      shortLabel: "D4",
      title: "Moderniser l'infrastructure et les applications avec Google Cloud",
      duration: 30
    },
    {
      id: "D5",
      num: 5,
      shortLabel: "D5",
      title: "Confiance et sécurité avec Google Cloud",
      duration: 30
    },
    {
      id: "D6",
      num: 6,
      shortLabel: "D6",
      title: "Scaling avec la suite Google Cloud Operations",
      duration: 30
    }
  ]
};

// Registre alimenté automatiquement par public/data/questions/d1.js ... d6.js
window.QUESTION_BANK_FILES = {};
