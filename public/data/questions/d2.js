/**
 * Domaine 2 — Explorer la transformation des données avec Google Cloud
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
  }
];
