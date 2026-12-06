/**
 * Domaine 3 — Innover avec l'intelligence artificielle de Google Cloud
 *
 * Pour ajouter ou modifier une question, éditez simplement un objet ci-dessous :
 * - id          : identifiant numérique unique
 * - domain      : "D3"
 * - notion      : thème pédagogique (utilisé dans le suivi prof)
 * - q           : énoncé de la question
 * - options     : tableau de 4 propositions [A, B, C, D]
 * - answer      : index de la bonne réponse (0 = A, 1 = B, 2 = C, 3 = D)
 * - explanation : explication affichée lors de la correction
 */
window.QUESTION_BANK_FILES.D3 = [
  {
    "id": 61,
    "domain": "D3",
    "notion": "API IA pré-entraînées",
    "q": "Une entreprise e-commerce veut ajouter rapidement une fonctionnalité de traduction automatique en 50 langues sur son service client sans disposer d'équipe de Data Scientists. Quelle approche Google Cloud est la plus adaptée ?",
    "options": [
      "Entraîner un réseau de neurones à partir de zéro sur des TPU pendant 6 mois.",
      "Recruter une équipe pour concevoir un nouveau modèle de langage.",
      "Utiliser Cloud Storage Archive.",
      "Utiliser une API d'IA pré-entraînée comme Cloud Translation API."
    ],
    "answer": 3,
    "explanation": "Les API pré-entraînées de Google Cloud (Translation, Vision, Speech-to-Text, Natural Language) permettent d'intégrer immédiatement des capacités d'IA sans expertise ML."
  },
  {
    "id": 62,
    "domain": "D3",
    "notion": "Vertex AI & MLOps",
    "q": "Une société industrielle dispose de milliers de photos de pièces métalliques étiquetées « conforme » ou « défectueuse » et souhaite entraîner un modèle sur mesure avec un minimum de code. Quel outil Vertex AI choisir ?",
    "options": [
      "Cloud Armor",
      "Cloud SQL",
      "AutoML sur Vertex AI",
      "Cloud Vision API standard"
    ],
    "answer": 2,
    "explanation": "AutoML permet d'entraîner des modèles d'apprentissage automatique personnalisés de haute qualité sur ses propres données étiquetées sans écrire le code de l'algorithme."
  },
  {
    "id": 63,
    "domain": "D3",
    "notion": "Vertex AI & MLOps",
    "q": "Une équipe expérimentée de Data Scientists souhaite développer ses propres architectures PyTorch ou TensorFlow, contrôler finement les hyperparamètres et automatiser tout le cycle MLOps. Quelle plateforme unifiée utiliser ?",
    "options": [
      "Google Workspace",
      "Filestore",
      "Vertex AI",
      "Cloud CDN"
    ],
    "answer": 2,
    "explanation": "Vertex AI est la plateforme unifiée d'IA et de Machine Learning de Google Cloud couvrant la préparation des données, l'entraînement personnalisé, le déploiement et le suivi MLOps."
  },
  {
    "id": 64,
    "domain": "D3",
    "notion": "IA générative & Gemini",
    "q": "Une banque souhaite déployer un assistant virtuel basé sur Gemini qui répond aux questions des conseillers en s'appuyant strictement sur ses procédures internes à jour afin d'éviter les hallucinations. Quelle technique utiliser ?",
    "options": [
      "Le Grounding (ancrage) avec RAG (Retrieval-Augmented Generation) sur Vertex AI.",
      "Désactiver le chiffrement des données.",
      "Remplacer le modèle par une base Memorystore.",
      "Utiliser uniquement un modèle entraîné il y a 5 ans sans accès aux documents."
    ],
    "answer": 0,
    "explanation": "Le RAG (Retrieval-Augmented Generation) et le Grounding connectent le LLM aux sources documentaires vérifiées de l'entreprise pour garantir des réponses exactes et sourcées."
  },
  {
    "id": 65,
    "domain": "D3",
    "notion": "Fondamentaux ML & Matériel (TPU)",
    "q": "Quel composant matériel conçu sur mesure par Google est spécifiquement optimisé pour accélérer massivement l'entraînement et l'inférence des grands modèles de Deep Learning et LLM ?",
    "options": [
      "Routeur VPN",
      "TPU (Tensor Processing Unit)",
      "Carte réseau Ethernet standard",
      "Disque dur magnétique HDD"
    ],
    "answer": 1,
    "explanation": "Les TPU (Tensor Processing Units) sont des circuits intégrés spécialisés (ASIC) créés par Google pour exécuter à très haute vitesse les calculs matriciels des réseaux de neurones."
  },
  {
    "id": 66,
    "domain": "D3",
    "notion": "Solutions IA métier (Document AI, CCAI, Search)",
    "q": "Une compagnie d'assurance reçoit des milliers de factures et contrats PDF variés et souhaite extraire automatiquement les champs clés (montant, date, numéro de contrat) de manière structurée. Quel service Google Cloud choisir ?",
    "options": [
      "Cloud Build",
      "Cloud Spanner",
      "Document AI",
      "Memorystore"
    ],
    "answer": 2,
    "explanation": "Document AI utilise l'IA spécialisée pour analyser, classer et extraire des données structurées à partir de documents non structurés (factures, formulaires, contrats)."
  },
  {
    "id": 67,
    "domain": "D3",
    "notion": "Solutions IA métier (Document AI, CCAI, Search)",
    "q": "Un centre d'appels souhaite déployer un agent conversationnel capable de comprendre l'intention des clients par téléphone ou chat et d'assister les conseillers humains en temps réel. Quelle solution Google Cloud répond à ce besoin ?",
    "options": [
      "Cloud Dataproc",
      "Transfer Appliance",
      "Contact Center AI (CCAI) avec Dialogflow",
      "Cloud DNS"
    ],
    "answer": 2,
    "explanation": "Contact Center AI (CCAI) et Dialogflow permettent de créer des agents virtuels vocaux et textuels naturels tout en assistant les agents humains pendant les appels."
  },
  {
    "id": 68,
    "domain": "D3",
    "notion": "IA générative & Gemini",
    "q": "Quelle est la différence fondamentale entre l'IA prédictive traditionnelle et l'IA générative (GenAI) ?",
    "options": [
      "Il n'y a aucune différence technique ou fonctionnelle.",
      "L'IA générative ne fonctionne que sur des chiffres et jamais sur du texte.",
      "L'IA prédictive nécessite obligatoirement des prompts textuels.",
      "L'IA prédictive classe ou prédit une valeur à partir de données existantes, tandis que l'IA générative crée du contenu nouveau (texte, code, images, audio)."
    ],
    "answer": 3,
    "explanation": "L'IA générative (comme Gemini ou Imagen) produit des contenus originaux à partir de modèles de fondation, là où le ML classique prédit des scores, catégories ou tendances."
  },
  {
    "id": 69,
    "domain": "D3",
    "notion": "IA responsable & Confidentialité",
    "q": "Une entreprise s'inquiète de la confidentialité de ses données lorsqu'elle utilise les modèles Gemini sur Vertex AI. Quelle garantie Google Cloud offre-t-il aux clients professionnels ?",
    "options": [
      "Les données et prompts des clients restent leur propriété et ne sont jamais utilisés pour entraîner les modèles de fondation partagés de Google sans autorisation.",
      "Google revend les prompts à des partenaires publicitaires.",
      "Les données des clients sont publiées publiquement pour améliorer la recherche web.",
      "Les données sont conservées en clair sur des serveurs publics."
    ],
    "answer": 0,
    "explanation": "Sur Google Cloud (Vertex AI), les données clients sont isolées, chiffrées et ne servent jamais à entraîner les modèles génératifs globaux de Google."
  },
  {
    "id": 70,
    "domain": "D3",
    "notion": "API IA pré-entraînées",
    "q": "Un site d'information souhaite analyser automatiquement les commentaires de ses lecteurs pour détecter s'ils expriment un sentiment positif, négatif ou neutre et identifier les personnes ou lieux cités. Quelle API utiliser ?",
    "options": [
      "Cloud Speech-to-Text API",
      "Cloud Natural Language API",
      "Cloud Vision API",
      "Cloud Bigtable"
    ],
    "answer": 1,
    "explanation": "Cloud Natural Language API analyse la structure et le sens d'un texte : analyse des sentiments, extraction d'entités et classification de contenu."
  },
  {
    "id": 71,
    "domain": "D3",
    "notion": "API IA pré-entraînées",
    "q": "Une plateforme vidéo veut générer automatiquement des sous-titres synchronisés à partir de la piste audio de ses conférences enregistrées. Quel service d'IA pré-entraîné utiliser ?",
    "options": [
      "Cloud Vision API",
      "Cloud Text-to-Speech API",
      "BigQuery Omni",
      "Cloud Speech-to-Text API"
    ],
    "answer": 3,
    "explanation": "Cloud Speech-to-Text convertit la parole audio en texte écrit avec reconnaissance de multiples langues et locuteurs."
  },
  {
    "id": 72,
    "domain": "D3",
    "notion": "API IA pré-entraînées",
    "q": "Un site e-commerce veut empêcher la publication automatique de photos inappropriées téléversées par les vendeurs tiers et détecter les logos présents sur les images. Quel service choisir ?",
    "options": [
      "Cloud Natural Language API",
      "Cloud Router",
      "Cloud Vision API",
      "Cloud SQL"
    ],
    "answer": 2,
    "explanation": "Cloud Vision API analyse le contenu des images : détection d'objets, modération SafeSearch, reconnaissance optique de caractères (OCR) et détection de logos."
  },
  {
    "id": 73,
    "domain": "D3",
    "notion": "IA générative & Gemini",
    "q": "Qu'est-ce qu'une « hallucination » dans le contexte d'un grand modèle de langage (LLM) ?",
    "options": [
      "Une attaque réseau par déni de service.",
      "Une compression automatique d'image.",
      "Une réponse générée avec assurance par le modèle mais factuellement fausse ou inventée.",
      "Une panne matérielle d'un processeur GPU."
    ],
    "answer": 2,
    "explanation": "Une hallucination survient lorsqu'un LLM génère une information plausible en apparence mais inexacte. Le Grounding (ancrage sur des données fiables) permet de la réduire fortement."
  },
  {
    "id": 74,
    "domain": "D3",
    "notion": "Fondamentaux ML & Matériel (TPU)",
    "q": "Pourquoi la qualité des données d'entraînement est-elle déterminante pour la réussite d'un projet de Machine Learning ?",
    "options": [
      "Parce que la qualité des données n'a aucun impact sur les algorithmes modernes.",
      "Parce que des données biaisées, incomplètes ou erronées produisent des prédictions inexactes ou injustes (« Garbage in, garbage out »).",
      "Parce que Google Cloud refuse tout fichier contenant des valeurs nulles.",
      "Parce que le Machine Learning ne peut traiter que des fichiers de moins de 100 lignes."
    ],
    "answer": 1,
    "explanation": "La performance et l'équité d'un modèle ML dépendent directement de la représentativité, de la propreté et de la fraîcheur des données utilisées pour l'entraîner."
  },
  {
    "id": 75,
    "domain": "D3",
    "notion": "Solutions IA métier (Document AI, CCAI, Search)",
    "q": "Une entreprise veut déployer un moteur de recherche interne sémantique permettant à ses employés d'interroger des milliers de PDF, sites intranet et bases de données en langage naturel. Quelle solution Google Cloud est conçue pour cela ?",
    "options": [
      "Cloud Armor",
      "Vertex AI Search (anciennement Enterprise Search)",
      "Cloud VPN",
      "Filestore"
    ],
    "answer": 1,
    "explanation": "Vertex AI Search permet de créer rapidement des moteurs de recherche d'entreprise multimodaux et conversationnels ancrés sur les données internes."
  },
  {
    "id": 76,
    "domain": "D3",
    "notion": "IA responsable & Confidentialité",
    "q": "Dans la démarche d'IA responsable (Responsible AI) de Google, quel principe vise à éviter qu'un modèle de recrutement ou d'octroi de crédit ne pénalise injustement certains groupes de personnes ?",
    "options": [
      "La suppression de toute supervision humaine.",
      "L'archivage sur bande magnétique.",
      "L'augmentation maximale de la latence.",
      "L'équité et la réduction des biais (Fairness)."
    ],
    "answer": 3,
    "explanation": "Les principes d'IA responsable de Google imposent d'évaluer et d'atténuer les biais algorithmiques afin d'assurer l'équité, la transparence et la sécurité."
  },
  {
    "id": 77,
    "domain": "D3",
    "notion": "Vertex AI & MLOps",
    "q": "Quel est le rôle principal des pratiques MLOps sur Vertex AI ?",
    "options": [
      "Remplacer les bases de données relationnelles par des fichiers texte.",
      "Configurer les pare-feu réseau VPC.",
      "Gérer uniquement la facturation des licences bureautiques.",
      "Automatiser le déploiement, la surveillance de la dérive (drift) et le ré-entraînement continu des modèles ML en production."
    ],
    "answer": 3,
    "explanation": "MLOps applique les principes DevOps au Machine Learning pour industrialiser le cycle de vie des modèles et détecter la baisse de performance dans le temps."
  },
  {
    "id": 78,
    "domain": "D3",
    "notion": "Solutions IA métier (Document AI, CCAI, Search)",
    "q": "Une chaîne de supermarchés souhaite optimiser la présentation de ses produits en ligne et proposer des recommandations personnalisées en temps réel selon l'historique de navigation des clients. Quelle solution Google Cloud est dédiée à ce cas ?",
    "options": [
      "Cloud HSM",
      "Cloud NAT",
      "Transfer Appliance",
      "Vertex AI Search for Retail (Recommendations AI)"
    ],
    "answer": 3,
    "explanation": "Vertex AI Search for Retail fournit des modèles de recherche et de recommandation produits optimisés pour le commerce de détail."
  },
  {
    "id": 79,
    "domain": "D3",
    "notion": "IA générative & Gemini",
    "q": "Quelle est la caractéristique principale de la famille de modèles Gemini de Google ?",
    "options": [
      "Ce sont des modèles nativement multimodaux capables de comprendre et combiner texte, code, images, audio et vidéo.",
      "Ils fonctionnent uniquement hors ligne sur clé USB.",
      "Ils ne peuvent traiter que du code SQL.",
      "Ils remplacent les réseaux de fibre optique."
    ],
    "answer": 0,
    "explanation": "Gemini est conçu dès l'origine comme un modèle multimodal capable de raisonner simultanément sur différents formats d'information."
  },
  {
    "id": 80,
    "domain": "D3",
    "notion": "IA générative & Gemini",
    "q": "Une entreprise souhaite personnaliser le style et le format de réponse d'un modèle Gemini sur une tâche métier très spécifique sans ré-entraîner tout le modèle depuis zéro. Quelle technique utilise-t-elle ?",
    "options": [
      "La création d'un tunnel VPN.",
      "Le réglage fin (Fine-tuning / Supervised Tuning) sur Vertex AI.",
      "La compression ZIP des données.",
      "Le formatage des disques durs."
    ],
    "answer": 1,
    "explanation": "Le Supervised Fine-Tuning adapte un modèle de fondation existant à l'aide d'un jeu d'exemples propres au domaine de l'entreprise."
  },
  {
    "id": 81,
    "domain": "D3",
    "notion": "IA générative & Gemini",
    "q": "Un éditeur logiciel souhaite intégrer un assistant IA directement dans son environnement de développement pour aider ses ingénieurs à écrire, expliquer et corriger du code plus rapidement. Quel produit Google répond à ce besoin ?",
    "options": [
      "Cloud Spanner",
      "Gemini Code Assist",
      "Cloud Armor",
      "Cloud Storage Coldline"
    ],
    "answer": 1,
    "explanation": "Gemini Code Assist fournit une assistance au développement propulsée par l'IA dans les IDE et sur Google Cloud."
  },
  {
    "id": 82,
    "domain": "D3",
    "notion": "Fondamentaux ML & Matériel (TPU)",
    "q": "Quelle est la différence entre l'entraînement (Training) et l'inférence (Inference) d'un modèle d'IA ?",
    "options": [
      "L'entraînement consiste à apprendre à partir de données historiques, tandis que l'inférence consiste à utiliser le modèle entraîné pour faire des prédictions sur de nouvelles données.",
      "L'entraînement s'effectue uniquement sur le smartphone de l'utilisateur final.",
      "L'inférence précède toujours la collecte des données.",
      "Ce sont deux synonymes désignant la sauvegarde des données."
    ],
    "answer": 0,
    "explanation": "On entraîne d'abord un modèle sur des données passées (Training), puis on le déploie en production pour générer des prédictions ou réponses (Inference)."
  },
  {
    "id": 83,
    "domain": "D3",
    "notion": "API IA pré-entraînées",
    "q": "Une entreprise veut classer automatiquement des milliers de vidéos publiées sur sa plateforme et détecter les changements de scène ou les objets présents dans chaque séquence. Quel service utiliser ?",
    "options": [
      "Cloud Video Intelligence API",
      "Cloud SQL",
      "Cloud Translation API",
      "Memorystore"
    ],
    "answer": 0,
    "explanation": "Cloud Video Intelligence API analyse les fichiers vidéo pour reconnaître les objets, les scènes, le texte à l'écran et modérer les contenus."
  },
  {
    "id": 84,
    "domain": "D3",
    "notion": "Vertex AI & MLOps",
    "q": "Dans Vertex AI, à quoi sert le « Model Registry » ?",
    "options": [
      "À stocker les factures fournisseurs au format PDF.",
      "À gérer les mots de passe Wi-Fi des bureaux.",
      "À centraliser, versionner et gérer le cycle de vie des modèles entraînés avant leur déploiement en production.",
      "À enregistrer les noms de domaine Internet."
    ],
    "answer": 2,
    "explanation": "Vertex AI Model Registry offre un référentiel central permettant de suivre les différentes versions d'un modèle et de les déployer sur des endpoints."
  },
  {
    "id": 85,
    "domain": "D3",
    "notion": "IA responsable & Confidentialité",
    "q": "Une banque souhaite expliquer clairement à un client et au régulateur pourquoi son modèle de scoring a refusé une demande de prêt. Quelle fonctionnalité de Vertex AI répond à cette exigence de transparence ?",
    "options": [
      "Cloud Scheduler",
      "Filestore",
      "Vertex Explainable AI (XAI)",
      "Cloud CDN"
    ],
    "answer": 2,
    "explanation": "Vertex Explainable AI quantifie la contribution de chaque variable dans la prédiction d'un modèle afin de rendre les décisions compréhensibles et auditables."
  },
  {
    "id": 86,
    "domain": "D3",
    "notion": "Vertex AI & MLOps",
    "q": "Quel niveau de personnalisation offre la pyramide d'adoption de l'IA sur Google Cloud, du plus simple au plus avancé ?",
    "options": [
      "1. Conception de puces TPU → 2. Écriture d'un OS → 3. API pré-entraînées.",
      "1. Entraînement personnalisé → 2. Cloud Shell → 3. Google Meet.",
      "1. API pré-entraînées → 2. BigQuery ML → 3. AutoML → 4. Entraînement personnalisé sur Vertex AI.",
      "1. Cloud Storage Archive → 2. Google Docs → 3. Cloud VPN."
    ],
    "answer": 2,
    "explanation": "Google Cloud propose une approche progressive permettant de démarrer avec des API prêtes à l'emploi, puis d'aller vers BQML, AutoML ou le code sur mesure sur Vertex AI."
  },
  {
    "id": 87,
    "domain": "D3",
    "notion": "IA générative & Gemini",
    "q": "Une équipe marketing souhaite générer des visuels publicitaires originaux haute définition à partir de descriptions textuelles. Quel modèle disponible dans Vertex AI Model Garden est spécialisé dans la génération d'images ?",
    "options": [
      "Cloud Spanner",
      "Imagen",
      "Bigtable",
      "Dataflow"
    ],
    "answer": 1,
    "explanation": "Imagen est le modèle de génération et d'édition d'images de haute qualité de Google disponible sur Vertex AI."
  },
  {
    "id": 88,
    "domain": "D3",
    "notion": "Vertex AI & MLOps",
    "q": "Pourquoi une entreprise utilise-t-elle un « Feature Store » dans Vertex AI ?",
    "options": [
      "Pour vendre des applications mobiles au grand public.",
      "Pour configurer les règles de routage BGP.",
      "Pour sauvegarder les boîtes mail Google Workspace.",
      "Pour centraliser, partager et réutiliser des variables explicatives (features) cohérentes entre l'entraînement et la prédiction en temps réel."
    ],
    "answer": 3,
    "explanation": "Vertex AI Feature Store évite la duplication des calculs de variables ML et garantit la cohérence entre entraînement et inférence."
  },
  {
    "id": 89,
    "domain": "D3",
    "notion": "IA responsable & Confidentialité",
    "q": "Une entreprise du secteur médical souhaite déployer un assistant IA mais doit impérativement maintenir une validation humaine avant toute décision clinique. Quel principe d'IA responsable cela illustre-t-il ?",
    "options": [
      "La réduction de la sécurité réseau.",
      "La suppression de la traçabilité.",
      "La supervision humaine (Human-in-the-loop) et la responsabilité.",
      "L'automatisation totale sans contrôle."
    ],
    "answer": 2,
    "explanation": "Dans les domaines critiques (santé, finance, justice), l'IA assiste la décision tout en maintenant l'humain dans la boucle de validation."
  },
  {
    "id": 90,
    "domain": "D3",
    "notion": "Vertex AI & MLOps",
    "q": "À quoi sert « Vertex AI Model Garden » ?",
    "options": [
      "À surveiller la consommation électrique des bâtiments.",
      "À explorer, tester et déployer une vaste bibliothèque de modèles de fondation Google (Gemini, Imagen), open source (Gemma, Llama) et tiers.",
      "À gérer les congés des employés.",
      "À héberger des sites web statiques HTML."
    ],
    "answer": 1,
    "explanation": "Vertex AI Model Garden est le catalogue unifié permettant d'accéder aux modèles propriétaires de Google ainsi qu'aux principaux modèles ouverts et partenaires."
  }
];
