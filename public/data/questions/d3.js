/**
 * Domaine 3 - Innover avec l'intelligence artificielle de Google Cloud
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
      "Entraîner un modèle de langage personnalisé sur Cloud TPU avec Vertex AI.",
      "Déployer un pipeline Dataflow pour traduire les textes par règles fixes.",
      "Construire un modèle Seq2Seq avec TensorFlow et Vertex AI Custom Training.",
      "Intégrer l'API pré-entraînée Cloud Translation API directement."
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
      "Cloud Vision API pré-entraînée standard",
      "Vertex AI Custom Training avec TensorFlow",
      "Vertex AI AutoML pour modèles sur mesure",
      "BigQuery ML avec requêtes SQL analytiques"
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
      "Vertex AI comme plateforme ML unifiée",
      "BigQuery ML et Dataflow pour pipelines SQL",
      "Cloud Run avec Cloud Build et Artifact Registry",
      "Cloud Composer avec Compute Engine managé"
    ],
    "answer": 0,
    "explanation": "Vertex AI est la plateforme unifiée d'IA et de Machine Learning de Google Cloud couvrant la préparation des données, l'entraînement personnalisé, le déploiement et le suivi MLOps."
  },
  {
    "id": 64,
    "domain": "D3",
    "notion": "IA générative & Gemini",
    "q": "Une banque souhaite déployer un assistant virtuel basé sur Gemini qui répond aux questions des conseillers en s'appuyant strictement sur ses procédures internes à jour afin d'éviter les hallucinations. Quelle technique utiliser ?",
    "options": [
      "Le Grounding avec RAG sur Vertex AI ancré sur les documents",
      "L'augmentation de la température de génération du modèle Gemini",
      "La mise en cache statique des réponses dans Memorystore",
      "Le pré-entraînement complet d'un LLM sur Cloud TPU"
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
      "GPU généraliste pour calcul parallèle (Graphics Processing Unit)",
      "TPU conçu par Google pour l'IA (Tensor Processing Unit)",
      "CPU serveur multi-cœurs (Central Processing Unit)",
      "DPU réseau pour accélération VPC (Data Processing Unit)"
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
      "Cloud Natural Language API pour texte brut",
      "Cloud Vision API pour détection d'objets",
      "Document AI pour extraction structurée",
      "Cloud Storage avec BigQuery Data Transfer"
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
      "Cloud Speech-to-Text API et Cloud Translation API",
      "Vertex AI Feature Store avec API Natural Language (NLP)",
      "Contact Center AI (CCAI) avec agents virtuels Dialogflow",
      "Cloud Pub/Sub avec Dataflow et Cloud Run functions"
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
      "L'IA prédictive nécessite des modèles de fondation multimodaux, tandis que l'IA générative n'utilise que des arbres de décision simples.",
      "L'IA prédictive fonctionne uniquement sur des données non structurées, alors que l'IA générative se limite aux séries temporelles.",
      "L'IA prédictive remplace automatiquement les bases SQL, tandis que l'IA générative gère uniquement le chiffrement des données cloud.",
      "L'IA prédictive classe ou prédit une valeur existante, tandis que l'IA générative crée du contenu inédit comme du texte ou des images."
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
      "Les données clients restent leur propriété et ne servent jamais à entraîner les modèles partagés de Google.",
      "Les prompts sont conservés dans les modèles publics afin d'améliorer continuellement Gemini pour tous les clients.",
      "Les données doivent être anonymisées manuellement car Vertex AI les partage avec des partenaires tiers.",
      "Le chiffrement s'applique uniquement au stockage Cloud Storage mais jamais aux appels d'API Gemini."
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
      "Cloud Speech-to-Text API pour flux audio",
      "Cloud Natural Language API pour le texte",
      "Cloud Translation API pour la traduction",
      "Cloud Video Intelligence API pour les vidéos"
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
      "Cloud Vision API pour extraction visuelle",
      "Cloud Text-to-Speech API pour synthèse vocale",
      "Cloud Natural Language API pour syntaxe",
      "Cloud Speech-to-Text API pour audio"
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
      "Cloud Translation API",
      "Cloud Vision API pour images",
      "Cloud Speech-to-Text API"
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
      "Un blocage de sécurité qui interrompt la génération lorsque le prompt dépasse les tokens.",
      "Une latence réseau excessive causée par le chargement simultané de plusieurs modèles.",
      "Une réponse générée avec assurance par le modèle mais factuellement fausse ou inventée.",
      "Une erreur de syntaxe JSON empêchant l'API Gemini de renvoyer une sortie structurée."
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
      "Parce que Google Cloud bloque automatiquement l'entraînement si des valeurs nulles existent.",
      "Parce que des données biaisées, incomplètes ou erronées produisent des prédictions inexactes.",
      "Parce que les algorithmes modernes corrigent d'eux-mêmes tous les biais des jeux bruts.",
      "Parce que des données propres évitent de déployer le modèle sur des endpoints Cloud."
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
      "Cloud Natural Language API avec BigQuery",
      "Vertex AI Search pour l'entreprise",
      "Cloud Vision API avec Cloud Storage",
      "Document AI couplé à Cloud SQL managé"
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
      "La confidentialité des clés réseau",
      "L'optimisation des coûts de calcul",
      "La latence minimale en production",
      "L'équité et l'atténuation des biais IA"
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
      "Remplacer les modèles pré-entraînés par des requêtes SQL manuelles dans BigQuery.",
      "Gérer la réplication des bases Cloud SQL et la configuration des pare-feu VPC.",
      "Convertir automatiquement les applications monolithiques en conteneurs Cloud Run.",
      "Automatiser le déploiement, le suivi de la dérive et le ré-entraînement continu."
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
      "BigQuery ML pour segmentation batch (SQL)",
      "Cloud Natural Language API pour avis (NLP)",
      "Document AI pour fiches produits (OCR)",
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
      "Des modèles nativement multimodaux traitant texte, code, images, audio et vidéo.",
      "Des modèles exclusivement textuels conçus uniquement pour les requêtes SQL.",
      "Des puces matérielles spécialisées pour accélérer les calculs de réseaux locaux.",
      "Des outils d'extraction OCR limités aux factures scannées au format PDF."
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
      "Le pré-entraînement complet sur Cloud TPU",
      "Le réglage fin supervisé sur Vertex AI",
      "La réplication dans Cloud Spanner",
      "L'indexation des logs dans Cloud Logging"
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
      "Cloud Source Repositories",
      "Gemini Code Assist",
      "Artifact Registry privé",
      "Cloud Deploy continu"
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
      "L'entraînement apprend sur des données passées ; l'inférence produit des prédictions sur de nouvelles données.",
      "L'entraînement sert uniquement à nettoyer les tables ; l'inférence sauvegarde le modèle sur Cloud Storage.",
      "L'inférence optimise les poids du réseau de neurones ; l'entraînement sert uniquement en production.",
      "Les deux étapes désignent le transfert de fichiers bruts entre BigQuery et Vertex AI Feature Store."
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
      "Cloud Natural Language API",
      "Cloud Vision API pour images",
      "Vertex AI Feature Store Cloud"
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
      "À exécuter des requêtes SQL analytiques directement sur des fichiers dans Cloud Storage.",
      "À stocker les clés de chiffrement gérées par le client et les certificats SSL de l'entreprise.",
      "À centraliser, versionner et gérer le cycle de vie des modèles entraînés avant leur déploiement.",
      "À configurer automatiquement les règles de pare-feu et les tunnels VPN vers le datacenter local."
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
      "Vertex AI Model Monitoring",
      "Vertex AI Feature Store",
      "Sensitive Data Protection",
      "Vertex Explainable AI"
    ],
    "answer": 3,
    "explanation": "Vertex Explainable AI quantifie la contribution de chaque variable dans la prédiction d'un modèle afin de rendre les décisions compréhensibles et auditables."
  },
  {
    "id": 86,
    "domain": "D3",
    "notion": "Vertex AI & MLOps",
    "q": "Quel niveau de personnalisation offre la pyramide d'adoption de l'IA sur Google Cloud, du plus simple au plus avancé ?",
    "options": [
      "1. API pré-entraînées -> 2. BigQuery ML -> 3. AutoML -> 4. Entraînement personnalisé.",
      "1. Cloud TPU personnalisé -> 2. BigQuery ML -> 3. Vertex AI AutoML -> 4. API pré-entraînées.",
      "1. BigQuery ML -> 2. API pré-entraînées -> 3. Cloud Run -> 4. Entraînement personnalisé.",
      "1. AutoML -> 2. API pré-entraînées -> 3. Entraînement personnalisé -> 4. BigQuery ML."
    ],
    "answer": 0,
    "explanation": "Google Cloud propose une approche progressive permettant de démarrer avec des API prêtes à l'emploi, puis d'aller vers BQML, AutoML ou le code sur mesure sur Vertex AI."
  },
  {
    "id": 87,
    "domain": "D3",
    "notion": "IA générative & Gemini",
    "q": "Une équipe marketing souhaite générer des visuels publicitaires originaux haute définition à partir de descriptions textuelles. Quel modèle disponible dans Vertex AI Model Garden est spécialisé dans la génération d'images ?",
    "options": [
      "Chirp pour audio",
      "Imagen pour images",
      "Codey pour code source",
      "Gemma pour texte léger"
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
      "À stocker les modèles entraînés et gérer leurs versions avant mise en production.",
      "À orchestrer les étapes de nettoyage et de déploiement dans un pipeline CI/CD.",
      "À évaluer l'impact de chaque variable sur les prédictions pour l'explicabilité.",
      "À centraliser et réutiliser des variables ML cohérentes entre entraînement et inférence."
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
      "L'optimisation des coûts d'inférence sur Cloud TPU",
      "L'explicabilité mathématique par arbres de décision",
      "La supervision humaine et la responsabilité métier",
      "La confidentialité des données par chiffrement"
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
      "À centraliser et partager les variables explicatives pour les projets de l'équipe.",
      "À explorer, tester et déployer des modèles Google, open source et partenaires.",
      "À surveiller en continu la dérive statistique des prédictions en production.",
      "À exécuter des requêtes SQL d'entraînement directement dans BigQuery ML."
    ],
    "answer": 1,
    "explanation": "Vertex AI Model Garden est le catalogue unifié permettant d'accéder aux modèles propriétaires de Google ainsi qu'aux principaux modèles ouverts et partenaires."
  },
  {
    "id": 321,
    "domain": "D3",
    "notion": "IA générative & Gemini",
    "q": "Une rédaction de presse souhaite analyser en une seule requête une vidéo de conférence de 45 minutes, un rapport PDF de 120 pages et une capture audio d'interview afin d'en tirer une synthèse structurée. Quelle propriété de Gemini répond directement à ce besoin ?",
    "options": [
      "Son intégration native avec BigQuery ML pour requêtes SQL",
      "Son exécution exclusive sur des puces TPU dédiées en usine",
      "Son moteur de recherche vectorielle intégré sans stockage",
      "Sa multimodalité native et sa large fenêtre de contexte"
    ],
    "answer": 3,
    "explanation": "Les modèles Gemini sont nativement multimodaux (texte, image, audio, vidéo, code) et disposent d'une très grande fenêtre contextuelle permettant de croiser de longs documents hétérogènes."
  },
  {
    "id": 322,
    "domain": "D3",
    "notion": "IA agentique & Agent Platform",
    "q": "Une entreprise veut déployer des agents IA capables d'effectuer des recherches internes fiables dans ses documents (Drive, SharePoint, Jira) et de déclencher des actions métier autorisées pour chaque employé. Quelle solution Google Cloud répond à ce cas d'usage ?",
    "options": [
      "Document AI avec Cloud Storage",
      "Cloud Natural Language API avec BigQuery",
      "Vertex AI Feature Store et Model Registry",
      "Google Agentspace et Vertex AI Agent Builder"
    ],
    "answer": 3,
    "explanation": "Vertex AI Agent Builder et Google Agentspace permettent de bâtir et déployer des agents d'entreprise ancrés sur les données internes (RAG) et connectés aux workflows métier."
  },
  {
    "id": 323,
    "domain": "D3",
    "notion": "IA générative & Gemini",
    "q": "Une entreprise utilise Gemini pour répondre aux questions juridiques de ses juristes, mais constate parfois des réponses inventées. Quelle technique consiste à relier les réponses du modèle à un corpus de documents internes vérifiés en temps réel ?",
    "options": [
      "Le Grounding avec Retrieval-Augmented Generation",
      "Le réglage fin complet de tous les poids du modèle",
      "L'augmentation de la température de génération à 1,5",
      "Le Context Caching sans source documentaire"
    ],
    "answer": 0,
    "explanation": "Le Grounding / RAG injecte des extraits factuels vérifiés issus de la base documentaire de l'entreprise ou de Google Search dans le prompt pour fiabiliser et sourcer les réponses."
  },
  {
    "id": 324,
    "domain": "D3",
    "notion": "Fondamentaux ML & Matériel (TPU)",
    "q": "Quelle différence fondamentale sépare le Machine Learning supervisé du Machine Learning non supervisé ?",
    "options": [
      "Le ML supervisé découvre seul des groupes cachés ; le ML non supervisé utilise des étiquettes.",
      "Le ML supervisé fonctionne sans données ; le ML non supervisé exige des réponses connues.",
      "Le ML supervisé ne traite que les images ; le ML non supervisé traite uniquement le texte.",
      "Le ML supervisé apprend sur des exemples étiquetés ; le ML non supervisé trouve des motifs sans étiquettes."
    ],
    "answer": 3,
    "explanation": "En apprentissage supervisé, les données sont labellisées (ex. fraude / non fraude) ; en non supervisé (clustering, détection d'anomalies), l'algorithme regroupe sans étiquettes."
  },
  {
    "id": 325,
    "domain": "D3",
    "notion": "Fondamentaux ML & Matériel (TPU)",
    "q": "Un robot logistique dans un entrepôt apprend à optimiser ses trajets par essais successifs en recevant une récompense lorsqu'il évite les obstacles et gagne du temps. De quel type d'apprentissage s'agit-il ?",
    "options": [
      "La classification supervisée binaire",
      "La régression linéaire multivariée",
      "L'apprentissage par renforcement",
      "Le clustering hiérarchique non supervisé"
    ],
    "answer": 2,
    "explanation": "L'apprentissage par renforcement optimise une politique d'actions grâce à un système de récompenses et pénalités dans un environnement dynamique."
  },
  {
    "id": 326,
    "domain": "D3",
    "notion": "Fondamentaux ML & Matériel (TPU)",
    "q": "Quels deux types d'accélérateurs matériels spécialisés composent le cœur de calcul de l'AI Hypercomputer de Google Cloud pour entraîner et servir de grands modèles ?",
    "options": [
      "Les CPU x86 et les SSD NVMe locaux",
      "Les GPU NVIDIA et les TPU de Google",
      "Les FPGA réseau et les routeurs Cloud",
      "Les disques Persistents et les GPU AMD"
    ],
    "answer": 1,
    "explanation": "L'AI Hypercomputer combine des GPU et des TPU Google sur mesure avec une interconnexion réseau ultra-rapide et une pile logicielle optimisée."
  },
  {
    "id": 327,
    "domain": "D3",
    "notion": "Vertex AI & MLOps",
    "q": "Une équipe d'analystes dispose de 15 000 photos de toitures annotées « endommagée » ou « saine » mais ne compte aucun développeur expert PyTorch/TensorFlow. Quel outil de Vertex AI leur permet d'entraîner un modèle sur mesure facilement ?",
    "options": [
      "Vertex AI AutoML",
      "Vertex AI Custom Code",
      "Cloud Vision API standard",
      "BigQuery ML avec SQL"
    ],
    "answer": 0,
    "explanation": "AutoML sur Vertex AI automatise la sélection d'architecture, l'entraînement et l'optimisation de modèles sur mesure à partir de données tabulaires, images, textes ou vidéos."
  },
  {
    "id": 328,
    "domain": "D3",
    "notion": "BigQuery ML",
    "q": "Une équipe marketing souhaite prédire le risque de désabonnement (churn) de ses clients déjà stockés dans BigQuery, sans déplacer les données ni apprendre un nouveau langage que SQL. Quelle solution choisir ?",
    "options": [
      "BigQuery ML en SQL",
      "Vertex AI Custom Training",
      "Dataflow avec Apache Beam",
      "Dataproc avec Spark MLlib"
    ],
    "answer": 0,
    "explanation": "BigQuery ML permet de créer et évaluer des modèles ML (et même d'appeler Gemini) directement avec des requêtes SQL standard dans BigQuery."
  },
  {
    "id": 329,
    "domain": "D3",
    "notion": "API IA pré-entraînées",
    "q": "Une plateforme touristique veut détecter automatiquement des monuments célèbres et extraire le texte visible sur les photos publiées par les voyageurs sans entraîner de modèle. Quelle API utiliser ?",
    "options": [
      "Document AI",
      "Cloud Vision API",
      "Cloud Natural Language API",
      "Cloud Video Intelligence API"
    ],
    "answer": 1,
    "explanation": "Cloud Vision API fournit des modèles pré-entraînés pour la reconnaissance d'objets, monuments, visages, OCR (extraction de texte) et modération d'images."
  },
  {
    "id": 330,
    "domain": "D3",
    "notion": "API IA pré-entraînées",
    "q": "Une entreprise de média veut convertir ses podcasts audio en texte écrit avec horodatage et identification des différents intervenants. Quelle API Google Cloud convient ?",
    "options": [
      "Cloud Translation API",
      "Cloud Natural Language API",
      "Cloud Speech-to-Text API",
      "Cloud Video Intelligence API"
    ],
    "answer": 2,
    "explanation": "Speech-to-Text transcrit fidèlement l'audio en texte dans de nombreuses langues, avec diarisation (séparation des locuteurs) et horodatage."
  },
  {
    "id": 331,
    "domain": "D3",
    "notion": "API IA pré-entraînées",
    "q": "Une application d'accessibilité souhaite lire à voix haute avec une intonation naturelle les articles d'actualité pour des utilisateurs malvoyants. Quelle API utiliser ?",
    "options": [
      "Cloud Speech-to-Text API",
      "Cloud Text-to-Speech API",
      "Cloud Natural Language API",
      "Cloud Translation API"
    ],
    "answer": 1,
    "explanation": "Text-to-Speech synthétise du texte en parole naturelle dans plusieurs langues et voix neuronales."
  },
  {
    "id": 332,
    "domain": "D3",
    "notion": "API IA pré-entraînées",
    "q": "Un service client international reçoit des e-mails dans 25 langues et veut d'abord identifier la langue puis les traduire automatiquement vers la langue de chaque conseiller. Quelle API utiliser ?",
    "options": [
      "Cloud Natural Language API",
      "Cloud Speech-to-Text API",
      "Cloud Translation API",
      "Cloud Text-to-Speech API"
    ],
    "answer": 2,
    "explanation": "Cloud Translation API détecte automatiquement la langue source et traduit dynamiquement des textes et documents dans plus de cent langues."
  },
  {
    "id": 333,
    "domain": "D3",
    "notion": "API IA pré-entraînées",
    "q": "Une marque veut analyser 500 000 avis clients pour identifier automatiquement les entités mentionnées (produits, villes) et mesurer si le sentiment associé est positif ou négatif. Quelle API pré-entraînée choisir ?",
    "options": [
      "Cloud Natural Language API",
      "Cloud Translation API",
      "Cloud Speech-to-Text API",
      "Vertex AI Search"
    ],
    "answer": 0,
    "explanation": "Cloud Natural Language API analyse la syntaxe, extrait les entités nommées, classe les thèmes et évalue le sentiment d'un texte."
  },
  {
    "id": 334,
    "domain": "D3",
    "notion": "Solutions IA métier (Document AI, CCAI, Search)",
    "q": "Une compagnie d'assurance reçoit des milliers de constats d'accident scannés dont la mise en page varie et doit extraire automatiquement date, montant, immatriculation et signature au format JSON structuré. Quelle solution spécialisée utiliser ?",
    "options": [
      "Cloud Vision API",
      "Cloud Natural Language API",
      "Document AI spécialisé",
      "Vertex AI AutoML Vision"
    ],
    "answer": 2,
    "explanation": "Document AI utilise des processeurs spécialisés (factures, formulaires, pièces d'identité, contrats) pour extraire des données structurées fiables à partir de documents complexes."
  },
  {
    "id": 335,
    "domain": "D3",
    "notion": "Solutions IA métier (Document AI, CCAI, Search)",
    "q": "Un grand centre d'appels téléphoniques souhaite assister ses agents humains en direct pendant les appels (suggestions de réponses, résumé automatique post-appel et détection d'insatisfaction). Quelle suite métier Google Cloud répond à ce besoin ?",
    "options": [
      "Cloud Speech-to-Text API (transcription)",
      "Cloud Natural Language API (sentiment)",
      "Contact Center AI (Customer Engagement)",
      "Vertex AI Search (recherche interne)"
    ],
    "answer": 2,
    "explanation": "Contact Center AI combine agents virtuels, Agent Assist en temps réel et CCAI Insights pour moderniser l'expérience client des centres de contact."
  },
  {
    "id": 336,
    "domain": "D3",
    "notion": "Vertex AI & MLOps",
    "q": "Quelle est la principale différence d'effort d'ingénierie entre utiliser une API pré-entraînée (ex. Vision API), AutoML et un entraînement personnalisé sur Vertex AI ?",
    "options": [
      "API pré-entraînée exige du code PyTorch ; AutoML ne demande aucune donnée ; Custom Training est sans code.",
      "API pré-entraînée entraîne des TPU ; AutoML gère le stockage objet ; Custom Training sert uniquement au SQL.",
      "Les trois approches exigent le même volume de données annotées et la maîtrise complète de TensorFlow.",
      "API = prête à l'emploi ; AutoML = vos données sans coder l'algo ; Custom = contrôle total du code ML."
    ],
    "answer": 3,
    "explanation": "Ce spectre d'options permet d'ajuster le niveau de personnalisation selon les compétences internes et le caractère différenciant du cas d'usage."
  },
  {
    "id": 337,
    "domain": "D3",
    "notion": "Vertex AI & MLOps",
    "q": "Une entreprise souhaite tester et comparer facilement plusieurs modèles de fondation ouverts (Gemma, Llama, Mistral) et propriétaires (Gemini) depuis un catalogue unique avant de les déployer dans son VPC. Où se rend-elle ?",
    "options": [
      "Vertex AI Model Registry",
      "Vertex AI Feature Store",
      "Vertex AI Pipelines",
      "Vertex AI Model Garden"
    ],
    "answer": 3,
    "explanation": "Vertex AI Model Garden centralise plus de cent modèles propriétaires Google, modèles partenaires et modèles open source prêts à évaluer, ajuster et déployer."
  },
  {
    "id": 338,
    "domain": "D3",
    "notion": "Vertex AI & MLOps",
    "q": "Un modèle de scoring de crédit mis en production il y a un an devient soudainement beaucoup moins précis car les habitudes économiques des ménages ont changé. Comment s'appelle ce phénomène surveillé par Vertex AI Model Monitoring ?",
    "options": [
      "La dérive des données et du modèle (Data Drift)",
      "Le surapprentissage initial (Overfitting)",
      "Le déséquilibre d'entraînement (Training Skew)",
      "La latence d'inférence (Serving Latency)"
    ],
    "answer": 0,
    "explanation": "Le Data/Prediction Drift survient lorsque les données réelles en production s'écartent de celles d'entraînement ; Vertex AI Model Monitoring alerte pour déclencher un réentraînement."
  },
  {
    "id": 339,
    "domain": "D3",
    "notion": "IA générative & Gemini",
    "q": "Quelle différence existe-t-il entre le « Prompt Engineering », le « RAG » et le « Fine-tuning » pour adapter un LLM d'entreprise ?",
    "options": [
      "Prompt = guider par instructions ; RAG = faits à la volée ; Fine-tuning = ajuster les poids.",
      "Prompt = modifier les TPU ; RAG = réentraîner tous les poids ; Fine-tuning = rédiger une consigne système.",
      "Prompt = compresser les vecteurs ; RAG = figer le modèle ; Fine-tuning = connecter une base de recherche.",
      "Prompt = créer des embeddings ; RAG = supprimer le contexte ; Fine-tuning = bloquer la fenêtre contextuelle."
    ],
    "answer": 0,
    "explanation": "On commence généralement par le Prompt Engineering (rapide), on ajoute le RAG pour des faits récents/privés, et on réserve le tuning aux styles, formats ou domaines très spécifiques."
  },
  {
    "id": 340,
    "domain": "D3",
    "notion": "IA responsable & Confidentialité",
    "q": "Lorsqu'une entreprise appelle les modèles Gemini via Vertex AI sur Google Cloud, comment Google traite-t-il les prompts et données envoyés par l'entreprise ?",
    "options": [
      "Les prompts des clients sont partagés anonymement pour pré-entraîner les futurs modèles publics.",
      "Les données clients ne servent jamais à entraîner les modèles partagés sans accord explicite.",
      "Les données envoyées via l'API sont conservées en clair pendant 90 jours pour audit public.",
      "Le client cède les droits de propriété intellectuelle sur les sorties générées par Gemini."
    ],
    "answer": 1,
    "explanation": "Google Cloud s'engage contractuellement à ce que les prompts, données et modèles ajustés des clients sur Vertex AI restent la propriété du client et n'entraînent pas les modèles de base."
  },
  {
    "id": 341,
    "domain": "D3",
    "notion": "IA responsable & Confidentialité",
    "q": "Une entreprise de recrutement souhaite utiliser un modèle IA pour présélectionner des CV, mais craint que des biais historiques n'écartent injustement certains profils. Quel pilier de l'IA responsable Google doit guider ce projet ?",
    "options": [
      "Optimisation des coûts et performance d'inférence (Efficiency)",
      "Confidentialité des données et chiffrement réseau (Privacy)",
      "Automatisation complète sans intervention humaine (Autonomy)",
      "Équité sans biais injustes et contrôle humain (Fairness)"
    ],
    "answer": 3,
    "explanation": "Les principes d'IA responsable de Google insistent sur la détection des biais, l'équité, la transparence, la sécurité et la supervision humaine pour les décisions sensibles."
  },
  {
    "id": 342,
    "domain": "D3",
    "notion": "IA responsable & Confidentialité",
    "q": "Qu'apporte « Vertex Explainable AI » dans des secteurs régulés comme la banque ou l'assurance ?",
    "options": [
      "Il masque automatiquement les données personnelles sensibles avant l'entraînement du modèle.",
      "Il réduit la latence réseau des endpoints lors des pics de trafic en production.",
      "Il remplace le contrôle humain par une validation automatique des prêts bancaires.",
      "Il mesure l'impact de chaque variable pour justifier une décision devant l'auditeur."
    ],
    "answer": 3,
    "explanation": "Explainable AI calcule l'attribution des caractéristiques (feature attributions) pour éviter l'effet « boîte noire » et expliquer pourquoi un modèle a pris telle décision."
  },
  {
    "id": 343,
    "domain": "D3",
    "notion": "IA générative & Gemini",
    "q": "Une entreprise veut synthétiser des rapports de réunions et générer des ébauches d'e-mails directement dans Gmail et Google Docs sans développer d'application sur mesure. Quel produit Google choisir ?",
    "options": [
      "Vertex AI Studio sur Cloud",
      "Gemini pour Google Workspace",
      "Gemini Code Assist pour IDE",
      "Google Agentspace pour recherche"
    ],
    "answer": 1,
    "explanation": "Gemini intégré à Google Workspace (SaaS) assiste directement les collaborateurs dans Gmail, Docs, Sheets, Slides et Meet."
  },
  {
    "id": 344,
    "domain": "D3",
    "notion": "Fondamentaux ML & Matériel (TPU)",
    "q": "Pourquoi dit-on qu'un « jeu de données propre et représentatif » est encore plus critique que le choix de l'algorithme en Machine Learning ?",
    "options": [
      "Car les modèles Vertex AI refusent d'exécuter tout entraînement sur des tables volumineuses.",
      "Car Google Cloud facture le temps TPU uniquement en fonction de la propreté des colonnes.",
      "Car des données erronées ou biaisées produisent systématiquement de mauvaises prédictions.",
      "Car un algorithme complexe corrige toujours automatiquement les erreurs de saisie passées."
    ],
    "answer": 2,
    "explanation": "La qualité, fraîcheur, complétude et représentativité des données conditionnent directement la précision et l'équité du modèle."
  },
  {
    "id": 345,
    "domain": "D3",
    "notion": "Fondamentaux ML & Matériel (TPU)",
    "q": "Dans le vocabulaire IA, quelle est la relation entre « Intelligence Artificielle », « Machine Learning », « Deep Learning » et « IA générative » ?",
    "options": [
      "L'IA englobe le ML, qui inclut le Deep Learning, dont l'IA générative est une branche.",
      "Le ML englobe l'IA, tandis que le Deep Learning est indépendant de l'IA générative.",
      "L'IA générative englobe tout le ML, et le Deep Learning est hors de l'IA.",
      "Ces quatre disciplines sont totalement séparées et utilisent des données distinctes."
    ],
    "answer": 0,
    "explanation": "Ces quatre notions forment des poupées russes : IA > Machine Learning > Deep Learning > IA générative."
  },
  {
    "id": 346,
    "domain": "D3",
    "notion": "Solutions IA métier (Document AI, CCAI, Search)",
    "q": "Un site e-commerce spécialisé en bricolage veut améliorer son moteur de recherche interne afin qu'un client tapant « outil pour poser du carrelage sans abîmer le sol » trouve exactement les bons produits. Quelle solution utiliser ?",
    "options": [
      "Cloud Natural Language API (analyse syntaxe)",
      "BigQuery ML avec requêtes (prédiction SQL)",
      "Document AI pour fiches PDF (extraction OCR)",
      "Vertex AI Search for commerce (Discovery AI)"
    ],
    "answer": 3,
    "explanation": "Vertex AI Search (et sa déclinaison Retail / Commerce) apporte une recherche sémantique et des recommandations personnalisées de qualité Google sur les catalogues produits."
  },
  {
    "id": 347,
    "domain": "D3",
    "notion": "IA générative & Gemini",
    "q": "Un studio créatif veut générer et éditer des images marketing haute qualité à partir de descriptions textuelles (text-to-image, inpainting) sur Vertex AI. Quelle famille de modèles Google utiliser ?",
    "options": [
      "Gemini 2.5 Pro sur Vertex AI",
      "Document AI sur Google Cloud",
      "Imagen sur Vertex AI",
      "Chirp sur Vertex AI Audio"
    ],
    "answer": 2,
    "explanation": "Imagen (modèles texte-image) et Veo (modèles vidéo) sur Vertex AI sont spécialisés dans la génération et l'édition visuelle."
  },
  {
    "id": 348,
    "domain": "D3",
    "notion": "IA agentique & Agent Platform",
    "q": "Pourquoi l'accès à des outils externes via « Function Calling » (appel de fonctions/API) est-il essentiel pour un agent IA d'entreprise ?",
    "options": [
      "Il compresse la fenêtre de contexte pour diviser par dix le nombre de tokens facturés.",
      "Il permet à l'agent d'accéder aux données temps réel et d'agir via des API métier.",
      "Il réentraîne automatiquement les poids du modèle Gemini après chaque conversation.",
      "Il remplace le chiffrement TLS par une authentification anonyme des utilisateurs."
    ],
    "answer": 1,
    "explanation": "Le Function Calling relie le raisonnement du LLM à des API vérifiées pour récupérer des informations à jour et exécuter des actions concrètes."
  },
  {
    "id": 349,
    "domain": "D3",
    "notion": "Vertex AI & MLOps",
    "q": "Une entreprise entraîne un modèle complexe en plusieurs étapes reproductibles (préparation, entraînement, évaluation, déploiement conditionnel). Quel composant Vertex AI automatise ce workflow ?",
    "options": [
      "Vertex AI Model Registry",
      "Vertex AI Feature Store",
      "Vertex AI Pipelines",
      "Vertex AI Model Garden"
    ],
    "answer": 2,
    "explanation": "Vertex AI Pipelines orchestre de façon serverless et reproductible l'ensemble du cycle de vie ML (MLOps)."
  },
  {
    "id": 350,
    "domain": "D3",
    "notion": "Vertex AI & MLOps",
    "q": "Quelle différence existe-t-il entre « prédiction par lot » (Batch Prediction) et « prédiction en ligne » (Online Prediction) sur Vertex AI ?",
    "options": [
      "Online répond en temps réel à une requête ; Batch traite de gros volumes asynchrones.",
      "Batch répond en millisecondes ; Online s'exécute uniquement une fois par nuit.",
      "Online sert uniquement à l'entraînement ; Batch sert uniquement à nettoyer les tables.",
      "Batch fonctionne sans Vertex AI ; Online exige obligatoirement des TPU dédiés."
    ],
    "answer": 0,
    "explanation": "Le temps réel exige des endpoints Online à faible latence, tandis que les campagnes massives non urgentes gagnent à utiliser le mode Batch plus économique."
  },
  {
    "id": 351,
    "domain": "D3",
    "notion": "IA générative & Gemini",
    "q": "Une équipe veut automatiser la génération de code, les tests unitaires et la revue de pull requests dans ses environnements développeurs sur Google Cloud. Quel assistant utiliser ?",
    "options": [
      "Gemini pour Workspace",
      "Gemini Code Assist",
      "Vertex AI Agent Builder",
      "Cloud Build Pipelines"
    ],
    "answer": 1,
    "explanation": "Gemini Code Assist accompagne les développeurs dans leur IDE et sur Google Cloud pour écrire, expliquer, corriger et tester le code plus vite."
  },
  {
    "id": 352,
    "domain": "D3",
    "notion": "Fondamentaux ML & Matériel (TPU)",
    "q": "Une société e-commerce veut prédire un prix immobilier exact en euros (valeur numérique continue) à partir de la surface, du quartier et de l'année. Quel type de tâche ML supervisé correspond à ce besoin ?",
    "options": [
      "Classification",
      "Régression supervisée",
      "Apprentissage par renforcement",
      "Clustering non supervisé"
    ],
    "answer": 1,
    "explanation": "La régression prédit une valeur numérique continue (prix, chiffre d'affaires, température), tandis que la classification prédit une catégorie discrète."
  },
  {
    "id": 353,
    "domain": "D3",
    "notion": "Fondamentaux ML & Matériel (TPU)",
    "q": "Une messagerie souhaite trier automatiquement chaque e-mail entrant dans l'une des trois catégories « Important », « Facture » ou « Spam ». De quel type de tâche ML s'agit-il ?",
    "options": [
      "Régression linéaire",
      "Clustering non supervisé",
      "Classification supervisée",
      "Apprentissage par renforcement"
    ],
    "answer": 2,
    "explanation": "Attribuer une étiquette appartenant à un ensemble fini de catégories relève de la classification supervisée."
  },
  {
    "id": 354,
    "domain": "D3",
    "notion": "Fondamentaux ML & Matériel (TPU)",
    "q": "Un modèle ML obtient 99 % de précision sur ses données d'entraînement mais seulement 54 % sur de nouveaux clients jamais vus. De quel défaut classique souffre-t-il ?",
    "options": [
      "Sous-apprentissage (Underfitting)",
      "Surapprentissage (Overfitting)",
      "Dérive de concept (Data Drift)",
      "Dérive des données (Drift)"
    ],
    "answer": 1,
    "explanation": "L'overfitting survient lorsque le modèle mémorise le bruit des données d'entraînement au lieu d'apprendre des règles généralisables."
  },
  {
    "id": 355,
    "domain": "D3",
    "notion": "IA générative & Gemini",
    "q": "Que permet le « Context Caching » sur Vertex AI avec Gemini lorsque des milliers de requêtes réutilisent toujours le même très long manuel technique ou base de code de 500 000 tokens ?",
    "options": [
      "Supprimer les limites de sécurité pour accélérer les réponses du modèle Gemini.",
      "Réduire coût et latence en mettant en cache le contexte statique réutilisé.",
      "Convertir le manuel technique en une base relationnelle Cloud SQL.",
      "Ré-entraîner automatiquement les poids du modèle après chaque requête client."
    ],
    "answer": 1,
    "explanation": "Le Context Caching évite de recalculer et refacturer au plein tarif un même gros contexte statique répété sur de nombreux appels."
  },
  {
    "id": 356,
    "domain": "D3",
    "notion": "IA responsable & Confidentialité",
    "q": "Une entreprise diffuse du contenu généré par IA générative (images et textes) et souhaite pouvoir vérifier l'origine synthétique d'une image afin de lutter contre la désinformation. Quelle technologie Google aide à tatouer discrètement les médias générés ?",
    "options": [
      "Vertex Explainable AI pour audit des modèles",
      "Sensitive Data Protection pour masquage PII",
      "SynthID pour tatouage numérique invisible",
      "Model Armor contre les injections de prompt"
    ],
    "answer": 2,
    "explanation": "SynthID insère un filigrane numérique imperceptible à l'œil ou à l'oreille humaine dans les images, vidéos, audio ou textes générés par IA pour faciliter leur identification."
  },
  {
    "id": 357,
    "domain": "D3",
    "notion": "Solutions IA métier (Document AI, CCAI, Search)",
    "q": "Une entreprise de média stocke 100 000 vidéos et veut indexer automatiquement les plans, objets, logos et paroles pour retrouver instantanément n'importe quelle séquence. Quelle API pré-entraînée convient ?",
    "options": [
      "Cloud Video Intelligence API",
      "Cloud Natural Language API",
      "Cloud Speech-to-Text API",
      "Cloud Translation API"
    ],
    "answer": 0,
    "explanation": "Cloud Video Intelligence API analyse automatiquement les vidéos pour identifier objets, changements de scène, textes visibles et actions."
  },
  {
    "id": 358,
    "domain": "D3",
    "notion": "BigQuery ML",
    "q": "Comment une entreprise peut-elle combiner BigQuery et Gemini pour analyser en SQL des milliers de commentaires clients non structurés stockés dans une table BigQuery ?",
    "options": [
      "En exportant les tables vers Cloud Storage pour un script Python.",
      "En migrant l'entrepôt de données vers Cloud Spanner avant d'appeler Vertex AI.",
      "En configurant un cluster Dataproc Spark pour exécuter des requêtes en Java.",
      "En créant un modèle distant BigQuery ML relié à Gemini via ML.GENERATE_TEXT."
    ],
    "answer": 3,
    "explanation": "BigQuery ML s'intègre nativement avec Vertex AI pour invoquer Gemini directement depuis des requêtes SQL sur les tables de l'entrepôt."
  },
  {
    "id": 359,
    "domain": "D3",
    "notion": "Vertex AI & MLOps",
    "q": "Pourquoi dit-on que Vertex AI unifie l'écosystème IA de Google Cloud pour les équipes techniques ?",
    "options": [
      "Car elle combine stockage Cloud Storage, routage réseau Cloud CDN et pare-feu Cloud Armor.",
      "Car elle regroupe datasets, Feature Store, AutoML, Custom Training, Model Garden et MLOps.",
      "Car elle remplace BigQuery et Cloud SQL pour toutes les transactions OLTP.",
      "Car elle héberge uniquement des modèles tiers sans aucune intégration avec Gemini ou TPU."
    ],
    "answer": 1,
    "explanation": "Vertex AI fournit un environnement de bout en bout unifié couvrant ML prédictif classique, MLOps et IA générative / agentique."
  },
  {
    "id": 360,
    "domain": "D3",
    "notion": "IA générative & Gemini",
    "q": "Une entreprise veut déployer un modèle IA léger et peu coûteux directement sur des ordinateurs portables ou appareils mobiles avec possibilité de l'adapter librement. Quelle famille de modèles ouverts Google est conçue pour cela ?",
    "options": [
      "Gemini Ultra pour inférence Cloud TPU",
      "Imagen 3 pour génération visuelle",
      "Gemma comme modèle ouvert léger",
      "Vertex AI Search pour l'entreprise"
    ],
    "answer": 2,
    "explanation": "Gemma regroupe des modèles ouverts performants et compacts issus de la recherche Gemini, déployables sur poste local, edge ou Vertex AI."
  },
  {
    "id": 361,
    "domain": "D3",
    "notion": "IA agentique & Agent Platform",
    "q": "Lors de la conception d'un agent IA autonome en entreprise, pourquoi faut-il appliquer le principe du moindre privilège aux API qu'il peut appeler ?",
    "options": [
      "Limiter ses actions au périmètre de l'utilisateur et éviter toute opération destructive.",
      "Réduire la facture d'inférence en bloquant l'accès aux bases vectorielles internes.",
      "Empêcher l'agent de journaliser ses appels dans Cloud Logging et Cloud Trace.",
      "Forcer l'exécution locale des modèles de fondation sur les postes clients."
    ],
    "answer": 0,
    "explanation": "Un agent doté de droits excessifs pourrait modifier ou divulguer des données sensibles ; restreindre ses permissions au contexte utilisateur est une règle clé de sécurité agentique."
  },
  {
    "id": 362,
    "domain": "D3",
    "notion": "IA responsable & Confidentialité",
    "q": "Une banque veut bloquer automatiquement toute tentative d'injection de prompt (prompt injection) ou de fuite de données confidentielles dans les échanges avec ses modèles Gemini. Quel type de protection Google Cloud répond à ce besoin ?",
    "options": [
      "Model Armor et Sensitive Data Protection (DLP)",
      "Cloud Armor et Identity-Aware Proxy (IAP)",
      "Vertex Explainable AI et Model Registry (MLOps)",
      "Security Command Center et Cloud NAT (VPC)"
    ],
    "answer": 0,
    "explanation": "Model Armor et AI Protection sécurisent les prompts et réponses IA contre injections de prompt, contenus dangereux et fuites de données sensibles."
  },
  {
    "id": 363,
    "domain": "D3",
    "notion": "Solutions IA métier (Document AI, CCAI, Search)",
    "q": "Une collectivité locale souhaite que les citoyens puissent poser des questions sur des milliers de PDF municipaux publiés sur son site web et obtenir une réponse synthétique accompagnée de citations claires vers les documents sources. Quel produit utiliser ?",
    "options": [
      "Vertex AI Search",
      "Cloud Natural Language",
      "Vertex AI Feature Store",
      "Cloud Translation API"
    ],
    "answer": 0,
    "explanation": "Vertex AI Search indexe rapidement documents PDF, HTML et bases structurées pour offrir recherche sémantique et résumés générés avec citations fiables."
  },
  {
    "id": 364,
    "domain": "D3",
    "notion": "Fondamentaux ML & Matériel (TPU)",
    "q": "Quel avantage économique majeur apportent les modèles pré-entraînés par Google ou ouverts (Model Garden / API) par rapport à entraîner un grand modèle de zéro (from scratch) ?",
    "options": [
      "Supprimer tout coût d'inférence lors de l'appel aux API en production.",
      "Garantir que les données métier ne nécessitent plus aucune validation.",
      "Éliminer complètement le besoin de stockage objet et de gouvernance IAM.",
      "Éviter des mois de collecte et des coûts massifs de calcul GPU ou TPU."
    ],
    "answer": 3,
    "explanation": "Réutiliser ou adapter (RAG/tuning) un modèle de fondation existant est infiniment plus rapide et rentable que de pré-entraîner un LLM à partir de zéro."
  },
  {
    "id": 365,
    "domain": "D3",
    "notion": "IA générative & Gemini",
    "q": "Dans Vertex AI, quand une entreprise utilise un modèle Gemini « Flash » plutôt qu'un modèle « Pro », quel compromis recherche-t-elle généralement ?",
    "options": [
      "Un raisonnement maximal au détriment de la latence sur des tâches rares.",
      "Une exécution hors ligne exclusive sur appareils mobiles sans connexion API.",
      "Un apprentissage continu des poids sur chaque requête envoyée en production.",
      "Une latence plus faible et un coût réduit pour les tâches rapides à fort volume."
    ],
    "answer": 3,
    "explanation": "La gamme Flash privilégie rapidité et efficacité économique à grande échelle, tandis que Pro vise le raisonnement complexe approfondi."
  },
  {
    "id": 366,
    "domain": "D3",
    "notion": "Vertex AI & MLOps",
    "q": "Pourquoi est-il recommandé d'associer un « Feature Store » dans Vertex AI lorsque plusieurs équipes créent des modèles ML sur les mêmes clients ?",
    "options": [
      "Pour versionner les poids des modèles et gérer leurs endpoints.",
      "Pour partager des variables cohérentes entre entraînement et inférence.",
      "Pour annoter manuellement les images brutes avant de lancer AutoML Vision.",
      "Pour orchestrer l'exécution hebdomadaire des requêtes SQL dans BigQuery."
    ],
    "answer": 1,
    "explanation": "Vertex AI Feature Store centralise les features afin d'éviter la duplication d'efforts et d'éliminer le biais entre entraînement et production (training-serving skew)."
  },
  {
    "id": 367,
    "domain": "D3",
    "notion": "IA responsable & Confidentialité",
    "q": "Une clinique veut résumer des comptes rendus médicaux avec l'IA tout en anonymisant préalablement noms, numéros de sécurité sociale et adresses des patients. Quel service placer avant l'appel au LLM ?",
    "options": [
      "Vertex Explainable AI pour audit des poids (XAI)",
      "Cloud Key Management Service pour clés (CMEK)",
      "Sensitive Data Protection pour masquage (DLP)",
      "Identity-Aware Proxy pour filtrage (IAP)"
    ],
    "answer": 2,
    "explanation": "Sensitive Data Protection (Cloud DLP) identifie, classe et masque/désidentifie automatiquement les données sensibles avant qu'elles ne soient traitées ou stockées."
  },
  {
    "id": 368,
    "domain": "D3",
    "notion": "IA agentique & Agent Platform",
    "q": "Qu'est-ce qu'une « base de connaissances vectorielle » (Vector Search / Embeddings) dans un système d'IA générative d'entreprise ?",
    "options": [
      "Un index mathématique du sens des contenus pour retrouver les passages par similarité.",
      "Une table relationnelle indexant uniquement les mots-clés exacts des titres.",
      "Un cache mémoire Redis stockant les prompts complets sans recherche sémantique.",
      "Un entrepôt BigQuery destiné à exécuter des agrégations financières mensuelles."
    ],
    "answer": 0,
    "explanation": "Les embeddings transforment le sens sémantique en vecteurs ; la recherche vectorielle (Vertex AI Vector Search, AlloyDB, BigQuery) retrouve les passages pertinents pour le RAG."
  },
  {
    "id": 369,
    "domain": "D3",
    "notion": "Fondamentaux ML & Matériel (TPU)",
    "q": "Quel critère permet à un dirigeant de décider si un problème métier nécessite vraiment du Machine Learning plutôt que de simples règles « si... alors... » ?",
    "options": [
      "Des signaux complexes et des données non structurées impossibles à coder par règles fixes.",
      "Des calculs comptables déterministes dont les taux légaux tiennent en une formule fixe.",
      "L'absence totale de données historiques couplée à un besoin de réponse exactement figée.",
      "Une règle métier simple portant sur deux champs structurés sans aucune ambiguïté connue."
    ],
    "answer": 0,
    "explanation": "Un calcul déterministe simple (ex. taux de TVA) doit rester du code classique ; le ML brille lorsque la logique est complexe, probabiliste ou porte sur texte/image/voix/comportement."
  },
  {
    "id": 370,
    "domain": "D3",
    "notion": "IA générative & Gemini",
    "q": "Une société pharmaceutique veut exploiter Gemini pour explorer 10 millions d'articles scientifiques mais craint que le modèle ne cite des études inexistantes. Quel réglage et architecture limiteront ce risque au maximum ?",
    "options": [
      "Augmenter la température au maximum et supprimer toutes les instructions système du prompt.",
      "Effectuer un réglage fin supervisé sans fournir de documents lors de l'inférence.",
      "Ancrer via RAG sur le corpus validé, activer le Grounding et baisser la température.",
      "Utiliser le Context Caching seul tout en laissant le modèle répondre sans citations."
    ],
    "answer": 2,
    "explanation": "Ancrer le modèle sur un corpus vérifié (RAG/Grounding) et réduire la température (plus déterministe) minimise fortement les hallucinations et permet de vérifier chaque citation."
  },
  {
    "id": 371,
    "domain": "D3",
    "notion": "Solutions IA métier (Document AI, CCAI, Search)",
    "q": "Une entreprise industrielle veut inspecter visuellement des soudures sur chaîne de montage avec une latence quasi nulle en usine tout en gérant ses modèles depuis Google Cloud. Quelle approche privilégier ?",
    "options": [
      "Envoyer chaque image brute vers une région Cloud distante avant chaque soudure.",
      "Utiliser Document AI en mode batch asynchrone toutes les nuits sur Cloud Storage.",
      "Entraîner sur Vertex AI puis déployer en Edge près des caméras.",
      "Exécuter des requêtes BigQuery ML à la fin de chaque journée de production."
    ],
    "answer": 2,
    "explanation": "Vertex AI permet d'entraîner et exporter des modèles optimisés pour l'inférence locale/edge lorsque la latence industrielle ou la connectivité l'exigent."
  },
  {
    "id": 372,
    "domain": "D3",
    "notion": "Vertex AI & MLOps",
    "q": "Dans Vertex AI, pourquoi le suivi des versions de modèles et des jeux de données dans « Model Registry » et « Vertex ML Metadata » est-il essentiel ?",
    "options": [
      "Pour supprimer automatiquement les anciens jeux de données après chaque entraînement.",
      "Pour assurer la traçabilité, reproduire un entraînement et revenir en arrière vite.",
      "Pour exécuter les modèles directement dans le navigateur sans endpoint de production.",
      "Pour contourner les contrôles IAM lors du déploiement des modèles en environnement."
    ],
    "answer": 1,
    "explanation": "En MLOps, la gouvernance et la reproductibilité exigent de savoir quel code, quelles données et quels hyperparamètres ont produit chaque version en production."
  },
  {
    "id": 373,
    "domain": "D3",
    "notion": "API IA pré-entraînées",
    "q": "Une chaîne hôtelière reçoit des scans de passeports lors du check-in en ligne et souhaite remplir automatiquement nom, prénom et date d'expiration dans son système. Quelle solution Google Cloud est la plus directe ?",
    "options": [
      "Cloud Natural Language API (analyse entités)",
      "Cloud Video Intelligence API (flux vidéo)",
      "Vertex AI Feature Store (variables ML)",
      "Document AI (processeur pièces d'identité)"
    ],
    "answer": 3,
    "explanation": "Document AI propose des processeurs spécialisés prêts à l'emploi pour pièces d'identité, factures et formulaires sans développer d'OCR maison."
  },
  {
    "id": 374,
    "domain": "D3",
    "notion": "IA responsable & Confidentialité",
    "q": "Un service public veut expliquer les limites connues et le périmètre d'usage prévu d'un système d'IA déployé auprès des agents et usagers. Quelle pratique recommandée par Google répond à ce besoin de transparence ?",
    "options": [
      "Activer le Context Caching pour figer les prompts (Caching)",
      "Déployer un pare-feu de filtrage des requêtes (Model Armor)",
      "Publier une fiche modèle documentant usages et limites (Model Card)",
      "Mesurer la dérive statistique en production (Model Monitoring)"
    ],
    "answer": 2,
    "explanation": "Les Model Cards accompagnent les modèles responsables en documentant de façon claire leur usage prévu, leurs jeux d'évaluation et leurs limites."
  },
  {
    "id": 375,
    "domain": "D3",
    "notion": "IA générative & Gemini",
    "q": "Une entreprise de distribution souhaite générer automatiquement des fiches produits cohérentes (titre, 5 points clés, description SEO) dans plusieurs langues à partir des caractéristiques techniques brutes de ses fournisseurs. Quel type d'IA répond directement ?",
    "options": [
      "L'apprentissage par renforcement sur modèles tabulaires",
      "L'IA générative avec Gemini et sortie JSON",
      "La régression linéaire multivariée dans BigQuery ML",
      "Le clustering non supervisé sur des attributs bruts"
    ],
    "answer": 1,
    "explanation": "La génération et la réécriture structurée multilingue à partir d'attributs bruts est un cas d'usage phare et très rentable de l'IA générative."
  },
  {
    "id": 376,
    "domain": "D3",
    "notion": "IA agentique & Agent Platform",
    "q": "Comment Google Cloud décrit-il le passage de simples « copilotes IA » à des « workflows agentiques » ?",
    "options": [
      "Le copilote agit sans données ; le workflow agentique supprime tout contrôle.",
      "Le copilote assiste une tâche ; le workflow agentique enchaîne outils et validations.",
      "Les deux termes désignent un chatbot statique basé sur des règles simples.",
      "Le workflow agentique ne peut appeler aucune API métier ni consulter d'outils."
    ],
    "answer": 1,
    "explanation": "Les workflows agentiques orchestrent planification, mémoire, appels d'API et collaboration éventuelle entre plusieurs agents spécialisés sous contrôle humain."
  },
  {
    "id": 377,
    "domain": "D3",
    "notion": "BigQuery ML",
    "q": "Pourquoi BigQuery ML réduit-il le délai entre l'idée d'un modèle prédictif et sa mise en œuvre par rapport à un pipeline séparé ?",
    "options": [
      "Car il ignore la validation statistique avant mise en production.",
      "Car l'entraînement s'exécute directement là où résident les données.",
      "Car il déploie automatiquement chaque table vers des clusters Dataproc.",
      "Car il remplace les requêtes SQL par des réseaux de neurones pré-entraînés."
    ],
    "answer": 1,
    "explanation": "En amenant l'algorithme aux données dans BigQuery, on supprime les flux d'extraction complexes et on accélère considérablement l'itération."
  },
  {
    "id": 378,
    "domain": "D3",
    "notion": "Fondamentaux ML & Matériel (TPU)",
    "q": "Lorsqu'un modèle d'IA en entreprise donne des prédictions justes sur 98 % des factures mais se trompe sur 2 % de cas ambigus, quelle bonne pratique organisationnelle appliquer ?",
    "options": [
      "Automatiser 100 % des factures sans jamais vérifier les scores de confiance.",
      "Automatiser au-dessus d'un seuil de confiance et router les doutes à un humain.",
      "Supprimer les scores de confiance et réentraîner le modèle chaque heure.",
      "Abandonner le modèle ML pour revenir à une saisie entièrement manuelle."
    ],
    "answer": 1,
    "explanation": "Le routage par seuil de confiance (utilisé notamment dans Document AI et Vertex AI) combine automatisation massive et sécurité humaine sur les cas douteux."
  },
  {
    "id": 379,
    "domain": "D3",
    "notion": "IA responsable & Confidentialité",
    "q": "Une entreprise veut évaluer automatiquement si les réponses de son chatbot Gemini respectent ses critères de ton, d'exactitude et d'absence de toxicité avant chaque mise en production d'un nouveau prompt. Quel outil Vertex AI utiliser ?",
    "options": [
      "Vertex AI Feature Store",
      "Vertex AI Model Registry",
      "Vertex AI Evaluation",
      "Vertex AI Model Garden"
    ],
    "answer": 2,
    "explanation": "Vertex AI Evaluation permet de mesurer automatiquement la qualité, la fidélité au contexte (groundedness) et la sécurité des réponses d'IA générative sur des jeux de test."
  },
  {
    "id": 380,
    "domain": "D3",
    "notion": "API IA pré-entraînées",
    "q": "Dans quel scénario une entreprise doit-elle préférer les API IA pré-entraînées de Google Cloud (Vision, Translation, Speech) à un modèle entraîné sur mesure ?",
    "options": [
      "Pour un besoin générique rapide sans données annotées ni équipe ML dédiée.",
      "Pour un jargon industriel très spécifique disposant de milliers d'exemples.",
      "Uniquement lorsque l'entreprise souhaite concevoir des puces matérielles TPU.",
      "Uniquement si l'entreprise interdit tout appel réseau vers les API Cloud."
    ],
    "answer": 0,
    "explanation": "Les API pré-entraînées offrent le meilleur rapport rapidité/coût sur des tâches générales bien couvertes par les modèles Google."
  },
  {
    "id": 381,
    "domain": "D3",
    "notion": "Vertex AI & MLOps",
    "q": "Pourquoi dit-on que la mise en production d'un modèle ML ne représente qu'une petite partie du travail comparée à son cycle de vie complet (MLOps) ?",
    "options": [
      "Car il faut suivre la dérive, réentraîner, valider et redéployer en continu.",
      "Car les modèles Vertex AI expirent automatiquement après trente jours.",
      "Car chaque prédiction exige de réécrire entièrement le pipeline d'ingestion.",
      "Car le modèle ne peut pas traiter plus de mille requêtes sans redémarrage."
    ],
    "answer": 0,
    "explanation": "Le monde réel change sans cesse : le MLOps automatise la surveillance, les tests, le réentraînement et la gouvernance continue en production."
  },
  {
    "id": 382,
    "domain": "D3",
    "notion": "IA générative & Gemini",
    "q": "Une direction financière souhaite créer un prototype d'assistant IA en testant différents prompts et réglages (température, instructions système) dans une interface web sans écrire de code au départ. Quel espace dans Google Cloud utiliser ?",
    "options": [
      "Vertex AI Model Registry",
      "Vertex AI Pipelines",
      "Vertex AI Feature Store",
      "Vertex AI Studio"
    ],
    "answer": 3,
    "explanation": "Vertex AI Studio fournit une interface visuelle d'entreprise sécurisée pour concevoir, tester, comparer et ancrer des prompts Gemini avant export en code."
  },
  {
    "id": 383,
    "domain": "D3",
    "notion": "Fondamentaux ML & Matériel (TPU)",
    "q": "Comment appelle-t-on le coût et la consommation de calcul générés lorsqu'un modèle déjà entraîné répond aux demandes des utilisateurs finaux en production ?",
    "options": [
      "L'indexation vectorielle",
      "Le pré-entraînement brut",
      "Le réglage fin supervisé",
      "L'inférence du modèle"
    ],
    "answer": 3,
    "explanation": "Après l'entraînement (Training), phase ponctuelle ou périodique, chaque prédiction demandée en production constitue une inférence."
  },
  {
    "id": 384,
    "domain": "D3",
    "notion": "IA agentique & Agent Platform",
    "q": "Une grande entreprise utilise Google Workspace, Salesforce et ServiceNow et veut donner à ses collaborateurs un portail unique d'IA capable de chercher dans tous ces outils et d'y agir dans le respect des droits de chacun. Quelle solution cible ce besoin ?",
    "options": [
      "Vertex AI Model Registry",
      "Vertex AI Feature Store",
      "Cloud Natural Language",
      "Google Agentspace"
    ],
    "answer": 3,
    "explanation": "Google Agentspace réunit recherche d'entreprise multimodale, connecteurs métier et agents IA personnalisables dans un point d'entrée unifié et gouverné."
  },
  {
    "id": 385,
    "domain": "D3",
    "notion": "Solutions IA métier (Document AI, CCAI, Search)",
    "q": "Une administration fiscale reçoit 2 millions de déclarations PDF par an et constate de nombreuses erreurs dues à la saisie manuelle par les agents. Quel ROI concret apporte Document AI ?",
    "options": [
      "Remplacement intégral des agents humains et suppression des archives.",
      "Réduction des coûts grâce à la suppression de l'OCR et à la saisie manuelle.",
      "Délais et erreurs réduits, avec recentrage humain sur les cas complexes.",
      "Augmentation des coûts de saisie pour garantir une double lecture humaine."
    ],
    "answer": 2,
    "explanation": "L'automatisation documentaire diminue les coûts opérationnels et les erreurs manuelles tout en accélérant le service rendu à l'usager."
  },
  {
    "id": 386,
    "domain": "D3",
    "notion": "IA responsable & Confidentialité",
    "q": "Quel risque juridique et d'image court une entreprise si elle autorise ses employés à coller des secrets commerciaux ou données clients dans des outils d'IA générative grand public gratuits sans contrat entreprise ?",
    "options": [
      "Perte automatique du chiffrement CMEK dans tous les buckets Cloud Storage.",
      "Blocage des requêtes légitimes par Cloud Armor sur le réseau d'entreprise.",
      "Augmentation immédiate des coûts d'entraînement sur Vertex AI Model Garden.",
      "Exposition de données confidentielles et non-conformité réglementaire RGPD."
    ],
    "answer": 3,
    "explanation": "Lutter contre le « Shadow AI » implique de fournir aux employés des solutions IA d'entreprise sécurisées (Vertex AI, Workspace Gemini, Agentspace) garantissant la confidentialité des données."
  },
  {
    "id": 387,
    "domain": "D3",
    "notion": "Vertex AI & MLOps",
    "q": "Une entreprise e-commerce veut créer un chatbot spécialisé dans son catalogue de 40 000 références techniques très pointues. Quelle combinaison offre le meilleur équilibre coût / fraîcheur / fiabilité ?",
    "options": [
      "Un modèle Gemini ancré en RAG sur le catalogue via Vertex AI Search.",
      "Un pré-entraînement complet d'un LLM personnalisé chaque nuit sur TPU.",
      "Un réglage fin supervisé relancé à chaque modification de prix ou stock.",
      "Une base Cloud Spanner interrogée sans modèle de langage génératif."
    ],
    "answer": 0,
    "explanation": "Le RAG garde le catalogue à jour en temps réel (prix, stock) sans réentraîner le modèle à chaque changement."
  },
  {
    "id": 388,
    "domain": "D3",
    "notion": "Fondamentaux ML & Matériel (TPU)",
    "q": "Une entreprise industrielle veut segmenter automatiquement sa clientèle en groupes aux comportements d'achat similaires sans savoir à l'avance combien de groupes existent. Quelle technique ML utiliser ?",
    "options": [
      "Le clustering (non supervisé)",
      "La régression (supervisée)",
      "La classification (supervisée)",
      "Le renforcement (par récompense)"
    ],
    "answer": 0,
    "explanation": "Le clustering découvre naturellement des segments homogènes dans des données non étiquetées."
  },
  {
    "id": 389,
    "domain": "D3",
    "notion": "IA générative & Gemini",
    "q": "Qu'apporte la prise en charge des sorties structurées (Structured Outputs / JSON Schema) lorsqu'une application appelle l'API Gemini sur Vertex AI ?",
    "options": [
      "Supprimer toute latence d'inférence lors des appels API à grande échelle.",
      "Empêcher le modèle d'accéder aux outils externes via Function Calling.",
      "Garantir un format JSON strict directement exploitable par le code aval.",
      "Réduire automatiquement la taille de la fenêtre de contexte à 100 tokens."
    ],
    "answer": 2,
    "explanation": "Les sorties structurées garantissent un schéma JSON valide pour intégrer fiablement l'IA générative dans des workflows logiciels."
  },
  {
    "id": 390,
    "domain": "D3",
    "notion": "IA responsable & Confidentialité",
    "q": "Comment Google résume-t-il l'approche recommandée face aux décisions automatisées à fort impact (santé, justice, crédit, recrutement) ?",
    "options": [
      "Automatiser intégralement la décision sans contrôle ni journalisation.",
      "Entraîner sur des données synthétiques sans jamais évaluer les biais.",
      "Masquer le fonctionnement du modèle pour protéger la propriété technique.",
      "Maintenir une supervision humaine, tester la robustesse et l'explicabilité."
    ],
    "answer": 3,
    "explanation": "Les systèmes IA critiques doivent rester transparents, vérifiables, sûrs et soumis au contrôle humain."
  }
];
