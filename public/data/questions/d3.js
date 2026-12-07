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
  },
  {
    "id": 321,
    "domain": "D3",
    "notion": "IA générative & Gemini",
    "q": "Une rédaction de presse souhaite analyser en une seule requête une vidéo de conférence de 45 minutes, un rapport PDF de 120 pages et une capture audio d'interview afin d'en tirer une synthèse structurée. Quelle propriété de Gemini répond directement à ce besoin ?",
    "options": [
      "L'exécution exclusive de requêtes SQL relationnelles.",
      "Le remplacement du réseau VPC par du stockage objet.",
      "Sa capacité à formater des disques durs Compute Engine.",
      "Sa multimodalité native combinée à une très large fenêtre de contexte."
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
      "Cloud Storage Archive",
      "Cloud DNS",
      "Memorystore for Memcached",
      "Google Agentspace / Vertex AI Agent Builder"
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
      "Le Grounding (ancrage) avec Retrieval-Augmented Generation (RAG)",
      "La suppression des droits IAM",
      "L'augmentation de la température du modèle à 2,0",
      "La compression des fichiers PDF en MP3"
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
      "Le ML non supervisé nécessite obligatoirement des TPU physiques sur site.",
      "Les deux méthodes n'utilisent aucune donnée historique.",
      "Le ML supervisé ne fonctionne que sur des images médicales.",
      "Le ML supervisé apprend à partir d'exemples étiquetés (avec réponses connues) ; le ML non supervisé découvre des motifs ou groupes cachés sans étiquettes préalables."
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
      "L'archivage Coldline",
      "Le stockage orienté documents",
      "La régression linéaire simple sans boucle",
      "L'apprentissage par renforcement (Reinforcement Learning)"
    ],
    "answer": 3,
    "explanation": "L'apprentissage par renforcement optimise une politique d'actions grâce à un système de récompenses et pénalités dans un environnement dynamique."
  },
  {
    "id": 326,
    "domain": "D3",
    "notion": "Fondamentaux ML & Matériel (TPU)",
    "q": "Quels deux types d'accélérateurs matériels spécialisés composent le cœur de calcul de l'AI Hypercomputer de Google Cloud pour entraîner et servir de grands modèles ?",
    "options": [
      "Les pare-feux VPC et Cloud DNS",
      "Les GPU (NVIDIA) et les TPU (Tensor Processing Units conçus par Google)",
      "Les imprimantes laser et les routeurs Wi-Fi",
      "Les disques durs magnétiques et les lecteurs de bandes"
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
      "Cloud VPN",
      "Dataflow Java uniquement",
      "Compute Engine Bare Metal"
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
      "BigQuery ML",
      "Cloud Run functions en C++",
      "Dataproc Hadoop",
      "Cloud Storage Archive"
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
      "Cloud Vision API",
      "Cloud Translation API",
      "Cloud SQL",
      "Speech-to-Text API"
    ],
    "answer": 0,
    "explanation": "Cloud Vision API fournit des modèles pré-entraînés pour la reconnaissance d'objets, monuments, visages, OCR (extraction de texte) et modération d'images."
  },
  {
    "id": 330,
    "domain": "D3",
    "notion": "API IA pré-entraînées",
    "q": "Une entreprise de média veut convertir ses podcasts audio en texte écrit avec horodatage et identification des différents intervenants. Quelle API Google Cloud convient ?",
    "options": [
      "Speech-to-Text API",
      "Vision API",
      "Bigtable",
      "Text-to-Speech API"
    ],
    "answer": 0,
    "explanation": "Speech-to-Text transcrit fidèlement l'audio en texte dans de nombreuses langues, avec diarisation (séparation des locuteurs) et horodatage."
  },
  {
    "id": 331,
    "domain": "D3",
    "notion": "API IA pré-entraînées",
    "q": "Une application d'accessibilité souhaite lire à voix haute avec une intonation naturelle les articles d'actualité pour des utilisateurs malvoyants. Quelle API utiliser ?",
    "options": [
      "Speech-to-Text API",
      "Text-to-Speech API",
      "Cloud Monitoring",
      "Document AI"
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
      "Cloud Trace",
      "Vision API",
      "Cloud Translation API",
      "Datastream"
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
      "Transfer Service",
      "Cloud Profiler",
      "Cloud Armor"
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
      "Memorystore",
      "Cloud Build",
      "Document AI",
      "Cloud CDN"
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
      "Cloud DNS",
      "Dataproc",
      "Contact Center AI (CCAI / Customer Engagement Suite)",
      "Bare Metal Solution"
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
      "API pré-entraînée exige d'écrire son propre réseau de neurones en C++.",
      "Il n'y a aucune différence entre ces trois approches.",
      "Custom Training est totalement sans données ni code.",
      "API pré-entraînée = aucune donnée d'entraînement requise (prêt à l'emploi) ; AutoML = vos données sans coder l'algorithme ; Custom Training = contrôle total du code et de l'architecture ML."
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
      "Cloud Storage Coldline",
      "Cloud Composer",
      "Cloud Armor",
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
      "La dérive des données / du modèle (Data Drift / Concept Drift)",
      "Le Load Balancing global",
      "La réplication multi-régionale",
      "Le scaling horizontal"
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
      "Prompt Engineering = guider par les instructions ; RAG = injecter des connaissances dynamiques à la volée ; Fine-tuning = ajuster les poids du modèle sur des exemples spécialisés.",
      "RAG modifie physiquement les puces TPU.",
      "Fine-tuning empêche le modèle de répondre en français.",
      "Prompt Engineering supprime le modèle existant."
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
      "Toutes les requêtes sont publiées automatiquement dans la recherche Google publique.",
      "Les données du client ne sont pas utilisées pour entraîner les modèles publics de Google Cloud sans accord explicite du client.",
      "Google supprime les clés de chiffrement dès réception.",
      "Les données sont revendues à d'autres entreprises du même secteur."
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
      "Masquer totalement le fonctionnement du système sans évaluation.",
      "Augmenter la taille du disque dur.",
      "Supprimer la validation juridique.",
      "Éviter de créer ou de renforcer des biais injustes (Équité / Fairness) et associer un contrôle humain (Human-in-the-loop)."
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
      "Il compresse les vidéos 8K.",
      "Il remplace Cloud KMS.",
      "Il accélère uniquement la bande passante DNS.",
      "Il quantifie l'influence de chaque variable d'entrée dans une prédiction afin de justifier une décision devant le client ou l'auditeur."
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
      "Cloud Interconnect",
      "Dataproc",
      "Gemini pour Google Workspace",
      "Filestore"
    ],
    "answer": 2,
    "explanation": "Gemini intégré à Google Workspace (SaaS) assiste directement les collaborateurs dans Gmail, Docs, Sheets, Slides et Meet."
  },
  {
    "id": 344,
    "domain": "D3",
    "notion": "Fondamentaux ML & Matériel (TPU)",
    "q": "Pourquoi dit-on qu'un « jeu de données propre et représentatif » est encore plus critique que le choix de l'algorithme en Machine Learning ?",
    "options": [
      "Parce que les algorithmes ne lisent pas les nombres négatifs.",
      "Parce que Google Cloud facture uniquement la qualité des données.",
      "Car un modèle entraîné sur des données incomplètes, erronées ou biaisées produira systématiquement de mauvaises prédictions (« Garbage in, garbage out »).",
      "Parce que les données brutes remplacent le besoin de calcul."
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
      "L'IA est le domaine global ; le ML est un sous-ensemble de l'IA ; le Deep Learning (réseaux de neurones profonds) est un sous-ensemble du ML ; l'IA générative est une branche du Deep Learning.",
      "L'IA désigne uniquement les tableurs bureautiques.",
      "Le Deep Learning et le ML n'ont aucun lien avec l'IA.",
      "L'IA générative est apparue avant les ordinateurs et contient le SQL."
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
      "Cloud Storage Archive",
      "Cloud Profiler",
      "Cloud VPN",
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
      "Cloud Armor",
      "Datastream",
      "Imagen sur Vertex AI",
      "Cloud Spanner"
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
      "Il augmente volontairement les hallucinations.",
      "Il permet au modèle de consulter des données en temps réel (stock, commande, calendrier) et d'agir dans des systèmes métier plutôt que de deviner.",
      "Il désactive le pare-feu VPC.",
      "Il transforme une base SQL en bucket Archive."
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
      "Cloud CDN",
      "Memorystore",
      "Vertex AI Pipelines",
      "Cloud DNS"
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
      "La prédiction en ligne répond en millisecondes à une requête unitaire (ex. détection de fraude au paiement) ; la prédiction par lot traite de gros volumes asynchrones (ex. scoring nocturne de 2 millions de clients).",
      "La prédiction par lot est interdite pour BigQuery.",
      "La prédiction en ligne prend toujours 24 heures par utilisateur.",
      "Il s'agit exactement du même mode."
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
      "Gemini Code Assist",
      "Transfer Appliance",
      "Cloud Storage Nearline",
      "Cloud Armor"
    ],
    "answer": 0,
    "explanation": "Gemini Code Assist accompagne les développeurs dans leur IDE et sur Google Cloud pour écrire, expliquer, corriger et tester le code plus vite."
  },
  {
    "id": 352,
    "domain": "D3",
    "notion": "Fondamentaux ML & Matériel (TPU)",
    "q": "Une société e-commerce veut prédire un prix immobilier exact en euros (valeur numérique continue) à partir de la surface, du quartier et de l'année. Quel type de tâche ML supervisé correspond à ce besoin ?",
    "options": [
      "Classification binaire",
      "Régression",
      "Stockage objet",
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
      "Stockage Archive",
      "Régression",
      "Classification",
      "Compression réseau"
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
      "Sous-consommation électrique",
      "Surapprentissage (Overfitting)",
      "Chiffrement CMEK",
      "Haute disponibilité multi-région"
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
      "Convertir les prompts en adresses IP.",
      "Supprimer automatiquement les réponses du modèle.",
      "Réduire le coût et la latence en mettant en cache le préfixe contextuel récurrent au lieu de le retraiter intégralement à chaque appel.",
      "Désactiver le modèle après 10 requêtes."
    ],
    "answer": 2,
    "explanation": "Le Context Caching évite de recalculer et refacturer au plein tarif un même gros contexte statique répété sur de nombreux appels."
  },
  {
    "id": 356,
    "domain": "D3",
    "notion": "IA responsable & Confidentialité",
    "q": "Une entreprise diffuse du contenu généré par IA générative (images et textes) et souhaite pouvoir vérifier l'origine synthétique d'une image afin de lutter contre la désinformation. Quelle technologie Google aide à tatouer discrètement les médias générés ?",
    "options": [
      "Cloud DNS",
      "Cloud VPN",
      "SynthID (filigrane numérique imperceptible intégré aux contenus générés)",
      "Memorystore"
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
      "Video Intelligence API",
      "Filestore",
      "Cloud KMS",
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
      "En exportant chaque ligne à la main dans un document papier.",
      "C'est impossible dans Google Cloud.",
      "En utilisant Cloud Armor.",
      "En créant un modèle distant dans BigQuery ML connecté à Gemini sur Vertex AI et en appelant `ML.GENERATE_TEXT` en SQL."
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
      "Parce qu'elle ne supporte qu'un seul modèle figé.",
      "Parce qu'elle remplace complètement le navigateur web.",
      "Parce qu'elle regroupe sur une seule plateforme gestion des datasets, Feature Store, entraînement AutoML/Custom, Model Garden, Agent Builder, pipelines et monitoring.",
      "Parce qu'elle supprime le besoin de stocker des données."
    ],
    "answer": 2,
    "explanation": "Vertex AI fournit un environnement de bout en bout unifié couvrant ML prédictif classique, MLOps et IA générative / agentique."
  },
  {
    "id": 360,
    "domain": "D3",
    "notion": "IA générative & Gemini",
    "q": "Une entreprise veut déployer un modèle IA léger et peu coûteux directement sur des ordinateurs portables ou appareils mobiles avec possibilité de l'adapter librement. Quelle famille de modèles ouverts Google est conçue pour cela ?",
    "options": [
      "BigQuery Omni",
      "Cloud Interconnect",
      "Gemma (famille de modèles ouverts légers issus de la recherche Gemini)",
      "Cloud Spanner"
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
      "Pour limiter les actions possibles de l'agent au strict périmètre autorisé à l'utilisateur connecté et éviter toute action destructive accidentelle ou malveillante.",
      "Pour rendre l'agent plus lent.",
      "Pour empêcher la journalisation Cloud Logging.",
      "Pour obliger l'agent à utiliser du matériel sur site."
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
      "Model Armor / AI Protection et Sensitive Data Protection (DLP)",
      "Cloud Storage Nearline",
      "Cloud DNS",
      "Compute Engine Spot VMs"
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
      "Memorystore",
      "Dataproc",
      "Cloud Trace"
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
      "Supprimer l'accès réseau.",
      "Garantir que le modèle n'utilise jamais d'électricité.",
      "Remplacer le besoin d'avoir des utilisateurs.",
      "Éviter des millions d'euros de calcul GPU/TPU et des mois de collecte de données pour obtenir des résultats immédiats."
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
      "Un arrêt complet de la génération de texte.",
      "L'obligation d'acheter un serveur physique.",
      "Une exécution uniquement une fois par semaine.",
      "Une latence plus faible et un coût par requête nettement réduit pour les tâches rapides à haut volume, tout en gardant de fortes capacités multimodales."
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
      "Pour vendre des produits sur une boutique e-commerce.",
      "Pour calculer une seule fois, partager et servir de façon cohérente les variables explicatives (features) entre entraînement et inférence en ligne sans décalage.",
      "Pour bloquer les requêtes HTTP DDoS.",
      "Pour remplacer Cloud Storage Archive."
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
      "Cloud DNS",
      "Cloud CDN",
      "Sensitive Data Protection (Cloud DLP) pour détecter et masquer les données personnelles (PII).",
      "Filestore"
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
      "Une représentation mathématique du sens des textes/images permettant de retrouver les documents les plus pertinents par similarité sémantique, même sans mots-clés exacts.",
      "Une classe de stockage froid sur bande.",
      "Un pare-feu réseau de couche 4.",
      "Un annuaire téléphonique imprimé."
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
      "Le problème implique de nombreux signaux complexes, des données non structurées ou des schémas évolutifs impossibles à coder manuellement avec des règles fixes.",
      "Il n'y a aucune donnée historique disponible et aucun besoin de généralisation.",
      "La règle tient en une simple formule de TVA fixe.",
      "On souhaite simplement additionner deux colonnes fixes."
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
      "Monter la température au maximum pour favoriser la créativité.",
      "Remplacer le modèle par un serveur DNS.",
      "Utiliser le RAG (Vertex AI Search / Vector Search) sur ses articles validés, activer le Grounding avec citations et baisser la température.",
      "Supprimer toutes les données sources."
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
      "Utiliser Google Workspace Slides.",
      "Archiver les images en classe Coldline avant d'arrêter la chaîne.",
      "Entraîner le modèle sur Vertex AI puis déployer son conteneur ou modèle optimisé en Edge près des caméras d'usine.",
      "Envoyer les vidéos par courrier postal mensuel."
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
      "Pour empêcher le travail en équipe.",
      "Pour garantir la traçabilité, reproduire exactement un entraînement passé et revenir en arrière rapidement si une nouvelle version régresse.",
      "Pour augmenter le coût de stockage sans utilité.",
      "Pour désactiver les tests automatisés."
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
      "Cloud Profiler",
      "Memorystore Redis",
      "Dataproc",
      "Document AI (processeur spécialisé pièces d'identité)"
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
      "Supprimer la documentation technique.",
      "Désactiver les logs d'audit.",
      "Publier une fiche modèle (Model Card) décrivant performances, cas d'usage prévus, limites et risques de biais.",
      "Cacher entièrement l'existence du modèle IA."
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
      "L'IA générative (modèles Gemini avec prompt structuré / sortie JSON)",
      "Une base Bigtable brute",
      "Un équilibreur de charge Cloud Load Balancing",
      "L'apprentissage par renforcement sans texte"
    ],
    "answer": 0,
    "explanation": "La génération et la réécriture structurée multilingue à partir d'attributs bruts est un cas d'usage phare et très rentable de l'IA générative."
  },
  {
    "id": 376,
    "domain": "D3",
    "notion": "IA agentique & Agent Platform",
    "q": "Comment Google Cloud décrit-il le passage de simples « copilotes IA » à des « workflows agentiques » ?",
    "options": [
      "Le copilote assiste coup par coup sur une tâche isolée ; le workflow agentique enchaîne plusieurs raisonnements, appels d'outils, vérifications et validations pour accomplir un objectif métier complet.",
      "Le copilote fonctionne sans électricité.",
      "Les deux termes désignent un serveur de stockage objet.",
      "Un workflow agentique supprime complètement les systèmes d'information existants."
    ],
    "answer": 0,
    "explanation": "Les workflows agentiques orchestrent planification, mémoire, appels d'API et collaboration éventuelle entre plusieurs agents spécialisés sous contrôle humain."
  },
  {
    "id": 377,
    "domain": "D3",
    "notion": "BigQuery ML",
    "q": "Pourquoi BigQuery ML réduit-il le délai entre l'idée d'un modèle prédictif et sa mise en œuvre par rapport à un pipeline séparé ?",
    "options": [
      "Parce qu'il ignore la phase d'évaluation des performances.",
      "Parce qu'il évite d'extraire, convertir et copier des millions de lignes vers un environnement Python externe : l'entraînement a lieu là où résident déjà les données.",
      "Parce qu'il ne nécessite aucune donnée.",
      "Parce qu'il supprime automatiquement les tables après chaque requête."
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
      "Publier aveuglément les 100 % sans contrôle ni journalisation.",
      "Mettre en place un seuil de confiance : automatiser les cas sûrs à >95 % et router les cas incertains vers un validateur humain (Human-in-the-loop).",
      "Supprimer la colonne de score de confiance.",
      "Abandonner immédiatement tout projet numérique."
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
      "Transfer Appliance",
      "Cloud VPN",
      "Vertex AI Evaluation (Gen AI Evaluation Service)",
      "Cloud Storage Archive"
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
      "Lorsque le besoin est courant/générique (traduire du texte, transcrire la parole, lire un texte sur une photo) et qu'elle veut un résultat rapide sans données annotées ni expertise ML.",
      "Uniquement lorsqu'elle refuse toute connexion API.",
      "Lorsqu'elle veut inventer une nouvelle architecture matérielle TPU.",
      "Lorsqu'elle possède un jargon industriel très spécifique absent des données publiques et des milliers d'exemples annotés propres."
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
      "Parce qu'il faut en continu surveiller la dérive des données, re-collecter des retours réels, réentraîner, valider et redéployer le modèle en sécurité.",
      "Parce que les modèles ne fonctionnent que le premier mois.",
      "Parce que le modèle s'efface automatiquement chaque minuit.",
      "Parce qu'il faut changer de fournisseur Cloud chaque semaine."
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
      "Vertex AI Studio (ou Google AI Studio pour prototypage rapide)",
      "Filestore",
      "Cloud Shell VM uniquement",
      "Cloud Armor"
    ],
    "answer": 0,
    "explanation": "Vertex AI Studio fournit une interface visuelle d'entreprise sécurisée pour concevoir, tester, comparer et ancrer des prompts Gemini avant export en code."
  },
  {
    "id": 383,
    "domain": "D3",
    "notion": "Fondamentaux ML & Matériel (TPU)",
    "q": "Comment appelle-t-on le coût et la consommation de calcul générés lorsqu'un modèle déjà entraîné répond aux demandes des utilisateurs finaux en production ?",
    "options": [
      "L'inférence (Inference / Serving)",
      "Le Cold Storage",
      "L'ingestion batch initiale",
      "Le Lift and Shift"
    ],
    "answer": 0,
    "explanation": "Après l'entraînement (Training), phase ponctuelle ou périodique, chaque prédiction demandée en production constitue une inférence."
  },
  {
    "id": 384,
    "domain": "D3",
    "notion": "IA agentique & Agent Platform",
    "q": "Une grande entreprise utilise Google Workspace, Salesforce et ServiceNow et veut donner à ses collaborateurs un portail unique d'IA capable de chercher dans tous ces outils et d'y agir dans le respect des droits de chacun. Quelle solution cible ce besoin ?",
    "options": [
      "Google Agentspace",
      "Cloud Spanner",
      "Cloud Storage Nearline",
      "Compute Engine Spot"
    ],
    "answer": 0,
    "explanation": "Google Agentspace réunit recherche d'entreprise multimodale, connecteurs métier et agents IA personnalisables dans un point d'entrée unifié et gouverné."
  },
  {
    "id": 385,
    "domain": "D3",
    "notion": "Solutions IA métier (Document AI, CCAI, Search)",
    "q": "Une administration fiscale reçoit 2 millions de déclarations PDF par an et constate de nombreuses erreurs dues à la saisie manuelle par les agents. Quel ROI concret apporte Document AI ?",
    "options": [
      "Suppression de la conservation légale des dossiers.",
      "Remplacement des bases de données par des feuilles papier.",
      "Réduction drastique des délais de traitement et des erreurs de frappe, tout en redirigeant les agents vers les dossiers litigieux complexes.",
      "Multiplication par 5 du temps de saisie manuelle."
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
      "Baisse automatique de la consommation mémoire de Compute Engine.",
      "Chiffrement CMEK automatique dans Cloud KMS.",
      "Obtention automatique de la certification ISO 27001.",
      "Exposition possible de données confidentielles (« Shadow AI »), perte de traçabilité et non-conformité RGPD."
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
      "Un modèle Gemini ancré en RAG sur le catalogue indexé en temps réel via Vertex AI Search / Vector Search.",
      "Demander à l'utilisateur de taper des requêtes SQL lui-même.",
      "Stocker les fiches produits dans Cloud Armor.",
      "Réentraîner complètement un LLM à partir de zéro chaque matin."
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
      "Le clustering (apprentissage non supervisé)",
      "L'OCR de factures",
      "Le DNS dynamique",
      "La traduction automatique"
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
      "Supprimer la facture mensuelle.",
      "Empêcher le modèle d'utiliser la langue française.",
      "Garantir que la réponse respecte un format JSON strict directement exploitable par du code aval sans erreur de parsing.",
      "Convertir l'application en Cloud privé sur site."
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
      "Refuser toute journalisation d'audit.",
      "Utiliser uniquement des données synthétiques aléatoires non vérifiées.",
      "Supprimer toute vérification humaine dès le déploiement.",
      "Maintenir une responsabilité et une supervision humaines appropriées, tester la robustesse et documenter l'explicabilité."
    ],
    "answer": 3,
    "explanation": "Les systèmes IA critiques doivent rester transparents, vérifiables, sûrs et soumis au contrôle humain."
  }
];
