/**
 * Domaine 2 - Explorer la transformation des données avec Google Cloud
 *
 * Pour ajouter ou modifier une question, éditez simplement un objet ci-dessous :
 * - id          : identifiant numérique unique
 * - domain      : "D2"
 * - notion      : thème pédagogique (utilisé dans le suivi prof)
 * - q           : énoncé de la question
 * - options     : tableau de 4 propositions [A, B, C, D]
 * - answer      : index de la bonne réponse (0 = A, 1 = B, 2 = C, 3 = D)
 * - explanation : explication affichée lors de la correction
 */
window.QUESTION_BANK_FILES.D2 = [
  {
    "id": 31,
    "domain": "D2",
    "notion": "Data Lake & Data Warehouse",
    "q": "Une compagnie d'assurance reçoit quotidiennement des photos de sinistres, des enregistrements audio d'appels et des constats scannés en PDF. Comment qualifie-t-on ces données ?",
    "options": [
      "Données transactionnelles OLTP",
      "Données structurées relationnelles",
      "Index de cache en mémoire",
      "Données non structurées"
    ],
    "answer": 3,
    "explanation": "Les images, fichiers audio, vidéos et PDF ne suivent pas un schéma tabulaire prédéfini : ce sont des données non structurées."
  },
  {
    "id": 32,
    "domain": "D2",
    "notion": "Bases relationnelles (Cloud SQL, Spanner, AlloyDB)",
    "q": "Un site e-commerce doit traiter des milliers de commandes clients par seconde avec mise à jour immédiate des stocks, puis analyser 5 ans d'historique de ventes pour ses prévisions. Quels deux services associer ?",
    "options": [
      "Cloud SQL pour les transactions quotidiennes (OLTP) et BigQuery pour l'analyse historique (OLAP).",
      "Cloud Spanner pour les vidéos et Cloud CDN pour les requêtes SQL.",
      "BigQuery pour chaque panier client et Google Docs pour l'analyse.",
      "Cloud Storage Archive pour les commandes et Memorystore pour l'analyse historique."
    ],
    "answer": 0,
    "explanation": "Cloud SQL gère efficacement les transactions rapides au quotidien (OLTP), tandis que BigQuery est l'entrepôt analytique sans serveur (OLAP) conçu pour interroger de grands volumes historiques."
  },
  {
    "id": 33,
    "domain": "D2",
    "notion": "Data Lake & Data Warehouse",
    "q": "Une entreprise souhaite bâtir un Data Lake centralisé pour stocker à faible coût des pétaoctets de fichiers bruts variés (logs JSON, images, vidéos, CSV) avant leur traitement. Quel service est la fondation idéale ?",
    "options": [
      "Cloud Storage",
      "Cloud SQL",
      "Memorystore",
      "Cloud Spanner"
    ],
    "answer": 0,
    "explanation": "Cloud Storage offre un stockage d'objets durable, évolutif sans limite et économique, idéal comme socle d'un Data Lake."
  },
  {
    "id": 34,
    "domain": "D2",
    "notion": "Cloud Storage & Classes de stockage",
    "q": "Une société réalise des sauvegardes mensuelles de ses serveurs. Ces archives sont conservées 30 jours et ne sont lues qu'en cas d'incident (au maximum une fois par mois). Quelle classe Cloud Storage est la plus économique ?",
    "options": [
      "Nearline Storage",
      "Archive Storage",
      "Standard Storage",
      "Coldline Storage"
    ],
    "answer": 0,
    "explanation": "Nearline Storage est conçu pour les données consultées au maximum une fois par mois, avec une durée minimale de conservation de 30 jours."
  },
  {
    "id": 35,
    "domain": "D2",
    "notion": "Cloud Storage & Classes de stockage",
    "q": "Un centre hospitalier doit conserver des clichés d'imagerie médicale pendant 10 ans pour respecter la réglementation. Ces fichiers ne sont presque jamais consultés après la première année. Quelle classe Cloud Storage choisir ?",
    "options": [
      "Nearline Storage",
      "Coldline Storage",
      "Standard Storage",
      "Archive Storage"
    ],
    "answer": 3,
    "explanation": "Archive Storage propose le coût de stockage mensuel le plus bas pour la conservation à très long terme (durée minimale de 365 jours, accès inférieur à 1 fois par an)."
  },
  {
    "id": 36,
    "domain": "D2",
    "notion": "Cloud Storage & Classes de stockage",
    "q": "Une entreprise stocke des millions de fichiers dont la fréquence d'accès évolue de manière imprévisible au fil du temps. Quelle fonctionnalité Cloud Storage ajuste automatiquement la classe de stockage pour réduire les coûts ?",
    "options": [
      "Bucket Lock",
      "Cloud NAT",
      "Cloud Armor",
      "Autoclass"
    ],
    "answer": 3,
    "explanation": "Autoclass surveille les habitudes d'accès de chaque objet et le déplace automatiquement entre Standard, Nearline, Coldline et Archive."
  },
  {
    "id": 37,
    "domain": "D2",
    "notion": "Cloud Storage & Classes de stockage",
    "q": "Une banque doit archiver des journaux financiers pendant 7 ans avec la garantie technique qu'aucun utilisateur, même administrateur, ne pourra les supprimer ou les modifier avant l'échéance légale (conformité WORM). Quelle fonction activer ?",
    "options": [
      "Autoclass",
      "Bucket Lock (politique de rétention verrouillée)",
      "Cloud CDN",
      "Database Migration Service"
    ],
    "answer": 1,
    "explanation": "Bucket Lock verrouille une politique de rétention sur un bucket Cloud Storage, rendant les objets immuables (Write Once, Read Many) jusqu'à expiration du délai."
  },
  {
    "id": 38,
    "domain": "D2",
    "notion": "Bases relationnelles (Cloud SQL, Spanner, AlloyDB)",
    "q": "Une PME souhaite migrer sa base de données PostgreSQL existante vers Google Cloud sans modifier son code applicatif, tout en bénéficiant de sauvegardes automatiques et d'une haute disponibilité régionale. Quel service choisir ?",
    "options": [
      "Cloud SQL",
      "Firestore",
      "Cloud Bigtable",
      "BigQuery"
    ],
    "answer": 0,
    "explanation": "Cloud SQL est le service relationnel entièrement géré pour PostgreSQL, MySQL et SQL Server à l'échelle régionale."
  },
  {
    "id": 39,
    "domain": "D2",
    "notion": "Bases relationnelles (Cloud SQL, Spanner, AlloyDB)",
    "q": "Une plateforme financière mondiale exige une base de données relationnelle SQL capable de s'étendre horizontalement sur plusieurs continents avec une cohérence transactionnelle forte (ACID) et un SLA de 99,999 %. Quel service répond à cette exigence ?",
    "options": [
      "Cloud Spanner",
      "Cloud SQL",
      "Cloud Storage",
      "Firestore"
    ],
    "answer": 0,
    "explanation": "Cloud Spanner est la base relationnelle distribuée à l'échelle mondiale de Google Cloud offrant une cohérence forte ACID et une disponibilité de 99,999 %."
  },
  {
    "id": 40,
    "domain": "D2",
    "notion": "NoSQL & Cache (Firestore, Bigtable, Memorystore)",
    "q": "Une équipe développe une application mobile collaborative et cherche une base de données sans serveur stockant des documents JSON avec synchronisation en temps réel et fonctionnement hors ligne. Quel service choisir ?",
    "options": [
      "Filestore",
      "Cloud Spanner",
      "Dataproc",
      "Firestore"
    ],
    "answer": 3,
    "explanation": "Firestore est une base NoSQL orientée documents conçue pour les applications mobiles et web avec synchronisation temps réel et mode hors ligne."
  },
  {
    "id": 41,
    "domain": "D2",
    "notion": "NoSQL & Cache (Firestore, Bigtable, Memorystore)",
    "q": "Un réseau de transport déploie 300 000 capteurs IoT envoyant des données de télémétrie chaque seconde. Il lui faut une base NoSQL capable d'absorber ce débit d'écriture massif avec une latence inférieure à 10 ms. Quel service recommandez-vous ?",
    "options": [
      "Cloud Storage Archive",
      "Cloud SQL",
      "Cloud Bigtable",
      "Google Sheets"
    ],
    "answer": 2,
    "explanation": "Cloud Bigtable est une base NoSQL orientée colonnes larges conçue pour les charges analytiques et opérationnelles massives à très faible latence (< 10 ms) comme l'IoT."
  },
  {
    "id": 42,
    "domain": "D2",
    "notion": "NoSQL & Cache (Firestore, Bigtable, Memorystore)",
    "q": "Une plateforme de billetterie en ligne souhaite stocker les paniers actifs et les sessions utilisateurs en mémoire vive (RAM) pour obtenir des temps de réponse inférieurs à la milliseconde. Quel service managé utiliser ?",
    "options": [
      "Cloud Storage Coldline",
      "BigQuery",
      "Memorystore (Redis / Memcached)",
      "Cloud Data Fusion"
    ],
    "answer": 2,
    "explanation": "Memorystore fournit un cache en mémoire géré compatible Redis et Memcached avec une latence sub-milliseconde."
  },
  {
    "id": 43,
    "domain": "D2",
    "notion": "Pipelines & Streaming (Pub/Sub, Dataflow, Dataproc)",
    "q": "Une chaîne de distribution veut ingérer en direct les tickets de caisse de ses magasins, nettoyer les données en flux continu et afficher les ventes instantanées sur des tableaux de bord métiers. Quel pipeline Google Cloud choisir ?",
    "options": [
      "Memorystore → Firestore → Cloud Armor",
      "Transfer Appliance → Cloud Storage Archive → Cloud SQL",
      "Cloud VPN → Compute Engine → Google Docs",
      "Pub/Sub → Dataflow → BigQuery → Looker"
    ],
    "answer": 3,
    "explanation": "Pub/Sub capte les flux d'événements en temps réel, Dataflow les transforme en streaming, BigQuery les stocke pour l'analyse SQL et Looker génère les tableaux de bord BI."
  },
  {
    "id": 44,
    "domain": "D2",
    "notion": "Migration & Gouvernance des données",
    "q": "Une entreprise doit transférer 4 pétaoctets de vidéos d'archives vers Google Cloud, mais sa liaison Internet est trop lente pour effectuer ce transfert en ligne dans des délais raisonnables. Quelle solution Google Cloud utiliser ?",
    "options": [
      "Cloud DNS",
      "Transfer Appliance (boîtier physique sécurisé expédié par Google)",
      "Pub/Sub",
      "Storage Transfer Service via Internet"
    ],
    "answer": 1,
    "explanation": "Transfer Appliance est un serveur de stockage physique chiffré expédié sur site pour copier de très gros volumes hors ligne avant réexpédition vers Google Cloud."
  },
  {
    "id": 45,
    "domain": "D2",
    "notion": "Migration & Gouvernance des données",
    "q": "Une grande organisation possède des données dispersées entre Cloud Storage et BigQuery sur plusieurs filiales et souhaite unifier la gouvernance, le catalogage et le contrôle qualité des données. Quel produit utiliser ?",
    "options": [
      "Memorystore",
      "Dataplex",
      "Cloud NAT",
      "Cloud Run"
    ],
    "answer": 1,
    "explanation": "Dataplex est la fabrique de données intelligente de Google Cloud permettant de gouverner, cataloguer et contrôler la qualité des données de manière centralisée."
  },
  {
    "id": 46,
    "domain": "D2",
    "notion": "Pipelines & Streaming (Pub/Sub, Dataflow, Dataproc)",
    "q": "Une entreprise utilise des clusters Hadoop et Apache Spark sur site et souhaite les migrer rapidement vers Google Cloud sans réécrire ses traitements Big Data existants. Quel service managé est prévu pour cela ?",
    "options": [
      "Cloud Spanner",
      "Dataproc",
      "Looker Studio",
      "Firestore"
    ],
    "answer": 1,
    "explanation": "Dataproc est le service managé Google Cloud pour exécuter des clusters Apache Hadoop, Spark, Pig et Hive rapidement et à moindre coût."
  },
  {
    "id": 47,
    "domain": "D2",
    "notion": "BigQuery & BI (Looker)",
    "q": "Une équipe d'analystes métiers maîtrise uniquement le langage SQL et souhaite créer et entraîner un modèle de prédiction de désabonnement client directement sur ses données dans BigQuery sans exporter les données. Quelle fonctionnalité utiliser ?",
    "options": [
      "Cloud Filestore",
      "Cloud Vision API",
      "Memorystore",
      "BigQuery ML (BQML)"
    ],
    "answer": 3,
    "explanation": "BigQuery ML permet aux analystes de créer, entraîner et exécuter des modèles de Machine Learning directement dans BigQuery à l'aide de requêtes SQL standard."
  },
  {
    "id": 48,
    "domain": "D2",
    "notion": "Pipelines & Streaming (Pub/Sub, Dataflow, Dataproc)",
    "q": "Une entreprise souhaite construire des pipelines d'intégration de données (ETL) via une interface graphique glisser-déposer sans écrire de code complexe. Quel service Google Cloud répond à ce besoin ?",
    "options": [
      "Cloud Bigtable",
      "Compute Engine",
      "Cloud Data Fusion",
      "Cloud KMS"
    ],
    "answer": 2,
    "explanation": "Cloud Data Fusion est un service d'intégration de données entièrement géré offrant une interface visuelle sans code pour concevoir des pipelines ETL/ELT."
  },
  {
    "id": 49,
    "domain": "D2",
    "notion": "BigQuery & BI (Looker)",
    "q": "Une société possède des données analytiques réparties sur Google Cloud, AWS et Azure et souhaite les interroger en SQL depuis une interface unique sans déplacer les données vers Google Cloud. Quelle fonctionnalité BigQuery utiliser ?",
    "options": [
      "Cloud Filestore",
      "BigQuery Omni",
      "BigQuery Storage Write API",
      "Cloud SQL"
    ],
    "answer": 1,
    "explanation": "BigQuery Omni est une solution d'analyse multicloud permettant d'exécuter des requêtes BigQuery sur des données stockées dans AWS S3 ou Azure Blob Storage."
  },
  {
    "id": 50,
    "domain": "D2",
    "notion": "Data Lake & Data Warehouse",
    "q": "Quelle est la principale différence entre un Data Warehouse (comme BigQuery) et un Data Lake (comme Cloud Storage) ?",
    "options": [
      "Le Data Lake ne peut stocker que des fichiers Excel de moins de 10 Mo.",
      "Le Data Warehouse est réservé uniquement au stockage de vidéos non compressées.",
      "Il n'existe aucune différence entre les deux concepts.",
      "Le Data Warehouse stocke et analyse des données structurées/semi-structurées prêtes pour la BI en SQL, tandis que le Data Lake stocke des données brutes de tous formats à bas coût."
    ],
    "answer": 3,
    "explanation": "Le Data Lake accueille tout type de fichier brut à faible coût (Cloud Storage), alors que le Data Warehouse structure les données pour des requêtes analytiques rapides (BigQuery)."
  },
  {
    "id": 51,
    "domain": "D2",
    "notion": "Migration & Gouvernance des données",
    "q": "Une entreprise souhaite migrer sa base de données MySQL sur site vers Cloud SQL avec un temps d'arrêt minimal grâce à une réplication continue des changements. Quel service utiliser ?",
    "options": [
      "Cloud Armor",
      "Transfer Appliance",
      "Cloud CDN",
      "Database Migration Service (DMS)"
    ],
    "answer": 3,
    "explanation": "Database Migration Service (DMS) facilite la migration de bases MySQL, PostgreSQL et SQL Server vers Cloud SQL avec réplication continue."
  },
  {
    "id": 52,
    "domain": "D2",
    "notion": "Cloud Storage & Classes de stockage",
    "q": "Une application industrielle ancienne exécutée sur plusieurs machines virtuelles Linux a besoin d'un système de fichiers partagé en réseau compatible avec le protocole standard NFS. Quel service managé Google Cloud choisir ?",
    "options": [
      "Firestore",
      "Pub/Sub",
      "BigQuery",
      "Filestore"
    ],
    "answer": 3,
    "explanation": "Filestore est le service de stockage de fichiers managé (NAS / NFS) de Google Cloud pour les applications nécessitant un système de fichiers partagé POSIX."
  },
  {
    "id": 53,
    "domain": "D2",
    "notion": "Cloud Storage & Classes de stockage",
    "q": "Quelle fonctionnalité de Cloud Storage permet de supprimer automatiquement les fichiers temporaires âgés de plus de 90 jours sans intervention humaine ?",
    "options": [
      "Object Lifecycle Management (gestion du cycle de vie des objets)",
      "Cloud Armor",
      "Cloud Router",
      "Bucket Lock"
    ],
    "answer": 0,
    "explanation": "Object Lifecycle Management permet de définir des règles automatiques pour changer la classe d'un objet ou le supprimer selon son âge ou d'autres critères."
  },
  {
    "id": 54,
    "domain": "D2",
    "notion": "Bases relationnelles (Cloud SQL, Spanner, AlloyDB)",
    "q": "Un grand distributeur utilise PostgreSQL pour ses transactions en magasin mais constate que les analyses en temps réel ralentissent sa base. Il cherche une base 100 % compatible PostgreSQL offrant des performances analytiques et transactionnelles nettement supérieures. Quel service choisir ?",
    "options": [
      "AlloyDB for PostgreSQL",
      "Memorystore",
      "Cloud Vision API",
      "Cloud Storage Nearline"
    ],
    "answer": 0,
    "explanation": "AlloyDB for PostgreSQL est une base de données entièrement gérée compatible PostgreSQL conçue pour les charges transactionnelles et analytiques exigeantes (HTAP)."
  },
  {
    "id": 55,
    "domain": "D2",
    "notion": "Pipelines & Streaming (Pub/Sub, Dataflow, Dataproc)",
    "q": "Quel service permet de répliquer en temps réel les modifications (Insert, Update, Delete) d'une base Oracle ou MySQL vers BigQuery ou Cloud Storage via le mécanisme de Change Data Capture (CDC) ?",
    "options": [
      "Cloud Build",
      "Datastream",
      "Cloud Scheduler",
      "Cloud DNS"
    ],
    "answer": 1,
    "explanation": "Datastream est un service sans serveur de capture des données modifiées (CDC) et de réplication en temps réel vers BigQuery, Cloud SQL ou Cloud Storage."
  },
  {
    "id": 56,
    "domain": "D2",
    "notion": "Migration & Gouvernance des données",
    "q": "Une entreprise souhaite transférer automatiquement chaque nuit plusieurs téraoctets de données depuis un bucket Amazon S3 vers Google Cloud Storage via le réseau. Quel service utiliser ?",
    "options": [
      "Storage Transfer Service",
      "Cloud VPN",
      "Transfer Appliance",
      "Database Migration Service"
    ],
    "answer": 0,
    "explanation": "Storage Transfer Service automatise les transferts de données en ligne depuis AWS S3, Azure Blob Storage, des serveurs HTTP ou entre buckets Cloud Storage."
  },
  {
    "id": 57,
    "domain": "D2",
    "notion": "BigQuery & BI (Looker)",
    "q": "Quelle caractéristique distingue BigQuery des entrepôts de données traditionnels sur site ?",
    "options": [
      "Son architecture sans serveur (serverless) séparant le stockage et le calcul, avec mise à l'échelle automatique à l'échelle du pétaoctet.",
      "La nécessité de dimensionner manuellement chaque serveur avant chaque requête.",
      "L'impossibilité d'utiliser le langage SQL standard.",
      "L'obligation d'acheter des licences matérielles annuelles."
    ],
    "answer": 0,
    "explanation": "BigQuery est entièrement serverless : Google gère l'infrastructure sous-jacente et alloue dynamiquement la puissance de calcul nécessaire à chaque requête SQL."
  },
  {
    "id": 58,
    "domain": "D2",
    "notion": "BigQuery & BI (Looker)",
    "q": "Une entreprise veut permettre à ses équipes métiers de créer facilement des rapports interactifs et des graphiques à partir de BigQuery et Google Sheets sans coût de licence supplémentaire. Quel outil Google recommandez-vous ?",
    "options": [
      "Compute Engine",
      "Cloud KMS",
      "Cloud Spanner",
      "Looker Studio"
    ],
    "answer": 3,
    "explanation": "Looker Studio permet de créer et partager gratuitement des tableaux de bord et visualisations connectés à BigQuery et d'autres sources de données."
  },
  {
    "id": 59,
    "domain": "D2",
    "notion": "Cloud Storage & Classes de stockage",
    "q": "Quelle classe de stockage Cloud Storage offre la latence la plus faible et l'absence de frais de récupération de données pour les contenus consultés très fréquemment (sites web, streaming vidéo) ?",
    "options": [
      "Coldline Storage",
      "Archive Storage",
      "Nearline Storage",
      "Standard Storage"
    ],
    "answer": 3,
    "explanation": "Standard Storage est optimisé pour les données « chaudes » consultées fréquemment, sans durée minimale de conservation ni frais d'accès."
  },
  {
    "id": 60,
    "domain": "D2",
    "notion": "Pipelines & Streaming (Pub/Sub, Dataflow, Dataproc)",
    "q": "Dans une architecture événementielle sur Google Cloud, quel est le rôle principal de Cloud Pub/Sub ?",
    "options": [
      "Gérer les certificats SSL des noms de domaine.",
      "Découpler les producteurs et les consommateurs de messages en absorbant des millions d'événements par seconde de manière fiable et asynchrone.",
      "Exécuter des requêtes SQL complexes sur des pétaoctets.",
      "Stocker des fichiers vidéos archivés pendant 10 ans."
    ],
    "answer": 1,
    "explanation": "Pub/Sub est le bus de messagerie asynchrone mondial de Google Cloud permettant d'ingérer et distribuer des flux d'événements en temps réel."
  },
  {
    "id": 251,
    "domain": "D2",
    "notion": "Types de données (Structurées, Semi-structurées, Non structurées)",
    "q": "Une entreprise de presse souhaite stocker des millions d'articles audio, des vidéos brutes de reportage et des photographies haute résolution. À quelle catégorie appartiennent ces données ?",
    "options": [
      "Données non structurées",
      "Index mémoire clé-valeur uniquement",
      "Données structurées tabulaires",
      "Transactions SQL ACID strictes"
    ],
    "answer": 0,
    "explanation": "Les fichiers audio, vidéo, images et PDF bruts n'ont pas de schéma tabulaire prédéfini : ce sont des données non structurées, idéales pour Cloud Storage."
  },
  {
    "id": 252,
    "domain": "D2",
    "notion": "Types de données (Structurées, Semi-structurées, Non structurées)",
    "q": "Des capteurs connectés envoient des messages au format JSON dont certains champs facultatifs varient selon les modèles d'appareil. Comment classe-t-on ces données ?",
    "options": [
      "Données semi-structurées",
      "Blobs binaires non indexables",
      "Données purement analogiques",
      "Archives froides sans métadonnées"
    ],
    "answer": 0,
    "explanation": "Les formats JSON, XML ou logs balisés possèdent une organisation hiérarchique ou des clés sans schéma relationnel rigide : ce sont des données semi-structurées."
  },
  {
    "id": 253,
    "domain": "D2",
    "notion": "Cloud Storage & Classes de stockage",
    "q": "Une agence d'architecture accède plusieurs fois par jour aux plans 3D des chantiers en cours. Quelle classe de stockage Cloud Storage offre le meilleur compromis économique pour cet accès fréquent ?",
    "options": [
      "Standard",
      "Nearline",
      "Archive",
      "Coldline"
    ],
    "answer": 0,
    "explanation": "La classe Standard est conçue pour les données consultées fréquemment (« données chaudes ») sans frais de récupération ni durée minimale de conservation."
  },
  {
    "id": 254,
    "domain": "D2",
    "notion": "Cloud Storage & Classes de stockage",
    "q": "Une entreprise utilise la fonctionnalité « Autoclass » sur un bucket Cloud Storage contenant des millions de documents dont l'usage évolue de façon imprévisible. Quel est son intérêt ?",
    "options": [
      "Chiffrer automatiquement les images avec une clé publique.",
      "Déplacer automatiquement chaque objet vers la classe de stockage la plus économique (Standard -> Nearline -> Coldline -> Archive) selon son historique d'accès.",
      "Convertir tous les fichiers PDF en tables Cloud SQL.",
      "Supprimer tous les fichiers de plus de 10 Mo."
    ],
    "answer": 1,
    "explanation": "Autoclass ajuste automatiquement la classe de stockage de chaque objet en fonction de sa fréquence réelle d'accès pour optimiser la facture sans règles manuelles complexes."
  },
  {
    "id": 255,
    "domain": "D2",
    "notion": "Cloud Storage & Classes de stockage",
    "q": "Pour quelle situation la classe Cloud Storage « Nearline » est-elle spécifiquement tarifée par rapport à « Standard » et « Coldline » ?",
    "options": [
      "Données lues ou modifiées en moyenne moins d'une fois par mois (durée minimale 30 jours).",
      "Données archivées sur 10 ans sans aucun accès avant 365 jours.",
      "Base transactionnelle SQL à haute fréquence d'écriture.",
      "Données lues plusieurs fois par seconde en production."
    ],
    "answer": 0,
    "explanation": "Nearline vise un stockage peu coûteux pour des données consultées moins d'une fois tous les 30 jours (ex. sauvegardes mensuelles ou médias récents peu lus)."
  },
  {
    "id": 256,
    "domain": "D2",
    "notion": "Cloud Storage & Classes de stockage",
    "q": "Une société conserve des enregistrements de conformité qui ne sont consultés qu'environ une fois par trimestre pour des contrôles internes (durée minimale 90 jours). Quelle classe Cloud Storage choisir ?",
    "options": [
      "Coldline",
      "Memorystore Redis",
      "Disque persistant extrême",
      "Standard"
    ],
    "answer": 0,
    "explanation": "Coldline est optimisée pour les données consultées au plus une fois par trimestre (conservation minimale de 90 jours) avec un tarif de stockage inférieur à Nearline."
  },
  {
    "id": 257,
    "domain": "D2",
    "notion": "Cloud Storage & Classes de stockage",
    "q": "Quel piège tarifaire faut-il éviter si l'on stocke des fichiers très fréquemment lus dans la classe « Archive » ?",
    "options": [
      "La classe Archive a des frais de récupération et de suppression anticipée (avant 365 jours) plus élevés, rendant l'accès fréquent plus cher que Standard.",
      "Les données en classe Archive deviennent impossibles à chiffrer.",
      "Archive limite la taille maximale d'un fichier à 1 Mo.",
      "Archive ne fonctionne qu'en région américaine."
    ],
    "answer": 0,
    "explanation": "Bien que le prix au Go soit très bas en Archive, les frais d'accès par Go lu et la durée minimale de 365 jours la rendent coûteuse pour des données lues souvent."
  },
  {
    "id": 258,
    "domain": "D2",
    "notion": "Bases relationnelles (Cloud SQL, Spanner, AlloyDB)",
    "q": "Une grande banque en ligne exige une base relationnelle compatible PostgreSQL capable de fournir une disponibilité de 99,99 % et des performances analytiques/transactionnelles bien supérieures à PostgreSQL standard, avec intégration IA vectorielle. Quel service choisir ?",
    "options": [
      "Cloud Logging",
      "Memorystore for Memcached",
      "Cloud Storage Archive",
      "AlloyDB for PostgreSQL"
    ],
    "answer": 3,
    "explanation": "AlloyDB for PostgreSQL est un service entièrement géré compatible PostgreSQL conçu par Google pour les charges transactionnelles et analytiques exigeantes (99,99 % SLA, recherche vectorielle)."
  },
  {
    "id": 259,
    "domain": "D2",
    "notion": "Bases relationnelles (Cloud SQL, Spanner, AlloyDB)",
    "q": "Une chaîne hôtelière internationale veut que ses clients puissent réserver en temps réel depuis l'Europe, l'Asie et les Amériques sans risque de double réservation d'une même chambre, tout en évoluant à plusieurs millions d'utilisateurs. Quelle base choisir ?",
    "options": [
      "Un fichier CSV sur Cloud Storage",
      "Cloud Bigtable sans transactions globales",
      "Cloud SQL mono-zone sans réplication",
      "Cloud Spanner"
    ],
    "answer": 3,
    "explanation": "Cloud Spanner combine sémantique relationnelle SQL, cohérence transactionnelle forte à l'échelle mondiale et scalabilité horizontale sans limite pratique."
  },
  {
    "id": 260,
    "domain": "D2",
    "notion": "Bases relationnelles (Cloud SQL, Spanner, AlloyDB)",
    "q": "Une PME exploite une application e-commerce régionale adossée à MySQL 8 et souhaite déléguer les sauvegardes, la réplication et les correctifs sans modifier le code SQL de l'application. Quel service choisir ?",
    "options": [
      "Cloud Bigtable",
      "Pub/Sub",
      "Cloud SQL",
      "Dataproc"
    ],
    "answer": 2,
    "explanation": "Cloud SQL est le service managé idéal pour migrer facilement des bases MySQL, PostgreSQL ou SQL Server existantes avec sauvegardes et haute disponibilité automatisées."
  },
  {
    "id": 261,
    "domain": "D2",
    "notion": "NoSQL & Cache (Firestore, Bigtable, Memorystore)",
    "q": "Un jeu mobile multijoueur affiche les scores et profils de millions de joueurs avec synchronisation hors ligne sur iOS et Android et mises à jour instantanées sur les écrans. Quelle base NoSQL Google Cloud utiliser ?",
    "options": [
      "Firestore",
      "BigQuery Omni",
      "Cloud Storage Archive",
      "Dataproc"
    ],
    "answer": 0,
    "explanation": "Firestore est une base NoSQL orientée documents avec synchronisation en temps réel et prise en charge native du mode hors ligne pour applications mobiles et web."
  },
  {
    "id": 262,
    "domain": "D2",
    "notion": "NoSQL & Cache (Firestore, Bigtable, Memorystore)",
    "q": "Une société financière analyse des millions d'événements boursiers par seconde avec une latence inférieure à 10 millisecondes sur des pétaoctets de séries temporelles. Quelle base NoSQL répond à ce débit ?",
    "options": [
      "Cloud Bigtable",
      "Cloud Storage Coldline",
      "Cloud SQL",
      "Firestore"
    ],
    "answer": 0,
    "explanation": "Cloud Bigtable est une base NoSQL clé-valeur / large-colonne massivement scalable conçue pour les très gros volumes (> 1 To) et écritures/lectures à latence ultra-faible (IoT, finance, AdTech)."
  },
  {
    "id": 263,
    "domain": "D2",
    "notion": "NoSQL & Cache (Firestore, Bigtable, Memorystore)",
    "q": "Un site d'information subit des pics de trafic importants et sa base Cloud SQL est saturée par les mêmes requêtes de lecture d'articles populaires. Quel service placer devant la base pour accélérer les lectures en quelques microsecondes ?",
    "options": [
      "Transfer Appliance",
      "Looker Studio",
      "Memorystore (Redis / Valkey)",
      "Cloud Storage Archive"
    ],
    "answer": 2,
    "explanation": "Memorystore fournit un cache en mémoire managé (Redis/Valkey/Memcached) qui sert les données fréquemment lues en moins d'une milliseconde tout en soulageant la base principale."
  },
  {
    "id": 264,
    "domain": "D2",
    "notion": "BigQuery & BI (Looker)",
    "q": "Pourquoi BigQuery peut-il exécuter des requêtes analytiques sur des pétaoctets de données en quelques secondes sans que le client ne dimensionne de serveur ?",
    "options": [
      "Il fonctionne uniquement avec des disques locaux sur site.",
      "Il stocke les données dans la RAM du navigateur client.",
      "Son architecture serverless sépare le stockage colonnaire du moteur de calcul massivement parallèle (Dremel).",
      "Il limite les tables à 10 000 lignes maximum."
    ],
    "answer": 2,
    "explanation": "BigQuery est un entrepôt de données serverless qui sépare calcul et stockage, allouant dynamiquement des milliers de cœurs en parallèle pour chaque requête SQL."
  },
  {
    "id": 265,
    "domain": "D2",
    "notion": "BigQuery & BI (Looker)",
    "q": "Une entreprise possède déjà des entrepôts de données sur AWS S3 et Azure Blob Storage mais souhaite analyser toutes ses tables depuis l'interface BigQuery sans payer pour déplacer les données vers Google Cloud. Quelle fonctionnalité utiliser ?",
    "options": [
      "Cloud SQL",
      "Memorystore",
      "Transfer Appliance",
      "BigQuery Omni"
    ],
    "answer": 3,
    "explanation": "BigQuery Omni permet d'exécuter des requêtes BigQuery directement sur des données stockées dans AWS S3 ou Azure Blob Storage sans transfert de données coûteux."
  },
  {
    "id": 266,
    "domain": "D2",
    "notion": "BigQuery & BI (Looker)",
    "q": "Une direction commerciale veut s'assurer que le calcul du « chiffre d'affaires net » et du « taux de marge » soit strictement identique dans tous les tableaux de bord de l'entreprise grâce à une couche sémantique centralisée (LookML). Quel outil BI choisir ?",
    "options": [
      "Cloud Spanner",
      "Dataflow",
      "Looker",
      "Pub/Sub"
    ],
    "answer": 2,
    "explanation": "Looker intègre une couche sémantique gouvernée (LookML) versionnée sous Git garantissant des définitions de métriques uniques et fiables pour toute l'entreprise."
  },
  {
    "id": 267,
    "domain": "D2",
    "notion": "BigQuery & BI (Looker)",
    "q": "Quelle différence pratique distingue Looker Studio de la plateforme Looker Enterprise ?",
    "options": [
      "Looker Studio ne fonctionne qu'en ligne de commande.",
      "Looker Enterprise est exclusivement un outil de stockage objet.",
      "Looker Studio remplace Cloud Storage.",
      "Looker Studio permet de créer rapidement et gratuitement des tableaux de bord visuels connectés aux sources de données ; Looker Enterprise ajoute une couche sémantique LookML gouvernée et des workflows API avancés."
    ],
    "answer": 3,
    "explanation": "Looker Studio est idéal pour la visualisation libre-service rapide, tandis que Looker apporte une gouvernance sémantique centralisée à l'échelle de l'entreprise."
  },
  {
    "id": 268,
    "domain": "D2",
    "notion": "Data Lake & Data Warehouse",
    "q": "Une compagnie ferroviaire stocke d'abord ses logs bruts, images de rails et fichiers CSV sans schéma fixe dans Cloud Storage avant de transformer les données utiles vers BigQuery. Quel rôle joue Cloud Storage ici ?",
    "options": [
      "Lac de données (Data Lake)",
      "Serveur DNS",
      "Pare-feu applicatif",
      "Base relationnelle OLTP"
    ],
    "answer": 0,
    "explanation": "Cloud Storage sert de Data Lake évolutif et économique pour accueillir tous types de données brutes avant nettoyage et chargement analytique."
  },
  {
    "id": 269,
    "domain": "D2",
    "notion": "Data Lake & Data Warehouse",
    "q": "Quelle différence d'usage oppose une base OLTP (comme Cloud SQL) et un entrepôt OLAP (comme BigQuery) ?",
    "options": [
      "OLTP ne supporte pas le langage SQL ; OLAP ne fonctionne que hors ligne.",
      "OLAP sert à stocker uniquement des vidéos ; OLTP uniquement du texte.",
      "Il n'existe aucune différence technique ou financière.",
      "OLTP gère des transactions unitaires rapides en production (commandes, comptes) ; OLAP analyse des historiques massifs sur de longues périodes."
    ],
    "answer": 3,
    "explanation": "Les bases OLTP optimisent de nombreuses lectures/écritures rapides ligne par ligne, alors que les Data Warehouses OLAP agrègent de vastes volumes historiques en colonnes."
  },
  {
    "id": 270,
    "domain": "D2",
    "notion": "Pipelines & Streaming (Pub/Sub, Dataflow, Dataproc)",
    "q": "Une entreprise retail utilise déjà Apache Spark et Hadoop sur site avec de nombreux scripts PySpark existants et souhaite migrer ces traitements vers Google Cloud avec un minimum de réécriture. Quel service choisir ?",
    "options": [
      "Firestore",
      "BigQuery ML",
      "Dataproc",
      "Cloud Armor"
    ],
    "answer": 2,
    "explanation": "Dataproc est le service managé pour exécuter rapidement et à moindre coût des clusters Apache Spark, Hadoop, Hive et Presto existants."
  },
  {
    "id": 271,
    "domain": "D2",
    "notion": "Pipelines & Streaming (Pub/Sub, Dataflow, Dataproc)",
    "q": "Une fintech veut nettoyer, enrichir et détecter des anomalies en temps réel sur un flux continu de paiements en utilisant un pipeline unifié (streaming + batch) sans gérer de serveurs ni de dimensionnement de cluster. Quel service choisir ?",
    "options": [
      "Cloud SQL",
      "Cloud Storage Coldline",
      "Dataflow (basé sur Apache Beam)",
      "Looker Studio"
    ],
    "answer": 2,
    "explanation": "Dataflow est le service serverless de traitement de données en streaming et batch fondé sur Apache Beam avec mise à l'échelle automatique."
  },
  {
    "id": 272,
    "domain": "D2",
    "notion": "Pipelines & Streaming (Pub/Sub, Dataflow, Dataproc)",
    "q": "Lors d'une opération promotionnelle, une application de billetterie génère 10 fois plus de commandes que la normale. Quel service permet d'absorber ce pic de messages sans perte en découplant les producteurs des consommateurs ?",
    "options": [
      "Transfer Service",
      "AlloyDB",
      "Cloud DNS",
      "Pub/Sub"
    ],
    "answer": 3,
    "explanation": "Pub/Sub sert de tampon asynchrone mondialement scalable qui reçoit les événements à très haut débit et permet aux services consommateurs de les traiter à leur rythme."
  },
  {
    "id": 273,
    "domain": "D2",
    "notion": "Pipelines & Streaming (Pub/Sub, Dataflow, Dataproc)",
    "q": "Quelle différence distingue l'approche « ETL » de l'approche « ELT » courante avec BigQuery ?",
    "options": [
      "ETL n'utilise que des fichiers papier.",
      "Les deux acronymes signifient exactement la même chose.",
      "En ETL, on transforme les données avant le chargement ; en ELT, on charge les données brutes dans BigQuery puis on effectue les transformations en SQL à l'intérieur.",
      "ELT interdit tout nettoyage des données."
    ],
    "answer": 2,
    "explanation": "Grâce à la puissance de calcul de BigQuery, les architectures modernes pratiquent souvent l'ELT : chargement rapide des données brutes puis transformation directement dans l'entrepôt."
  },
  {
    "id": 274,
    "domain": "D2",
    "notion": "Migration & Gouvernance des données",
    "q": "Une société doit transférer 800 To de données médicales depuis un site isolé disposant d'une connexion Internet lente (20 Mbps). Quelle solution Google Cloud évite des mois de transfert réseau ?",
    "options": [
      "Commander une appliance physique chiffrée Transfer Appliance et la réexpédier à Google.",
      "Réduire la bande passante disponible.",
      "Utiliser Pub/Sub depuis le navigateur.",
      "Envoyer les fichiers par e-mail avec Gmail."
    ],
    "answer": 0,
    "explanation": "Transfer Appliance est un boîtier matériel chiffré de grande capacité destiné aux transferts massifs lorsque la bande passante réseau est insuffisante."
  },
  {
    "id": 275,
    "domain": "D2",
    "notion": "Migration & Gouvernance des données",
    "q": "Une entreprise possède déjà des téraoctets d'archives stockés dans Amazon S3 et veut les copier automatiquement chaque nuit vers Cloud Storage sans écrire de scripts personnalisés. Quel service utiliser ?",
    "options": [
      "Storage Transfer Service",
      "Memorystore",
      "Transfer Appliance",
      "Cloud Spanner"
    ],
    "answer": 0,
    "explanation": "Storage Transfer Service automatise et planifie les transferts en ligne de données depuis d'autres Clouds (AWS S3, Azure), des sources HTTP ou des systèmes de fichiers locaux."
  },
  {
    "id": 276,
    "domain": "D2",
    "notion": "Migration & Gouvernance des données",
    "q": "Une entreprise souhaite migrer sa base Oracle ou SQL Server sur site vers Cloud SQL avec un temps d'indisponibilité minimal (quasi nul) grâce à une réplication continue. Quel service Google Cloud facilite cette migration ?",
    "options": [
      "Looker",
      "Vertex AI Vision",
      "Database Migration Service (DMS)",
      "Cloud CDN"
    ],
    "answer": 2,
    "explanation": "Database Migration Service est un service serverless conçu pour migrer des bases sur site ou multi-Cloud vers Cloud SQL ou AlloyDB avec réplication continue."
  },
  {
    "id": 277,
    "domain": "D2",
    "notion": "Migration & Gouvernance des données",
    "q": "Une grande banque doit cataloguer l'ensemble de ses jeux de données répartis entre Cloud Storage et BigQuery, tracer leur lignage (data lineage) et appliquer des règles de qualité communes. Quel service répond à ce besoin ?",
    "options": [
      "Cloud Run",
      "Memorystore",
      "Cloud Armor",
      "Dataplex"
    ],
    "answer": 3,
    "explanation": "Dataplex est le tissu de données intelligent (data fabric) permettant de découvrir, gouverner, sécuriser et suivre le lignage et la qualité des données à travers lacs et entrepôts."
  },
  {
    "id": 278,
    "domain": "D2",
    "notion": "Cloud Storage & Classes de stockage",
    "q": "Une entreprise stocke des milliards de journaux de capteurs dont elle n'a besoin que pendant 12 mois avant suppression réglementaire définitive. Comment automatiser cette purge sans intervention manuelle ?",
    "options": [
      "Activer Cloud Armor.",
      "Configurer une règle de gestion du cycle de vie (Object Lifecycle Management) dans Cloud Storage pour supprimer les objets après 365 jours.",
      "Demander à un stagiaire de supprimer les fichiers chaque vendredi.",
      "Basculer les données dans Cloud Spanner."
    ],
    "answer": 1,
    "explanation": "Les règles Object Lifecycle Management permettent de changer automatiquement la classe d'un objet ou de le supprimer passé un certain âge."
  },
  {
    "id": 279,
    "domain": "D2",
    "notion": "Cloud Storage & Classes de stockage",
    "q": "Une institution financière doit conserver certains contrats signés pendant 5 ans avec la garantie technique stricte qu'aucun employé, pas même un administrateur, ne puisse les supprimer ou les modifier avant l'échéance. Quelle option activer sur Cloud Storage ?",
    "options": [
      "Un script client côté navigateur",
      "Une stratégie de conservation verrouillée (Bucket Lock / Retention Policy)",
      "La classe Standard sans chiffrement",
      "Un cache Memorystore"
    ],
    "answer": 1,
    "explanation": "Une politique de rétention verrouillée (Bucket Lock, modèle WORM) empêche toute suppression ou modification d'un objet avant la fin de la durée légale fixée."
  },
  {
    "id": 280,
    "domain": "D2",
    "notion": "Migration & Gouvernance des données",
    "q": "Quel terme désigne un système centralisé de stockage de fichiers partagés (NFS/SMB) requis par plusieurs machines virtuelles Compute Engine ou clusters GKE pour lire/écrire simultanément les mêmes répertoires ?",
    "options": [
      "Filestore (stockage fichier managé)",
      "BigQuery",
      "Cloud DNS",
      "Pub/Sub"
    ],
    "answer": 0,
    "explanation": "Filestore est un service de stockage de fichiers réseau entièrement géré (NFS), idéal pour les applications historiques ou partagées nécessitant un système de fichiers POSIX."
  },
  {
    "id": 281,
    "domain": "D2",
    "notion": "Bases relationnelles (Cloud SQL, Spanner, AlloyDB)",
    "q": "Comment Google Cloud qualifie-t-il les trois familles de stockage persistant fondamentales de toute architecture ?",
    "options": [
      "Stockage bloc (Persistent Disk), stockage fichier (Filestore) et stockage objet (Cloud Storage)",
      "DNS, VPN et Pare-feu",
      "GPU, TPU et CPU",
      "Stockage papier, disquette et CD-ROM"
    ],
    "answer": 0,
    "explanation": "Les trois types d'infrastructure de stockage sont : bloc (Persistent Disk attaché à une VM), fichier (Filestore NFS partagé) et objet (Cloud Storage accessible via HTTP)."
  },
  {
    "id": 282,
    "domain": "D2",
    "notion": "BigQuery & BI (Looker)",
    "q": "Un analyste souhaite entraîner un modèle de prévision des ventes directement sur ses tables BigQuery en utilisant uniquement des requêtes SQL, sans exporter les données ni coder en Python. Quel outil utilise-t-il ?",
    "options": [
      "BigQuery ML",
      "Cloud SQL",
      "Filestore",
      "Dataproc Hadoop"
    ],
    "answer": 0,
    "explanation": "BigQuery ML permet aux analystes de créer, entraîner et exécuter des modèles de Machine Learning directement dans BigQuery avec des requêtes SQL standard."
  },
  {
    "id": 283,
    "domain": "D2",
    "notion": "BigQuery & BI (Looker)",
    "q": "Quelle bonne pratique dans BigQuery permet de réduire fortement le coût et le temps d'exécution des requêtes analytiques portant souvent sur les 7 derniers jours d'un historique de 5 ans ?",
    "options": [
      "Dupliquer la table dans 50 projets différents.",
      "Tout stocker dans un seul gros champ texte JSON sans date.",
      "Partitionner la table par date et éviter `SELECT *` en ne sélectionnant que les colonnes utiles.",
      "Utiliser Cloud Storage Archive comme table principale sans cache."
    ],
    "answer": 2,
    "explanation": "Comme BigQuery est colonnaire et facture au volume de données scanné, le partitionnement par date et la sélection explicite des colonnes réduisent drastiquement le volume lu."
  },
  {
    "id": 284,
    "domain": "D2",
    "notion": "Pipelines & Streaming (Pub/Sub, Dataflow, Dataproc)",
    "q": "Une application agricole déploie 50 000 capteurs d'humidité en Europe et veut diffuser en temps réel leurs relevés vers des services d'alerte, d'archivage et d'analytique indépendamment les uns des autres. Quel outil sert de bus de messages central ?",
    "options": [
      "Pub/Sub",
      "Certificate Manager",
      "Filestore",
      "Cloud SQL"
    ],
    "answer": 0,
    "explanation": "Le modèle éditeur/abonné de Pub/Sub permet à plusieurs abonnés indépendants (analytique, alerting, archivage) de recevoir simultanément le même flux d'événements."
  },
  {
    "id": 285,
    "domain": "D2",
    "notion": "NoSQL & Cache (Firestore, Bigtable, Memorystore)",
    "q": "Une application web à fort trafic stocke des sessions utilisateurs temporaires qui doivent être lues et mises à jour en moins d'une milliseconde, sans besoin de conservation long terme sur disque dur. Quel service utiliser ?",
    "options": [
      "Memorystore",
      "BigQuery",
      "Cloud Storage Archive",
      "Transfer Appliance"
    ],
    "answer": 0,
    "explanation": "Memorystore (Redis/Valkey) conserve les sessions en mémoire RAM avec une latence sub-milliseconde."
  },
  {
    "id": 286,
    "domain": "D2",
    "notion": "Bases relationnelles (Cloud SQL, Spanner, AlloyDB)",
    "q": "Qu'apporte la garantie « ACID » (Atomicité, Cohérence, Isolation, Durabilité) d'une base relationnelle comme Cloud SQL ou Cloud Spanner dans un système bancaire ?",
    "options": [
      "La compression automatique des images JPEG.",
      "La suppression des droits IAM.",
      "L'affichage automatique de graphiques Looker.",
      "La certitude qu'un virement est exécuté intégralement ou annulé proprement, sans solde intermédiaire incohérent en cas de panne."
    ],
    "answer": 3,
    "explanation": "Les transactions ACID garantissent l'intégrité stricte des opérations critiques : pas de débit sans crédit correspondant, même en cas de défaillance simultanée."
  },
  {
    "id": 287,
    "domain": "D2",
    "notion": "Data Lake & Data Warehouse",
    "q": "Quelle évolution décrit le concept de « Data Lakehouse » sur Google Cloud ?",
    "options": [
      "Remplacer toutes les bases Cloud par des fichiers locaux Excel.",
      "Interdire les données non structurées.",
      "Supprimer la séparation entre compute et stockage.",
      "Combiner la flexibilité et le faible coût d'un Data Lake (Cloud Storage / formats ouverts comme Apache Iceberg) avec les performances et la gouvernance SQL d'un Data Warehouse (BigQuery / BigLake)."
    ],
    "answer": 3,
    "explanation": "Avec BigLake et le support des formats ouverts (Iceberg, Parquet) dans BigQuery, Google Cloud unifie Data Lake et Data Warehouse sous une gouvernance commune."
  },
  {
    "id": 288,
    "domain": "D2",
    "notion": "BigQuery & BI (Looker)",
    "q": "Une entreprise retail utilise BigQuery et souhaite intégrer des prévisions météo publiques et des données démographiques officielles sans gérer d'extractions manuelles. Quelle fonctionnalité Google Cloud utiliser ?",
    "options": [
      "Filestore",
      "Bare Metal Solution",
      "Analytics Hub / Jeux de données publics BigQuery",
      "Cloud VPN"
    ],
    "answer": 2,
    "explanation": "Analytics Hub et les jeux de données publics BigQuery permettent de s'abonner instantanément à des données externes partagées sans copier physiquement les données."
  },
  {
    "id": 289,
    "domain": "D2",
    "notion": "Pipelines & Streaming (Pub/Sub, Dataflow, Dataproc)",
    "q": "Une banque veut capturer automatiquement chaque nouvelle ligne ou mise à jour dans ses bases Oracle et PostgreSQL pour alimenter BigQuery en quasi-temps réel (Change Data Capture). Quel service utiliser ?",
    "options": [
      "Datastream",
      "Cloud Armor",
      "Cloud DNS",
      "Cloud Profiler"
    ],
    "answer": 0,
    "explanation": "Datastream est un service serverless de capture de changements (CDC) et de réplication continue depuis Oracle, MySQL, PostgreSQL ou SQL Server vers BigQuery ou Cloud Storage."
  },
  {
    "id": 290,
    "domain": "D2",
    "notion": "Migration & Gouvernance des données",
    "q": "Pourquoi dit-on que des données « silotées » pénalisent la qualité des analyses d'une entreprise ?",
    "options": [
      "Parce qu'elles augmentent automatiquement la sécurité réseau.",
      "Parce qu'elles rendent BigQuery plus rapide.",
      "Parce que chaque service dispose de versions incomplètes, contradictoires et souvent obsolètes de la réalité client.",
      "Parce que les données silotées coûtent systématiquement zéro euro."
    ],
    "answer": 2,
    "explanation": "Lorsque ventes, finance et support maintiennent des bases séparées non consolidées, les indicateurs divergent et les modèles d'IA manquent de contexte fiable."
  },
  {
    "id": 291,
    "domain": "D2",
    "notion": "Cloud Storage & Classes de stockage",
    "q": "Quelle durabilité annuelle Google Cloud conçoit-il pour les objets stockés dans Cloud Storage (toutes classes confondues) ?",
    "options": [
      "99,999999999 % (11 neufs de durabilité annuelle)",
      "50 % sur une zone unique",
      "75 % en classe Archive",
      "99 % (perte de 1 fichier sur 100 par an)"
    ],
    "answer": 0,
    "explanation": "Toutes les classes Cloud Storage (Standard, Nearline, Coldline, Archive) offrent la même durabilité conçue à 11 neufs (99,999999999 %) et la même API."
  },
  {
    "id": 292,
    "domain": "D2",
    "notion": "NoSQL & Cache (Firestore, Bigtable, Memorystore)",
    "q": "Une plateforme de streaming musical souhaite calculer et servir en temps réel des recommandations personnalisées à 20 millions d'abonnés en lisant des profils utilisateur à très haut débit et très faible latence (plusieurs dizaines de To). Quel service choisir ?",
    "options": [
      "Cloud Bigtable",
      "Cloud Storage Archive",
      "Looker Studio",
      "Cloud SQL mono-instance"
    ],
    "answer": 0,
    "explanation": "Cloud Bigtable excelle dans la personnalisation, les moteurs de recommandation et les profils utilisateurs à très grand volume et faible latence constante."
  },
  {
    "id": 293,
    "domain": "D2",
    "notion": "Bases relationnelles (Cloud SQL, Spanner, AlloyDB)",
    "q": "Une entreprise utilise Cloud SQL et constate que ses tableaux de bord de reporting ralentissent la base de production lorsqu'ils exécutent des lectures lourdes. Quelle fonctionnalité Cloud SQL atténue ce problème ?",
    "options": [
      "Ajouter des réplicas en lecture (Read Replicas) pour isoler le trafic analytique des écritures de production.",
      "Passer la base en classe Archive.",
      "Désactiver le chiffrement TLS.",
      "Supprimer les sauvegardes automatiques."
    ],
    "answer": 0,
    "explanation": "Les réplicas en lecture déchargent l'instance primaire en absorbant les requêtes de lecture intensives tout en préparant la haute disponibilité."
  },
  {
    "id": 294,
    "domain": "D2",
    "notion": "Pipelines & Streaming (Pub/Sub, Dataflow, Dataproc)",
    "q": "Une entreprise souhaite orchestrer de bout en bout une chaîne complexe de dépendances (déclencher Dataflow à 2h, lancer ensuite une requête BigQuery, puis rafraîchir un modèle Vertex AI) avec gestion des reprises sur erreur. Quel service d'orchestration choisir ?",
    "options": [
      "Cloud Armor",
      "Memorystore",
      "Cloud CDN",
      "Cloud Composer (basé sur Apache Airflow)"
    ],
    "answer": 3,
    "explanation": "Cloud Composer est un service managé fondé sur Apache Airflow conçu pour orchestrer des pipelines de données multi-services et hybrides."
  },
  {
    "id": 295,
    "domain": "D2",
    "notion": "BigQuery & BI (Looker)",
    "q": "Comment Google Cloud permet-il à des utilisateurs métiers non techniciens de poser des questions en langage naturel sur leurs données d'entreprise dans Looker ou BigQuery ?",
    "options": [
      "En désactivant toutes les permissions d'accès.",
      "En leur demandant d'écrire des pilotes noyau en C.",
      "Grâce aux assistants conversationnels Gemini intégrés (Gemini in BigQuery / Looker Conversational Analytics).",
      "Via Transfer Appliance."
    ],
    "answer": 2,
    "explanation": "Gemini intégré à BigQuery et Looker aide à générer du SQL, résumer des tableaux de bord et explorer les données en langage naturel tout en respectant les droits."
  },
  {
    "id": 296,
    "domain": "D2",
    "notion": "Cloud Storage & Classes de stockage",
    "q": "Une chaîne d'hôpitaux héberge des images médicales sensibles dans Cloud Storage pour deux régions géographiquement proches (par ex. Paris et Francfort) afin de résister à une panne régionale tout en garantissant la résidence européenne. Quelle localisation choisir ?",
    "options": [
      "Une configuration bi-région (Dual-region) en Europe.",
      "Un disque éphémère non persistant.",
      "Une multi-région US.",
      "Une zone unique hors d'Europe."
    ],
    "answer": 0,
    "explanation": "Une localisation Dual-region (bi-région) réplique les objets entre deux régions précises choisies par le client, combinant haute disponibilité géographique et conformité stricte."
  },
  {
    "id": 297,
    "domain": "D2",
    "notion": "Migration & Gouvernance des données",
    "q": "Qu'apporte la notion de « lignage des données » (Data Lineage) dans Dataplex ?",
    "options": [
      "Retracer l'origine exacte d'une donnée, ses transformations successives et les tableaux de bord qui l'utilisent afin de garantir sa fiabilité.",
      "Supprimer les journaux d'audit après 24 heures.",
      "Compresser automatiquement les vidéos MP4.",
      "Augmenter la vitesse du Wi-Fi interne."
    ],
    "answer": 0,
    "explanation": "Le lignage des données permet aux équipes data et conformité de comprendre d'où vient un chiffre et quel serait l'impact d'une modification en amont."
  },
  {
    "id": 298,
    "domain": "D2",
    "notion": "Types de données (Structurées, Semi-structurées, Non structurées)",
    "q": "Une base relationnelle classique gère parfaitement des lignes de factures clients (numéro, date, montant, ID client). Comment qualifie-t-on ce type de données ?",
    "options": [
      "Données structurées",
      "Flux vidéo brut",
      "Données non structurées",
      "Images binaires"
    ],
    "answer": 0,
    "explanation": "Les données organisées selon un schéma fixe en tables, lignes et colonnes sont des données structurées."
  },
  {
    "id": 299,
    "domain": "D2",
    "notion": "Bases relationnelles (Cloud SQL, Spanner, AlloyDB)",
    "q": "Une organisation utilise AlloyDB sur Google Cloud et souhaite exécuter exactement le même moteur compatible PostgreSQL à la périphérie dans ses propres usines hors ligne ou sur un autre Cloud. Quelle option répond à ce besoin ?",
    "options": [
      "Pub/Sub Lite",
      "Cloud Trace",
      "Cloud Storage Archive",
      "AlloyDB Omni"
    ],
    "answer": 3,
    "explanation": "AlloyDB Omni est l'édition téléchargeable d'AlloyDB permettant de l'exécuter sur site, en edge ou dans d'autres environnements Cloud."
  },
  {
    "id": 300,
    "domain": "D2",
    "notion": "NoSQL & Cache (Firestore, Bigtable, Memorystore)",
    "q": "Dans quel cas vaut-il mieux choisir Firestore plutôt que Cloud Bigtable ?",
    "options": [
      "Pour remplacer un Data Warehouse SQL de 500 To.",
      "Pour une application web/mobile manipulant des documents structurés flexibles avec requêtes riches et synchronisation temps réel client.",
      "Pour ingérer 5 pétaoctets de séries temporelles brutes issues de millions de capteurs industriels.",
      "Pour archiver des sauvegardes jamais lues pendant 10 ans."
    ],
    "answer": 1,
    "explanation": "Firestore est pensé pour les applications interactives orientées documents (temps réel, hors ligne), alors que Bigtable excelle sur les très gros volumes clé-valeur à latence ultra-faible."
  },
  {
    "id": 301,
    "domain": "D2",
    "notion": "Pipelines & Streaming (Pub/Sub, Dataflow, Dataproc)",
    "q": "Une entreprise veut préparer visuellement des fichiers CSV complexes envoyés par ses fournisseurs sans écrire de code de transformation, avant de les charger dans BigQuery. Quel outil libre-service utilise-t-elle ?",
    "options": [
      "Compute Engine Bare Metal",
      "Cloud Armor",
      "Cloud Data Fusion ou Dataprep",
      "Cloud KMS"
    ],
    "answer": 2,
    "explanation": "Cloud Data Fusion (intégration sans code) et Dataprep (préparation visuelle) facilitent le nettoyage et la transformation de données sans développement lourd."
  },
  {
    "id": 302,
    "domain": "D2",
    "notion": "BigQuery & BI (Looker)",
    "q": "Un retailer compare les ventes en temps réel de la journée dans un seul tableau de bord alimenté par un flux Dataflow vers BigQuery. Quel terme désigne l'analyse immédiate des événements dès leur arrivée ?",
    "options": [
      "La virtualisation Lift and Shift",
      "L'analytique en streaming (Streaming Analytics)",
      "L'archivage froid annuel",
      "La sauvegarde sur bande magnétique"
    ],
    "answer": 1,
    "explanation": "L'analytique en streaming permet de détecter des fraudes, ruptures de stock ou tendances commerciales en quelques secondes après l'événement."
  },
  {
    "id": 303,
    "domain": "D2",
    "notion": "Cloud Storage & Classes de stockage",
    "q": "Une entreprise stocke des rapports PDF accessibles uniquement par lien temporaire valable 15 minutes pour ses clients connectés, sans ouvrir tout le bucket au public. Quel mécanisme Cloud Storage utiliser ?",
    "options": [
      "Des URL signées (Signed URLs)",
      "La classe Archive sans authentification",
      "Le protocole FTP non chiffré",
      "Le rôle `allUsers` en lecture publique"
    ],
    "answer": 0,
    "explanation": "Une Signed URL fournit une autorisation cryptographique limitée dans le temps pour télécharger ou téléverser un objet précis sans exposer le bucket publiquement."
  },
  {
    "id": 304,
    "domain": "D2",
    "notion": "Data Lake & Data Warehouse",
    "q": "Pourquoi dit-on souvent que BigQuery « démocratise l'accès à la donnée » dans une organisation ?",
    "options": [
      "Parce qu'il supprime automatiquement toute sécurité sur les tables.",
      "Parce que toute personne maîtrisant le SQL standard ou posant une question via Gemini/Looker peut explorer des téraoctets sans attendre une équipe d'exploitation.",
      "Parce qu'il remplace les réseaux d'entreprise par des fichiers texte.",
      "Parce qu'il interdit les graphiques visuels."
    ],
    "answer": 1,
    "explanation": "Le caractère serverless de BigQuery, son SQL standard et son intégration à Looker/Gemini permettent aux métiers d'obtenir des réponses rapides sans dépendre d'infrastructures lourdes."
  },
  {
    "id": 305,
    "domain": "D2",
    "notion": "Migration & Gouvernance des données",
    "q": "Une entreprise possède déjà des fichiers Parquet sur Cloud Storage et souhaite les interroger directement avec BigQuery sans dupliquer les données dans un second système de stockage. Quel mécanisme emploie-t-elle ?",
    "options": [
      "Les tables BigLake / tables externes BigQuery",
      "L'envoi manuel par Transfer Appliance",
      "L'usage de Cloud DNS",
      "La création d'un cluster Cloud SQL par fichier"
    ],
    "answer": 0,
    "explanation": "BigLake permet à BigQuery (et à d'autres moteurs) d'interroger directement des formats ouverts (Parquet, ORC, Iceberg) sur Cloud Storage avec une gouvernance fine unifiée."
  },
  {
    "id": 306,
    "domain": "D2",
    "notion": "Bases relationnelles (Cloud SQL, Spanner, AlloyDB)",
    "q": "Dans quel scénario une entreprise doit-elle choisir Cloud Spanner plutôt que Cloud SQL ?",
    "options": [
      "Pour stocker des vidéos 4K brutes.",
      "Pour un système critique exigeant à la fois SQL relationnel, transactions ACID et mise à l'échelle horizontale sur plusieurs continents (ex. plus de 10 To ou écritures globales).",
      "Pour une petite application interne comptant 20 utilisateurs dans un seul pays.",
      "Pour mettre en cache des pages HTML statiques."
    ],
    "answer": 1,
    "explanation": "Cloud SQL répond parfaitement aux besoins régionaux classiques, tandis que Cloud Spanner est conçu pour la scalabilité horizontale et la cohérence forte à l'échelle mondiale."
  },
  {
    "id": 307,
    "domain": "D2",
    "notion": "Pipelines & Streaming (Pub/Sub, Dataflow, Dataproc)",
    "q": "Quelle différence fonctionnelle existe entre Pub/Sub et Dataflow dans un pipeline streaming Google Cloud ?",
    "options": [
      "Pub/Sub transporte et met en tampon les flux d'événements ; Dataflow transforme, agrège et enrichit ces événements.",
      "Les deux services remplissent exactement le même rôle.",
      "Pub/Sub est une base relationnelle SQL.",
      "Dataflow ne fonctionne qu'en mode batch annuel."
    ],
    "answer": 0,
    "explanation": "Pub/Sub assure l'ingestion et le transport asynchrone découplé ; Dataflow exécute la logique de transformation et d'agrégation en continu."
  },
  {
    "id": 308,
    "domain": "D2",
    "notion": "Cloud Storage & Classes de stockage",
    "q": "Un studio photo veut stocker ses clichés bruts des séances de la semaine en accès rapide, puis basculer automatiquement après 60 jours en Nearline et après 365 jours en Archive. Comment réaliser cela ?",
    "options": [
      "Exporter les photos vers Cloud Spanner.",
      "Créer un nouveau projet Google Cloud chaque semaine.",
      "Configurer des règles de cycle de vie (Lifecycle) sur le bucket ou activer Autoclass.",
      "Utiliser Memorystore Redis pour l'archivage à long terme."
    ],
    "answer": 2,
    "explanation": "Object Lifecycle Management et Autoclass automatisent ces transitions entre classes de stockage selon l'âge ou l'activité réelle des objets."
  },
  {
    "id": 309,
    "domain": "D2",
    "notion": "Migration & Gouvernance des données",
    "q": "Une entreprise retail connecte ses magasins physiques à Internet et veut analyser ensemble ses stocks en temps réel, sa météo locale et son trafic web. Pourquoi a-t-elle besoin d'un écosystème de données unifié ?",
    "options": [
      "Pour relier des signaux hétérogènes et générer des prévisions fiables (réapprovisionnement, anti-rupture) impossibles avec des fichiers isolés.",
      "Pour désactiver l'authentification des vendeurs.",
      "Pour augmenter artificiellement la latence de ses caisses.",
      "Pour remplacer BigQuery par des archives papier."
    ],
    "answer": 0,
    "explanation": "Croiser des sources internes et externes dans une plateforme unifiée crée une valeur décisionnelle bien supérieure à celle de chaque source prise isolément."
  },
  {
    "id": 310,
    "domain": "D2",
    "notion": "NoSQL & Cache (Firestore, Bigtable, Memorystore)",
    "q": "Quelle erreur d'architecture risquerait de coûter très cher si l'on stockait uniquement des fichiers vidéo de 2 Go chacun à l'intérieur d'une base relationnelle Cloud SQL ?",
    "options": [
      "Le stockage bloc de base de données coûte beaucoup plus cher et ralentit les sauvegardes qu'un stockage objet dans Cloud Storage référencé par URL.",
      "Cloud Storage ne peut pas stocker de fichiers de plus de 1 Mo.",
      "Cloud SQL ne fonctionne pas avec des requêtes SELECT.",
      "Les vidéos seraient automatiquement traduites en texte."
    ],
    "answer": 0,
    "explanation": "La bonne pratique consiste à stocker les médias lourds dans Cloud Storage (peu coûteux et optimisé pour les gros objets) et à enregistrer uniquement leurs métadonnées/URL dans la base."
  },
  {
    "id": 311,
    "domain": "D2",
    "notion": "BigQuery & BI (Looker)",
    "q": "Une équipe d'analystes souhaite conserver l'historique d'une table BigQuery telle qu'elle était il y a 3 heures suite à une suppression accidentelle de lignes. Quelle fonction native facilite ce retour arrière ?",
    "options": [
      "Cloud Armor",
      "Cloud Build",
      "Memorystore",
      "BigQuery Time Travel (requête sur un état passé jusqu'à 7 jours par défaut)"
    ],
    "answer": 3,
    "explanation": "BigQuery Time Travel permet d'interroger ou de restaurer les données d'une table telles qu'elles existaient dans une fenêtre récente configurable (jusqu'à 7 jours)."
  },
  {
    "id": 312,
    "domain": "D2",
    "notion": "Bases relationnelles (Cloud SQL, Spanner, AlloyDB)",
    "q": "Quel avantage concret offre un service de base de données managé comme Cloud SQL ou AlloyDB par rapport à installer soi-même PostgreSQL sur une VM Compute Engine ?",
    "options": [
      "L'absence totale de mot de passe ou de réseau.",
      "La suppression du langage SQL.",
      "Le droit d'ignorer le chiffrement des données sensibles.",
      "L'automatisation des sauvegardes, correctifs mineurs, bascules haute disponibilité et surveillance sans intervention manuelle."
    ],
    "answer": 3,
    "explanation": "Les services managés réduisent fortement la charge d'administration DBA (sauvegardes, patching, réplication HA), permettant aux équipes de se concentrer sur les données et les applications."
  },
  {
    "id": 313,
    "domain": "D2",
    "notion": "Pipelines & Streaming (Pub/Sub, Dataflow, Dataproc)",
    "q": "Une entreprise utilise Spark sur site avec des pics ponctuels de calcul de fin de mois et veut éviter de laisser tourner des serveurs coûteux à vide les 28 autres jours. Quelle fonctionnalité Dataproc utiliser ?",
    "options": [
      "Laisser un serveur physique allumé 24h/24 sur site.",
      "Exécuter les jobs sur Cloud DNS.",
      "Copier les logs dans Memorystore Redis.",
      "Des clusters éphémères (créés à la demande pour le job puis supprimés dès la fin) ou Dataproc Serverless."
    ],
    "answer": 3,
    "explanation": "En séparant le stockage (Cloud Storage) du calcul, Dataproc permet des clusters éphémères ou sans serveur (Dataproc Serverless) payés uniquement pendant l'exécution des tâches."
  },
  {
    "id": 314,
    "domain": "D2",
    "notion": "Data Lake & Data Warehouse",
    "q": "Lors d'une migration vers Google Cloud, pourquoi faut-il distinguer la « modernisation des données » d'une simple copie de fichiers bruts ?",
    "options": [
      "Parce que Cloud Storage refuse les anciens fichiers CSV.",
      "Parce que BigQuery supprime automatiquement les données copiées.",
      "Parce que les données sur site sont incompatibles avec l'encodage UTF-8.",
      "Parce que la simple copie conserve la dette technique et l'absence de gouvernance, tandis que la modernisation structure la qualité, l'accès temps réel et l'exploitabilité par l'IA."
    ],
    "answer": 3,
    "explanation": "Moderniser ses données signifie adopter des architectures serverless, gouvernées et temps réel pour transformer la donnée en avantage stratégique et alimenter l'IA."
  },
  {
    "id": 315,
    "domain": "D2",
    "notion": "Cloud Storage & Classes de stockage",
    "q": "Un site e-commerce veut servir des millions d'images produits dans le monde entier avec une haute disponibilité et des coûts réseau maîtrisés. Quelle architecture associer à Cloud Storage ?",
    "options": [
      "Envoyer les images par Cloud VPN à chaque visiteur.",
      "Placer Cloud CDN devant le bucket Cloud Storage (via un Load Balancer HTTPS).",
      "Héberger chaque image en base Cloud Spanner.",
      "Utiliser Cloud Storage Archive comme source directe du site web."
    ],
    "answer": 1,
    "explanation": "Associer Cloud Storage (classe Standard) à Cloud CDN met les images en cache en périphérie près des visiteurs, améliorant les temps de chargement et réduisant les sorties."
  },
  {
    "id": 316,
    "domain": "D2",
    "notion": "Migration & Gouvernance des données",
    "q": "Dans un écosystème data d'entreprise, quel rôle jouent les « métadonnées » gérées par Dataplex / Data Catalog ?",
    "options": [
      "Elles remplacent les mots de passe des administrateurs.",
      "Elles doublent le poids physique des fichiers stockés.",
      "Elles servent uniquement aux certificats TLS.",
      "Elles décrivent la structure, le propriétaire, la sensibilité (ex. PII) et la signification métier des tables et fichiers afin de faciliter recherche et gouvernance."
    ],
    "answer": 3,
    "explanation": "Les métadonnées (« données sur les données ») permettent aux analystes de trouver les bons jeux de données et aux équipes sécurité d'appliquer des règles d'accès adaptées."
  },
  {
    "id": 317,
    "domain": "D2",
    "notion": "BigQuery & BI (Looker)",
    "q": "Une entreprise utilise Looker pour intégrer des graphiques interactifs directement dans son portail client externe (Embedded Analytics). Quel avantage stratégique obtient-elle ?",
    "options": [
      "Exposer toutes les tables brutes internes sans contrôle d'accès.",
      "Offrir à ses propres clients des analyses fiables en temps réel directement dans son produit sans développer un moteur BI maison.",
      "Remplacer ses bases relationnelles par des fichiers PDF.",
      "Éviter l'utilisation d'API REST."
    ],
    "answer": 1,
    "explanation": "Looker facilite l'analytique embarquée (Powered by Looker) avec gestion fine des droits multi-tenants et couche sémantique sécurisée."
  },
  {
    "id": 318,
    "domain": "D2",
    "notion": "NoSQL & Cache (Firestore, Bigtable, Memorystore)",
    "q": "Quel type de données et de modèle d'accès caractérise Firestore par rapport à Cloud SQL ?",
    "options": [
      "Tables relationnelles rigides avec clés étrangères et procédures stockées SQL.",
      "Modèle NoSQL orienté collections et documents flexibles sans schéma rigide de jointures SQL complexes.",
      "Entrepôt colonnaire réservé aux requêtes batch de 100 To.",
      "Stockage exclusif sur bande magnétique."
    ],
    "answer": 1,
    "explanation": "Firestore organise les données en collections de documents JSON-like, très pratique lorsque la structure évolue rapidement côté front-end mobile/web."
  },
  {
    "id": 319,
    "domain": "D2",
    "notion": "Bases relationnelles (Cloud SQL, Spanner, AlloyDB)",
    "q": "Une entreprise souhaite chiffrer ses données dans Cloud SQL tout en conservant la maîtrise du cycle de vie de la clé dans Cloud KMS. Est-ce possible ?",
    "options": [
      "Oui, grâce aux clés de chiffrement gérées par le client (CMEK).",
      "Uniquement si la base est hébergée hors ligne.",
      "Uniquement en exportant la base en clair sur Internet.",
      "Non, Cloud SQL ne supporte aucun chiffrement."
    ],
    "answer": 0,
    "explanation": "Cloud SQL, BigQuery, Cloud Storage et la plupart des services data Google Cloud supportent le chiffrement par défaut et les clés CMEK gérées dans Cloud KMS."
  },
  {
    "id": 320,
    "domain": "D2",
    "notion": "Data Lake & Data Warehouse",
    "q": "Quel rôle synthétique résume l'enchaînement `Pub/Sub -> Dataflow -> BigQuery -> Looker` dans une architecture Google Cloud moderne ?",
    "options": [
      "Remplacer des serveurs de messagerie bureautique.",
      "Configurer des adresses IP et pare-feux réseau.",
      "Ingérer des événements temps réel, les nettoyer/transformer en flux, les analyser à grande échelle en SQL et les restituer aux métiers.",
      "Sauvegarder des disques durs sur site sur clé USB."
    ],
    "answer": 2,
    "explanation": "Ce pipeline classique couvre tout le cycle de vie de la donnée moderne : ingestion (Pub/Sub), traitement (Dataflow), entrepôt analytique (BigQuery) et restitution BI (Looker)."
  }
];
