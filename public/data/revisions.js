/**
 * Données de révision et lexique bilingue Google Cloud Digital Leader.
 * Contenu issu des fiches de révision express et du lexique officiel des sigles.
 */
window.REVISIONS_DATA = {
  bilingualNotice: {
    title: "Pourquoi la maîtrise bilingue (Anglais / Français) est-elle indispensable ?",
    text: "L'examen officiel Google Cloud Certified - Cloud Digital Leader est rédigé initialement en anglais. Même si vous choisissez de passer l'examen en français, les termes techniques, les noms de services Google Cloud et la majorité des sigles restent systématiquement présentés sous leur forme anglophone (ex: IaaS, TCO, SLO, CMEK). Une parfaite compréhension du sigle en anglais associée à son équivalent conceptuel en français est la clé pour éviter les pièges de traduction et répondre avec précision aux questions de mise en situation décisionnelle."
  },

  domainSheets: [
    {
      id: "D1",
      title: "Domaine 1 : Transformation digitale avec Google Cloud",
      concepts: [
        {
          label: "CAPEX vs OPEX",
          text: "Le CAPEX (Capital Expenditure) concerne les investissements matériels lourds amortis sur le long terme (serveurs physiques, data centers). À l'inverse, l'OPEX (Operational Expenditure) correspond aux dépenses d'exploitation ajustables en fonction de la consommation réelle."
        },
        {
          label: "TCO (Total Cost of Ownership)",
          text: "Le coût global de possession intègre l'ensemble des dépenses directes et indirectes : matériel, foncier, climatisation, électricité, licences, maintenance et maintien en condition opérationnelle."
        },
        {
          label: "Modèles de déploiement",
          text: "Le Cloud Public repose sur une infrastructure partagée gérée par un tiers (Google). Le Cloud Privé est dédié à une seule organisation. Le Cloud Hybride combine un environnement sur site avec le Cloud public, tandis que le Multicloud associe plusieurs fournisseurs publics (GCP, AWS, Azure)."
        },
        {
          label: "Modèle de responsabilité partagée",
          text: "Google assure la sécurité du Cloud (infrastructures physiques, matériel, réseau, hyperviseurs), alors que le client reste responsable de la sécurité dans le Cloud (données, identités, configurations et code applicatif)."
        }
      ],
      products: [
        {
          label: "Régions",
          text: "Emplacements géographiques distincts regroupant au moins trois zones de disponibilité isolées."
        },
        {
          label: "Zones",
          text: "Périmètres de tolérance aux pannes situés au sein d'une région, interconnectés par un réseau à très faible latence."
        },
        {
          label: "Points de présence (PoP / Edge Locations)",
          text: "Points d'entrée du réseau mondial de Google facilitant le cache de contenu et l'accès rapide aux services Cloud via le réseau privé de Google."
        }
      ],
      goldenRule: "Pour garantir la haute disponibilité sans surcoût intercontinental, répartissez vos ressources sur plusieurs zones au sein d'une même région. Pour un plan de reprise d'activité (PRA), utilisez plusieurs régions.",
      classicTrap: "Penser que le passage au Cloud réduit automatiquement le TCO. L'optimisation passe par le passage de CAPEX à OPEX et la suppression du surdimensionnement (over-provisioning)."
    },
    {
      id: "D2",
      title: "Domaine 2 : Transformer son entreprise grâce aux données",
      concepts: [
        {
          label: "Types de données",
          text: "Les données structurées s'appuient sur des tables SQL fixes (Cloud SQL, Cloud Spanner). Les données semi-structurées utilisent JSON, XML ou NoSQL (Firestore, Bigtable). Les données non structurées regroupent les images, vidéos, fichiers audio ou PDF (Cloud Storage)."
        },
        {
          label: "OLTP vs OLAP",
          text: "L'OLTP (Online Transaction Processing) gère des transactions fréquentes et rapides en faibles volumes (commandes, paiements). L'OLAP (Online Analytical Processing) effectue des analyses massives sur des historiques de données (BigQuery)."
        },
        {
          label: "Data Lake vs Data Warehouse",
          text: "Un Data Lake stocke l'ensemble des données brutes, structurées ou non, à bas coût (Cloud Storage). Un Data Warehouse héberge des données structurées et modélisées pour la BI et les requêtes complexes (BigQuery)."
        },
        {
          label: "Lifecycle Management",
          text: "Automatisation sous Cloud Storage de la transition des objets vers des classes de stockage plus économiques en fonction de leur ancienneté."
        }
      ],
      products: [
        {
          label: "Cloud Storage",
          text: "Stockage objet unifié décliné en plusieurs classes (Standard, Nearline pour accès < 30j, Coldline pour accès < 90j, Archive pour accès < 365j, et Autoclass pour un ajustement automatique)."
        },
        {
          label: "Bases SQL",
          text: "Cloud SQL propose du SQL relationnel managé (PostgreSQL, MySQL, SQL Server), Cloud Spanner offre du SQL mondial à cohérence forte, et AlloyDB fournit une alternative PostgreSQL haute performance."
        },
        {
          label: "Bases NoSQL",
          text: "Firestore gère des documents JSON pour apps web/mobile, Cloud Bigtable traite du NoSQL clé-valeur à faible latence (IoT, séries temporelles), et Memorystore assure le cache en mémoire (Redis/Memcached)."
        },
        {
          label: "Analytique & Streaming",
          text: "BigQuery (Data Warehouse serverless multi-cloud), BigQuery Omni (analyse multi-cloud), Looker (BI), Pub/Sub (ingestion temps réel), Dataflow (traitement batch/stream unifié), Dataproc (clusters Spark/Hadoop) et Dataplex (gouvernance centralisée)."
        }
      ],
      goldenRule: "Besoins SQL à échelle mondiale + transactions ACID = Cloud Spanner. Analyse de téraoctets/pétaoctets de données en quelques secondes via du SQL standard = BigQuery.",
      classicTrap: "Confondre Bigtable et BigQuery. Bigtable sert pour l'écriture/lecture NoSQL ultra-rapide à faible latence (IoT) ; BigQuery sert pour l'analyse analytique décisionnelle."
    },
    {
      id: "D3",
      title: "Domaine 3 : Innover avec l'intelligence artificielle",
      concepts: [
        {
          label: "Hiérarchie de l'IA",
          text: "L'Intelligence Artificielle englobe le Machine Learning (apprentissage par les données), qui inclut le Deep Learning (réseaux de neurones profonds), lui-même à la base de l'IA Générative (création de texte, visuels ou code)."
        },
        {
          label: "Matériel accélérateur",
          text: "Les GPU (processeurs graphiques polyvalents) permettent le calcul parallèle massif, tandis que les TPU (Tensor Processing Units) sont des puces conçues par Google et optimisées spécifiquement pour le Deep Learning."
        },
        {
          label: "Niveaux d'adoption IA dans GCP",
          text: "Le Niveau 1 s'appuie sur des API pré-entraînées (vision, traduction, parole). Le Niveau 2 utilise BigQuery ML pour concevoir des modèles en SQL. Le Niveau 3 fait appel à AutoML pour entraîner des modèles sur-mesure sans code. Le Niveau 4 repose sur Vertex AI Custom Training pour les experts Data Science (Python, TensorFlow, PyTorch)."
        },
        {
          label: "Grounding & RAG (Retrieval-Augmented Generation)",
          text: "Technique connectant un modèle de langage (LLM) aux données vérifiées de l'entreprise afin d'éliminer les hallucinations et garantir l'exactitude des réponses."
        }
      ],
      products: [
        {
          label: "Modèles Gemini",
          text: "Modèles multimodaux de pointe intégrés directement dans l'écosystème Google."
        },
        {
          label: "Vertex AI Studio",
          text: "Environnement de travail dédié au test, au prototypage et au déploiement de modèles d'IA générative."
        },
        {
          label: "Solutions métiers pré-construites",
          text: "Document AI extrait automatiquement des informations de formulaires et factures ; Contact Center AI (CCAI) déploie des agents virtuels conversationnels pour le service client."
        },
        {
          label: "Principes de l'IA Responsable",
          text: "Ensemble d'engagements de Google garantissant le développement d'une IA équitable, sécurisée, rigoureuse et respectueuse de la vie privée."
        }
      ],
      goldenRule: "Si l'énoncé mentionne des équipes d'analystes connaissant uniquement le langage SQL = BigQuery ML.",
      classicTrap: "Recommander un modèle Custom Training quand une API prédéfinie ou AutoML suffit. Toujours privilégier la solution à moindre effort d'ingénierie."
    },
    {
      id: "D4",
      title: "Domaine 4 : Moderniser l'infrastructure et les applications",
      concepts: [
        {
          label: "Les 6 R de la migration",
          text: "Le Rehost (Lift & Shift) déplace les VM à l'identique. Le Replatform (Lift & Optimize) applique de légères optimisations (bases de données managées). Le Refactor réécrit l'application en microservices Cloud-native. Le Repurchase bascule vers un SaaS. Le Retain conserve temporairement l'application sur site, et le Retire supprime les systèmes obsolètes."
        },
        {
          label: "Conteneurs vs Machines Virtuelles (VM)",
          text: "Les VM virtualisent le matériel et embarquent un OS complet. Les conteneurs virtualisent le système d'exploitation, partagent le même noyau et restent très légers avec un démarrage quasi instantané."
        },
        {
          label: "Monolithe vs Microservices",
          text: "Passage d'une architecture monolithique rigide vers des microservices découplés et autonomes communiquant via des API."
        },
        {
          label: "Architectures Serverless",
          text: "Exécution de code déchargée de toute gestion d'infrastructure, proposant un auto-scaling automatique et une facturation à la consommation stricte (scale-to-zero)."
        }
      ],
      products: [
        { label: "Compute Engine", text: "Infrastructure en tant que service (IaaS), machines virtuelles personnalisables." },
        { label: "Google Cloud VMware Engine (GCVE)", text: "Migration des workloads VMware vers GCP sans réécriture." },
        { label: "Google Kubernetes Engine (GKE)", text: "Orchestration de conteneurs Kubernetes. GKE Standard : gestion fine des nœuds et des clusters par le client. GKE Autopilot : gestion intégrale de l'infrastructure des nœuds par Google." },
        { label: "Cloud Run", text: "Plateforme Serverless pour exécuter des conteneurs stateless (extinction à zéro quand il n'y a pas de trafic)." },
        { label: "Cloud Run functions (ex-Cloud Functions)", text: "Code événementiel Serverless (snippets de code déclenchés par des événements)." },
        { label: "App Engine", text: "Plateforme en tant que service (PaaS) pour applications web (Standard ou Flexible)." },
        { label: "GKE Enterprise (ex-Anthos)", text: "Gestion unifiée du multicloud et de l'hybride." },
        { label: "Apigee API Management", text: "Gestion, sécurisation et monétisation des API entreprise." }
      ],
      goldenRule: "Déploiement rapide de conteneurs sans gérer d'infrastructure = Cloud Run. Migration rapide de serveurs physiques/VMs sans changer le fonctionnement = Compute Engine (Rehost).",
      classicTrap: "Choisir GKE au lieu de Cloud Run lorsqu'aucune orchestration complexe de microservices n'est requise. Cloud Run offre une moindre charge opérationnelle."
    },
    {
      id: "D5",
      title: "Domaine 5 : Confiance et sécurité avec Google Cloud",
      concepts: [
        {
          label: "Triade CIA",
          text: "Principes fondamentaux reposant sur la Confidentialité, l'Intégrité et la Disponibilité (Availability)."
        },
        {
          label: "Zero Trust & BeyondCorp Enterprise",
          text: "Modèle de sécurité refusant tout accès implicite, même depuis le réseau interne, en contrôlant continuellement l'identité et le contexte de l'appareil."
        },
        {
          label: "IAM (Identity and Access Management)",
          text: "L'Authentification valide l'identité (Cloud Identity, SSO, MFA). L'Autorisation détermine les droits via des rôles. Le Principe du moindre privilège restreint les accès au strict nécessaire."
        },
        {
          label: "Hiérarchie des ressources",
          text: "Structure organisée en Organisation > Dossiers > Projets > Ressources, où les règles de sécurité s'appliquent par héritage descendant."
        }
      ],
      hierarchyDiagram: `[ Organisation ] (Racine de l'entreprise)
 ├── [ Dossier : Finance ]
 │   └── [ Projet : Facturation ] -> (Ressources : Cloud SQL, Buckets)
 └── [ Dossier : Ingénierie ]
     └── [ Projet : App-Mobile ]  -> (Ressources : Compute Engine, GKE)`,
      products: [
        { label: "Rôles IAM", text: "Rôles Primitifs (Viewer, Editor, Owner - déconseillés en production), Prédéfinis (spécifiques à chaque service, recommandés) et Personnalisés (sur-mesure)." },
        { label: "Organization Policies", text: "Directives contraignantes appliquées au niveau de l'organisation (par exemple, interdiction d'IP publiques)." },
        { label: "Chiffrement des données", text: "Par défaut, Google chiffre les données au repos et en transit. Avec CMEK, le client gère ses clés via Cloud KMS. Avec CSEK, le client fournit ses propres clés. Le Confidential Computing protège quant à lui les données directement en cours d'utilisation au niveau matériel." },
        { label: "Services de protection", text: "Secret Manager (gestion des secrets), Cloud Armor (WAF/anti-DDoS), Identity-Aware Proxy (accès web/SSH sécurisé sans VPN), VPC Service Controls (prévention des fuites de données), Security Command Center (supervision des vulnérabilités) et Assured Workloads (conformité et souveraineté)." }
      ],
      goldenRule: "L'héritage des permissions dans la hiérarchie GCP est permissif : si un rôle est accordé au niveau du Dossier, il ne peut pas être révoqué au niveau du Projet enfant.",
      classicTrap: "Utiliser des rôles primitifs (Owner/Editor) pour des tâches d'administration quotidiennes. L'examen exige systématiquement l'application de rôles prédéfinis respectant le moindre privilège."
    },
    {
      id: "D6",
      title: "Domaine 6 : Opérations Google Cloud & FinOps",
      concepts: [
        {
          label: "Modèles de réduction de coûts Compute",
          text: "Le Pay-as-you-go facture à la seconde sans engagement. Les Sustained Use Discounts (SUD) appliquent des remises automatiques pour une utilisation continue. Les Committed Use Discounts (CUD) offrent jusqu'à 70 % de réduction contre un engagement de 1 ou 3 ans. Les Spot VMs proposent des instances inutilisées à des prix réduits jusqu'à 91 %, sous réserve d'interruption."
        },
        {
          label: "Gestion financière (FinOps)",
          text: "Les Budgets & Alertes notifient par e-mail en cas de dépassement sans couper les services. Les Quotas bloquent la création de ressources pour éviter les abus. Les Labels étiquettent les ressources pour détailler les coûts, tandis que l'Export Billing envoie les données de facturation vers BigQuery."
        },
        {
          label: "Métriques SRE & Fiabilité",
          text: "Un SLI mesure la performance réelle. Le SLO fixe la cible interne. Le SLA constitue le contrat d'engagement client assorti de pénalités. L'Error Budget correspond à la marge d'erreur autorisée. Enfin, RPO et RTO définissent respectivement la perte de données et le temps d'arrêt acceptables."
        },
        {
          label: "Plans de support Customer Care",
          text: "Déclinés en offres Basic (gratuit), Standard (réponse sous 4h), Enhanced (réponse sous 1h) et Premium (réponse en 15 min sur incidents critiques avec un TAM dédié)."
        }
      ],
      products: [
        { label: "Google Cloud Operations Suite", text: "Cloud Monitoring (supervision/dashboards), Cloud Logging (centralisation des journaux), Cloud Trace (analyse de latence), Cloud Profiler (optimisation du code CPU/mémoire)." },
        { label: "Carbon Footprint", text: "Suivi de l'empreinte carbone des infrastructures GCP." }
      ],
      goldenRule: "Si l'objectif est de couper net les coûts en cas de dépassement, un simple Budget + Alerte ne suffit pas : il faut associer l'alerte à une notification Pub/Sub déclenchant une fonction d'arrêt automatique.",
      classicTrap: "Confondre Spot VMs et CUDs. Les Spot VMs conviennent uniquement aux traitements tolérants aux pannes (batch, calculs distribués) et non aux bases de données ou serveurs web de production."
    }
  ],

  comparisonTables: [
    {
      title: "Tableau 1 : IaaS vs PaaS vs SaaS & Responsabilité Partagée",
      headers: ["Modèle", "Responsabilité Client", "Responsabilité Google", "Services GCP", "Mots-clés QCM"],
      rows: [
        ["IaaS", "OS, Middleware, Runtime, Données, Apps, Réseau virtuel", "Matériel, Hyperviseur, Data Center physique", "Compute Engine, VPC", "Contrôle total, Migration Lift & Shift, OS sur-mesure"],
        ["PaaS", "Code applicatif, Données, Configuration d'app", "OS, Runtime, Middleware, Matériel, Auto-scaling", "App Engine, Cloud Run", "Focus sur le code, zéro gestion d'OS, déploiement rapide"],
        ["SaaS", "Configuration des utilisateurs, Accès, Données", "Tout l'empilement applicatif et matériel", "Google Workspace, BigQuery (Serverless)", "Clé en main, consommation directe, aucune infrastructure"]
      ]
    },
    {
      title: "Tableau 2 : Les 4 classes de stockage Cloud Storage",
      headers: ["Classe", "Fréquence d'accès", "Durée minimale", "Coût stockage", "Coût accès", "Cas d'usage type"],
      rows: [
        ["Standard", "Très fréquente (plusieurs fois/jour)", "Aucune", "Plus élevé", "Aucun", "Site web, streaming, fichiers de travail quotidiens"],
        ["Nearline", "Rare (< 1 fois par mois)", "30 jours", "Faible", "Faible", "Sauvegardes mensuelles, rapports récurrents"],
        ["Coldline", "Très rare (< 1 fois par trimestre)", "90 jours", "Très faible", "Moyen", "Reprise d'activité (PRA), archives réglementaires"],
        ["Archive", "Exceptionnelle (< 1 fois par an)", "365 jours", "Extrêmement bas", "Élevé", "Archivage légal, données historiques à long terme"]
      ]
    },
    {
      title: "Tableau 3 : Choisir la bonne base de données ou solution analytique",
      headers: ["Produit", "Type de données", "Modèle", "Scalabilité", "Cas d'usage principal"],
      rows: [
        ["Cloud SQL", "Structurées", "Relationnel (SQL)", "Régionale (Verticale/Horizontale)", "Applications web, ERP, CRM régionaux (< 6 TB)"],
        ["Cloud Spanner", "Structurées", "Relationnel (SQL)", "Mondiale (Horizontale)", "Système bancaire mondial, réservations internationales"],
        ["AlloyDB", "Structurées", "Relationnel (PostgreSQL)", "Régionale haute performance", "Workloads PostgreSQL d'entreprise très exigeants"],
        ["Firestore", "Semi-structurées", "NoSQL (Document JSON)", "Automatique (Horizontale)", "Applications mobiles, synchronisation en temps réel"],
        ["Cloud Bigtable", "Structurées / Semi", "NoSQL (Clé-valeur)", "Massive (Petabytes, faible latence)", "Séries temporelles, IoT, télématique, adtech"],
        ["Memorystore", "En mémoire", "NoSQL (In-Memory)", "Élevée (Ultra-rapide)", "Cache d'application, gestion de sessions utilisateur"],
        ["BigQuery", "Structurées / Semi", "Data Warehouse OLAP", "Massive (Petabytes, Serverless)", "Analyse décisionnelle, Business Intelligence, Big Data"]
      ]
    },
    {
      title: "Tableau 4 : Choisir la bonne solution IA selon le besoin et les compétences",
      headers: ["Solution", "Compétences requises", "Effort de développement", "Cas d'usage idéal"],
      rows: [
        ["API Pré-entraînées", "Aucune (Appels REST)", "Minimal", "Reconnaissance d'images, traduction, synthèse vocale standard"],
        ["BigQuery ML", "SQL de base", "Très faible", "Prédictions/Classifications directement sur les données du Data Warehouse"],
        ["AutoML", "Aucune en ML (No-code)", "Faible", "Modèles personnalisés basés sur vos propres données nettoyées"],
        ["Vertex AI Custom", "Data Science avancée", "Élevé", "Réseaux de neurones sur-mesure (TensorFlow/PyTorch) avec contrôle total"],
        ["Document AI", "Aucune", "Minimal", "Extraction automatique de texte et structures dans des PDF/factures"],
        ["Contact Center AI", "Configuration métier", "Moyen", "Chatbots et agents virtuels vocaux pour le service client"],
        ["Gemini / RAG", "Prompt Engineering", "Moyen", "Recherche documentaire interne sans hallucination, génération de contenu"]
      ]
    },
    {
      title: "Tableau 5 : Choisir la bonne plateforme Compute",
      headers: ["Service", "Type de charge", "Niveau de contrôle", "Modèle de facturation", "Cas d'usage type"],
      rows: [
        ["Compute Engine", "Tout type (VMs)", "Max (accès Root/OS)", "À la seconde / CUDs / Spot", "Applications héritées, OS spécifiques"],
        ["GCVE", "Machines virtuelles VMware", "Élevé (vSphere)", "À la réservation", "Migration d'infrastructures VMware existantes"],
        ["GKE Standard", "Conteneurs Kubernetes", "Moyen (Nœuds & Pods)", "Par nœud actif", "Orchestration Kubernetes complexe sur-mesure"],
        ["GKE Autopilot", "Conteneurs Kubernetes", "Faible (Pods uniquement)", "Par Pod consommé", "Kubernetes managé sans gestion de clusters"],
        ["Cloud Run", "Conteneurs HTTP stateless", "Faible", "Scale-to-zero (au millier de requêtes)", "Microservices web modernisés, API REST"],
        ["App Engine", "Applications web", "Minimal", "Selon l'instance / Scale-to-zero", "Applications web Web-first sans conteneur"],
        ["Cloud Run functions", "Scripts événementiels", "Minimal", "À l'exécution (en ms)", "Traitement d'images à l'upload, webhooks"]
      ]
    },
    {
      title: "Tableau 6 : Optimiser les coûts Compute & Piloter la fiabilité SRE",
      headers: ["Mécanisme / Métrique", "Définition / Fonction", "Engagement", "Impact financier / Opérationnel"],
      rows: [
        ["SUD (Sustained Use)", "Remise automatique sur Compute Engine", "Aucun", "Réduction progressive du prix jusqu'à 30%"],
        ["CUD (Committed Use)", "Remise en échange d'un engagement de volume", "1 ou 3 ans", "Jusqu'à 57% à 70% d'économie"],
        ["Spot VMs", "Instances Compute Engine excédentaires", "Interruption sous 30s", "60% à 91% d'économie (pour batch non critique)"],
        ["SLI", "Mesure factuelle de la performance", "Indique le niveau actuel", "Métrique technique brute"],
        ["SLO", "Objectif de niveau de service interne", "Cible pour l'équipe", "Définit l'Error Budget"],
        ["SLA", "Engagement contractuel client", "Juridique / Commercial", "Pénalités financières en cas de dépassement"],
        ["RPO / RTO", "Perte de données / Temps de coupure", "Plan de continuité", "Dimensionne la stratégie de sauvegarde/backup"]
      ]
    }
  ],

  duels: [
    { num: 1, a: "Cloud SQL", b: "Cloud Spanner", diff: "Cloud SQL est une base relationnelle traditionnelle (régionale, max quelques TB). Spanner est une base relationnelle internationale à échelle mondiale avec cohérence forte." },
    { num: 2, a: "BigQuery", b: "Cloud Bigtable", diff: "BigQuery est un Data Warehouse OLAP pour requêtes analytiques complexes (SQL). Bigtable est un magasin NoSQL clé-valeur OLTP/Stream à très faible latence pour volumes massifs." },
    { num: 3, a: "Cloud Storage", b: "Firestore", diff: "Cloud Storage stocke des fichiers/objets non structurés (PDF, images). Firestore stocke des documents JSON semi-structurés pour applications web/mobile." },
    { num: 4, a: "GKE", b: "Cloud Run", diff: "GKE gère des clusters Kubernetes complets avec orchestration complexe. Cloud Run exécute des conteneurs simples de manière Serverless sans gestion de cluster." },
    { num: 5, a: "App Engine", b: "Cloud Run functions", diff: "App Engine héberge une application web complète. Cloud Run functions exécute de petits blocs de code déclenchés par des événements ponctuels." },
    { num: 6, a: "Dataflow", b: "Dataproc", diff: "Dataflow est Serverless pour les pipelines Apache Beam (streaming/batch). Dataproc gère des clusters Hadoop/Spark existants à migrer." },
    { num: 7, a: "Cloud Armor", b: "Pare-feu VPC", diff: "Cloud Armor est un WAF/anti-DDoS qui protège en couche 7 (HTTP/HTTPS). Les règles de pare-feu VPC filtrent le trafic réseau aux couches 3/4 (IP/Ports)." },
    { num: 8, a: "IAP (Identity-Aware Proxy)", b: "VPN Traditionnel", diff: "IAP vérifie l'identité et le contexte utilisateur pour accéder à une application sans ouvrir le réseau. Le VPN donne un accès complet au segment réseau." },
    { num: 9, a: "Cloud KMS", b: "Secret Manager", diff: "Cloud KMS gère et stocke des clés de chiffrement. Secret Manager stocke des secrets applicatifs (mots de passe, jetons API, certificats)." },
    { num: 10, a: "Budgets & Alertes", b: "Quotas", diff: "Les alertes de budget envoient des e-mails sans couper les ressources. Les quotas bloquent physiquement la création de nouvelles ressources pour éviter les surcoûts." },
    { num: 11, a: "CUD", b: "SUD", diff: "Le CUD nécessite un engagement explicite d'utilisation sur 1 ou 3 ans. Le SUD est une remise accordée automatiquement sans engagement si la VM tourne en continu." },
    { num: 12, a: "SLO", b: "SLA", diff: "Le SLO est la cible technique interne recommandée par le SRE. Le SLA est le contrat d'engagement légal envers le client prévoyant des compensations." }
  ],

  reflexes: [
    { clue: "\"SQL relationnel mondial\", \"cohérence forte internationale\"", target: "Cloud Spanner" },
    { clue: "\"Data Warehouse serverless\", \"requêtes SQL sur pétaoctets\"", target: "BigQuery" },
    { clue: "\"Faible latence\", \"données IoT\", \"séries temporelles\", \"NoSQL massifs\"", target: "Cloud Bigtable" },
    { clue: "\"Sauvegarde longue durée à très bas coût\", \"accès une fois par an\"", target: "Cloud Storage Archive" },
    { clue: "\"Conteneur sans gestion de serveurs\", \"scale-to-zero\"", target: "Cloud Run" },
    { clue: "\"Migration de cluster Hadoop / Spark existant\"", target: "Dataproc" },
    { clue: "\"Pipeline de traitement streaming et batch unifié\"", target: "Dataflow" },
    { clue: "\"Ingestion de messages en temps réel\", \"pub/sub de messages\"", target: "Pub/Sub" },
    { clue: "\"Protection WAF\", \"attaques DDoS au niveau HTTP\"", target: "Cloud Armor" },
    { clue: "\"Accès Zero Trust aux applications sans VPN\"", target: "BeyondCorp / Identity-Aware Proxy (IAP)" },
    { clue: "\"Stockage de mots de passe, clés d'API et jetons\"", target: "Secret Manager" },
    { clue: "\"Découpage organisationnel par filiale ou environnement\"", target: "Dossiers (Folders)" },
    { clue: "\"Limiter géographiquement la création de ressources\"", target: "Organization Policies" },
    { clue: "\"Analyse d'images sans compétences en Machine Learning\"", target: "Cloud Vision API" },
    { clue: "\"Créer des modèles de Machine Learning en SQL\"", target: "BigQuery ML" },
    { clue: "\"Entraînement de modèles IA sur-mesure sans coder\"", target: "AutoML" },
    { clue: "\"Agents conversationnels pour centres d'appels\"", target: "Contact Center AI (CCAI)" },
    { clue: "\"Puces matérielles spécialisées pour le Deep Learning\"", target: "TPU (Tensor Processing Unit)" },
    { clue: "\"Garantir des réponses IA basées sur les données internes\"", target: "Grounding / RAG" },
    { clue: "\"Passer d'un modèle CAPEX à OPEX\"", target: "Cloud Computing (Modèle à l'usage)" },
    { clue: "\"Réduction de coût pour workload tournant 24/7 sur 3 ans\"", target: "Committed Use Discounts (CUD)" },
    { clue: "\"Calculs tolérants aux pannes à prix cassé (-80%)\"", target: "Spot VMs" },
    { clue: "\"Savoir quelle ressource génère des coûts par équipe\"", target: "Labels & Export Billing" },
    { clue: "\"Éviter de bloquer un projet par surconsommation de ressources\"", target: "Quotas" },
    { clue: "\"Supervision centralisée et métriques de performance\"", target: "Cloud Monitoring" },
    { clue: "\"Centralisation et analyse des journaux système\"", target: "Cloud Logging" },
    { clue: "\"Migration de machines virtuelles sans modification (Lift & Shift)\"", target: "Compute Engine / Rehost" },
    { clue: "\"Environnement Kubernetes entièrement managé au Pod\"", target: "GKE Autopilot" },
    { clue: "\"Gestion globale des API d'entreprise et monétisation\"", target: "Apigee API Management" },
    { clue: "\"Accès temporaire et sécurisé pour un utilisateur sans compte Google\"", target: "Cloud Identity / IAM" },
    { clue: "\"Chiffrement avec clés contrôlées directement par le client\"", target: "Cloud KMS / CMEK" },
    { clue: "\"Support technique d'urgence sous 15 minutes avec TAM\"", target: "Premium Support" },
    { clue: "\"Calculer le coût total d'une architecture avant migration\"", target: "Google Cloud Pricing Calculator" },
    { clue: "\"Visualisation de données et rapports d'entreprise analytiques\"", target: "Looker" },
    { clue: "\"Isolation complète de données souveraines par contraintes de conformité\"", target: "Assured Workloads" }
  ],

  glossary: [
    { term: "Audit Logs (Journaux d'audit)", def: "Traces enregistrant qui a fait quoi, où et quand dans Google Cloud." },
    { term: "Auto-scaling (Mise à l'échelle automatique)", def: "Capacité d'un système à ajuster automatiquement ses ressources en fonction de la charge." },
    { term: "Availability Zone (Zone de disponibilité)", def: "Zone d'isolation au sein d'une région Google Cloud." },
    { term: "Billing Account (Compte de facturation)", def: "Structure liée à un moyen de paiement qui règle la consommation des projets GCP." },
    { term: "Blob (Binary Large Object)", def: "Fichier de données non structurées stocké dans Cloud Storage." },
    { term: "Cloud Identity", def: "Solution Identity-as-a-Service pour gérer les utilisateurs et groupes d'entreprise." },
    { term: "Cloud KMS (Key Management Service)", def: "Service de gestion des clés de chiffrement cryptographiques." },
    { term: "Cold Storage (Stockage froid)", def: "Classes de stockage destinées aux données rarement consultées." },
    { term: "Container (Conteneur)", def: "Unité logicielle empaquetant le code et ses dépendances." },
    { term: "Data Lake (Lac de données)", def: "Répertoire centralisé stockant des données brutes structurées et non structurées." },
    { term: "Data Warehouse (Entrepôt de données)", def: "Base de données optimisée pour l'analyse et la BI (ex: BigQuery)." },
    { term: "DDoS Protection (Protection anti-DDoS)", def: "Sécurité contre les attaques par déni de service distribué." },
    { term: "Error Budget (Budget d'erreur)", def: "Pourcentage maximal de pannes tolérées défini par le SLO." },
    { term: "Folder (Dossier)", def: "Élément de hiérarchie permettant de regrouper des projets ou d'autres dossiers." },
    { term: "Footprint (Empreinte)", def: "Mesure de l'impact environnemental ou de l'espace mémoire d'un composant." },
    { term: "Grounding (Ancrage)", def: "Processus de liaison d'un modèle d'IA à des sources d'informations réelles et vérifiables." },
    { term: "IAM Role (Rôle IAM)", def: "Ensemble de permissions attribuées à un utilisateur ou un service." },
    { term: "Identity-Aware Proxy (IAP)", def: "Contrôle d'accès basé sur l'identité pour les applications web sans VPN." },
    { term: "Instance (Instance)", def: "Machine virtuelle hébergée sur Compute Engine." },
    { term: "Lift and Shift (Transposition)", def: "Migration d'une application vers le Cloud sans modification architecturale." },
    { term: "Load Balancer (Répartiteur de charge)", def: "Service distribuant le trafic entrant sur plusieurs instances." },
    { term: "Managed Service (Service managé)", def: "Service dont la maintenance opérationnelle est assurée par le fournisseur Cloud." },
    { term: "Microservices", def: "Architecture découpant une application en services autonomes et indépendants." },
    { term: "Multicloud", def: "Stratégie utilisant les services de plusieurs fournisseurs de Cloud public." },
    { term: "Nearline", def: "Classe de stockage d'objets consultés moins d'une fois par mois." },
    { term: "Node (Nœud)", def: "Machine virtuelle ou physique faisant partie d'un cluster Kubernetes." },
    { term: "On-premises (Sur site)", def: "Infrastructures informatiques hébergées localement par l'entreprise." },
    { term: "Organization Policy (Politique d'organisation)", def: "Règle de restriction appliquée centralement sur la hiérarchie GCP." },
    { term: "Pay-as-you-go (Paiement à l'usage)", def: "Modèle de tarification où l'on ne paie que les ressources consommées." },
    { term: "Preemptible / Spot VM", def: "Instance éphémère vendue à prix très réduit mais pouvant être interrompue." },
    { term: "Quota", def: "Limite imposée sur la quantité de ressources qu'un projet peut consommer." },
    { term: "Region (Région)", def: "Zone géographique distincte composée d'au moins 3 zones." },
    { term: "Resource (Ressource)", def: "Élément individuel créé sur GCP (VM, bucket, base de données)." },
    { term: "Scale to zero (Extinction à zéro)", def: "Capacité d'un service serverless à ne rien consommer s'il n'y a aucun trafic." },
    { term: "Shared Responsibility (Responsabilité partagée)", def: "Répartition de la sécurité entre Google et le client." },
    { term: "SLA (Service Level Agreement)", def: "Contrat définissant la qualité de service et les pénalités si la cible n'est pas atteinte." },
    { term: "SLO (Service Level Objective)", def: "Cible de performance interne définie par l'équipe technique." },
    { term: "SRE (Site Reliability Engineering)", def: "Discipline appliquant les principes du développement logiciel aux opérations réseau/système." },
    { term: "Stateless (Sans état)", def: "Application qui ne conserve pas de données de session entre deux requêtes." },
    { term: "TCO (Total Cost of Ownership)", def: "Estimation financière intégrant les coûts directs et indirects d'une infrastructure." }
  ],

  acronyms: [
    // Domaine 1
    { domain: "D1", sigle: "CAPEX", en: "Capital Expenditure", fr: "Dépenses d'investissement (en capital)", desc: "Achat initial de matériel physique (serveurs, datacenters) amorti sur 3 à 5 ans. Exemple : Acheter 20 serveurs à 100 000 € avant même de lancer son site web." },
    { domain: "D1", sigle: "OPEX", en: "Operational Expenditure", fr: "Dépenses d'exploitation (opérationnelles)", desc: "Dépenses courantes facturées à l'usage réel (Pay-as-you-go), sans immobilisation de trésorerie. Exemple : Louer des serveurs Cloud uniquement pendant les 4 jours du Black Friday." },
    { domain: "D1", sigle: "TCO", en: "Total Cost of Ownership", fr: "Coût Total de Possession", desc: "Coût global d'une infrastructure sur toute sa durée de vie, incluant les coûts cachés sur site : électricité, climatisation, foncier, licences et maintenance." },
    { domain: "D1", sigle: "ROI", en: "Return on Investment", fr: "Retour sur Investissement", desc: "Ratio mesurant les gains financiers générés par un projet Cloud par rapport aux coûts engagés." },
    { domain: "D1", sigle: "IaaS", en: "Infrastructure as a Service", fr: "Infrastructure en tant que service", desc: "Location de ressources matérielles virtualisées (VM, disques, réseau). Le client gère le système d'exploitation (OS). Produit GCP : Compute Engine." },
    { domain: "D1", sigle: "PaaS", en: "Platform as a Service", fr: "Plateforme en tant que service", desc: "Environnement prêt à l'emploi pour déployer du code sans gérer les serveurs ni l'OS. Produits GCP : Cloud Run, App Engine." },
    { domain: "D1", sigle: "SaaS", en: "Software as a Service", fr: "Logiciel en tant que service", desc: "Application complète accessible via navigateur web sans gestion technique. Produit GCP : Google Workspace (Gmail, Docs, Drive)." },
    { domain: "D1", sigle: "OS", en: "Operating System", fr: "Système d'exploitation", desc: "Logiciel système pilotant une machine (Linux, Windows Server). Géré par le client en IaaS, par Google en PaaS/SaaS." },
    { domain: "D1", sigle: "VM", en: "Virtual Machine", fr: "Machine virtuelle", desc: "Émulation logicielle d'un serveur physique complet exécutant son propre OS (Compute Engine)." },
    { domain: "D1", sigle: "PoP", en: "Point of Presence", fr: "Point de présence (Emplacement Edge)", desc: "Point d'entrée local du réseau mondial privé de Google captant le trafic utilisateur au plus près pour réduire la latence." },
    { domain: "D1", sigle: "CDN", en: "Content Delivery Network", fr: "Réseau de diffusion de contenu", desc: "Réseau de serveurs caches répartis dans le monde (Cloud CDN) pour accélérer l'affichage des sites web et vidéos." },
    { domain: "D1", sigle: "CCoE", en: "Cloud Center of Excellence", fr: "Centre d'Excellence Cloud", desc: "Équipe interne pluridisciplinaire chargée de définir les bonnes pratiques, la gouvernance et d'accompagner l'adoption du Cloud." },
    { domain: "D1", sigle: "MCO", en: "Maintien en Condition Opérationnelle", fr: "Maintenance et exploitation courante", desc: "Ensemble des tâches quotidiennes d'administration, mises à jour et surveillance d'une infrastructure IT." },

    // Domaine 2
    { domain: "D2", sigle: "OLTP", en: "Online Transaction Processing", fr: "Traitement transactionnel en ligne", desc: "Système conçu pour enregistrer rapidement des opérations quotidiennes unitaires (commandes, paiements). Produits : Cloud SQL, Cloud Spanner." },
    { domain: "D2", sigle: "OLAP", en: "Online Analytical Processing", fr: "Traitement analytique en ligne", desc: "Système optimisé pour interroger et analyser de grands volumes de données historiques (Data Warehouse). Produit : BigQuery." },
    { domain: "D2", sigle: "SQL", en: "Structured Query Language", fr: "Langage de requête structuré", desc: "Langage standard permettant d'interroger et manipuler des bases de données relationnelles et BigQuery." },
    { domain: "D2", sigle: "NoSQL", en: "Not Only SQL", fr: "Bases de données non relationnelles", desc: "Bases flexibles sans schéma tabulaire fixe conçues pour le temps réel mobile (Firestore) ou l'IoT massif (Cloud Bigtable)." },
    { domain: "D2", sigle: "ACID", en: "Atomicity, Consistency, Isolation, Durability", fr: "Atomicité, Cohérence, Isolation, Durabilité", desc: "Propriétés garantissant qu'une transaction bancaire ou commerciale est fiable et sans perte de données (Cloud SQL, Cloud Spanner)." },
    { domain: "D2", sigle: "BI", en: "Business Intelligence", fr: "Informatique décisionnelle", desc: "Ensemble des outils d'analyse et de visualisation de tableaux de bord métiers (Looker, Looker Studio)." },
    { domain: "D2", sigle: "ETL", en: "Extract, Transform, Load", fr: "Extraire, Transformer, Charger", desc: "Processus d'ingestion consistant à extraire des données brutes, les nettoyer/transformer (Dataflow), puis les charger dans un entrepôt (BigQuery)." },
    { domain: "D2", sigle: "ELT", en: "Extract, Load, Transform", fr: "Extraire, Charger, Transformer", desc: "Variante moderne où les données brutes sont d'abord chargées dans BigQuery ou Cloud Storage, puis transformées directement en SQL." },
    { domain: "D2", sigle: "CDC", en: "Change Data Capture", fr: "Capture des données modifiées", desc: "Technique répliquant en temps réel uniquement les modifications d'une base source vers le Cloud (Datastream)." },
    { domain: "D2", sigle: "DMS", en: "Database Migration Service", fr: "Service de migration de bases de données", desc: "Service managé Google Cloud permettant de migrer des bases MySQL, PostgreSQL ou SQL Server vers Cloud SQL avec un temps d'arrêt minimal." },
    { domain: "D2", sigle: "WORM", en: "Write Once, Read Many", fr: "Écriture unique, lectures multiples", desc: "Règle de conformité légale (Bucket Lock sur Cloud Storage) empêchant toute modification ou suppression d'un fichier pendant une durée fixée." },
    { domain: "D2", sigle: "IoT", en: "Internet of Things", fr: "Internet des objets", desc: "Réseau de capteurs et objets connectés générant des flux continus de télémétrie (Pub/Sub + Cloud Bigtable)." },
    { domain: "D2", sigle: "JSON", en: "JavaScript Object Notation", fr: "Notation objet JavaScript", desc: "Format de données semi-structurées clé-valeur utilisé par les API web et la base documentaire Firestore." },
    { domain: "D2", sigle: "CSV", en: "Comma-Separated Values", fr: "Valeurs séparées par des virgules", desc: "Format de fichier tabulaire texte simple couramment importé dans BigQuery ou Cloud Storage." },
    { domain: "D2", sigle: "XML", en: "Extensible Markup Language", fr: "Langage de balisage extensible", desc: "Format de données semi-structurées à balises utilisé dans les échanges d'entreprise." },
    { domain: "D2", sigle: "NFS", en: "Network File System", fr: "Système de fichiers réseau", desc: "Protocole de partage de fichiers en réseau fourni en mode managé par Filestore." },
    { domain: "D2", sigle: "POSIX", en: "Portable Operating System Interface", fr: "Interface de système d'exploitation portable", desc: "Norme garantissant la compatibilité des accès fichiers pour les applications d'entreprise (Filestore)." },
    { domain: "D2", sigle: "HTAP", en: "Hybrid Transactional/Analytical Processing", fr: "Traitement hybride transactionnel et analytique", desc: "Capacité d'une base à exécuter simultanément des transactions rapides et des analyses en temps réel (AlloyDB for PostgreSQL)." },
    { domain: "D2", sigle: "BQML", en: "BigQuery Machine Learning", fr: "Apprentissage automatique dans BigQuery", desc: "Fonctionnalité permettant aux analystes de créer et entraîner des modèles ML uniquement avec des requêtes SQL." },

    // Domaine 3
    { domain: "D3", sigle: "IA / AI", en: "Artificial Intelligence", fr: "Intelligence Artificielle", desc: "Discipline visant à doter des systèmes informatiques de capacités cognitives humaines (vision, langage, décision)." },
    { domain: "D3", sigle: "ML", en: "Machine Learning", fr: "Apprentissage automatique", desc: "Sous-domaine de l'IA où un algorithme apprend à faire des prédictions à partir de données historiques sans être explicitement programmé." },
    { domain: "D3", sigle: "DL", en: "Deep Learning", fr: "Apprentissage profond", desc: "Sous-domaine du ML utilisant des réseaux de neurones artificiels profonds pour traiter images, audio et langage naturel." },
    { domain: "D3", sigle: "GenAI", en: "Generative Artificial Intelligence", fr: "Intelligence Artificielle Générative", desc: "Branche de l'IA capable de créer du contenu inédit (texte, code, images, audio, vidéo) à partir de prompts (Gemini, Imagen)." },
    { domain: "D3", sigle: "LLM", en: "Large Language Model", fr: "Grand modèle de langage", desc: "Modèle de fondation entraîné sur d'immenses volumes de textes pour comprendre et générer du langage humain (Gemini)." },
    { domain: "D3", sigle: "RAG", en: "Retrieval-Augmented Generation", fr: "Génération augmentée par récupération", desc: "Architecture connectant un LLM aux documents privés et vérifiés de l'entreprise pour éviter les hallucinations (Grounding sur Vertex AI)." },
    { domain: "D3", sigle: "RLHF", en: "Reinforcement Learning from Human Feedback", fr: "Apprentissage par renforcement à partir de rétroactions humaines", desc: "Technique d'alignement permettant d'améliorer la pertinence et la sécurité des réponses d'un LLM grâce aux évaluations humaines." },
    { domain: "D3", sigle: "TPU", en: "Tensor Processing Unit", fr: "Unité de traitement de tenseurs", desc: "Processeur matériel (ASIC) conçu sur mesure par Google pour accélérer massivement le Deep Learning et l'entraînement des LLM." },
    { domain: "D3", sigle: "GPU", en: "Graphics Processing Unit", fr: "Processeur graphique", desc: "Puce matérielle spécialisée dans le calcul parallèle massivement utilisée pour l'entraînement et l'inférence de modèles IA." },
    { domain: "D3", sigle: "CPU", en: "Central Processing Unit", fr: "Processeur central", desc: "Processeur généraliste d'un serveur standard adapté aux tâches informatiques classiques et petits modèles ML." },
    { domain: "D3", sigle: "ASIC", en: "Application-Specific Integrated Circuit", fr: "Circuit intégré propre à une application", desc: "Puce électronique gravée pour une tâche unique ultra-optimisée (catégorie matérielle des TPU de Google)." },
    { domain: "D3", sigle: "MLOps", en: "Machine Learning Operations", fr: "Opérations de Machine Learning", desc: "Ensemble des pratiques d'automatisation, déploiement et surveillance continue des modèles ML en production (Vertex AI)." },
    { domain: "D3", sigle: "API", en: "Application Programming Interface", fr: "Interface de programmation d'application", desc: "Point d'accès permettant à une application d'utiliser un service externe (ex. Cloud Vision API, Cloud Translation API)." },
    { domain: "D3", sigle: "OCR", en: "Optical Character Recognition", fr: "Reconnaissance optique de caractères", desc: "Extraction de texte à partir d'images ou de documents scannés (Cloud Vision API, Document AI)." },
    { domain: "D3", sigle: "NLP", en: "Natural Language Processing", fr: "Traitement automatique du langage naturel", desc: "Analyse du sens, des entités et du sentiment dans un texte humain (Cloud Natural Language API)." },
    { domain: "D3", sigle: "CCAI", en: "Contact Center AI", fr: "Intelligence artificielle pour centres de contact", desc: "Suite de solutions IA (Dialogflow, Agent Assist) modernisant les centres d'appels téléphoniques et le support client." },

    // Domaine 4
    { domain: "D4", sigle: "GKE", en: "Google Kubernetes Engine", fr: "Moteur Kubernetes de Google", desc: "Service managé d'orchestration de conteneurs basé sur Kubernetes (disponible en modes Standard et Autopilot)." },
    { domain: "D4", sigle: "K8s", en: "Kubernetes", fr: "Kubernetes (8 lettres entre K et s)", desc: "Système open-source de référence pour automatiser le déploiement et la mise à l'échelle des conteneurs." },
    { domain: "D4", sigle: "GCVE", en: "Google Cloud VMware Engine", fr: "Moteur VMware sur Google Cloud", desc: "Service permettant de migrer un parc VMware vSphere sur site vers Google Cloud sans aucune reconversion (Lift & Shift)." },
    { domain: "D4", sigle: "GDC", en: "Google Distributed Cloud", fr: "Cloud distribué de Google", desc: "Extension de l'infrastructure et des services Google Cloud directement dans les datacenters du client ou en périphérie (Edge)." },
    { domain: "D4", sigle: "FaaS", en: "Function as a Service", fr: "Fonction en tant que service", desc: "Modèle Serverless exécutant de courts morceaux de code déclenchés par des événements (Cloud Run functions)." },
    { domain: "D4", sigle: "OCI", en: "Open Container Initiative", fr: "Initiative ouverte sur les conteneurs", desc: "Standard industriel garantissant la portabilité des images de conteneurs (Docker) sur Cloud Run et GKE." },
    { domain: "D4", sigle: "CI/CD", en: "Continuous Integration / Continuous Delivery (or Deployment)", fr: "Intégration continue / Livraison (ou déploiement) continu", desc: "Chaîne automatisée de compilation, test et mise en production logicielle (Cloud Build, Cloud Deploy)." },
    { domain: "D4", sigle: "IaC", en: "Infrastructure as Code", fr: "Infrastructure en tant que code", desc: "Gestion et provisionnement automatique des ressources Cloud via des fichiers de configuration versionnés (Terraform)." },
    { domain: "D4", sigle: "VPC", en: "Virtual Private Cloud", fr: "Réseau privé virtuel dans le Cloud", desc: "Réseau mondial privé, isolé et sécurisé hébergeant vos ressources Google Cloud." },
    { domain: "D4", sigle: "VPN", en: "Virtual Private Network", fr: "Réseau privé virtuel", desc: "Tunnel chiffré (IPsec) reliant un réseau d'entreprise à Google Cloud via l'Internet public (Cloud VPN)." },
    { domain: "D4", sigle: "NAT", en: "Network Address Translation", fr: "Traduction d'adresses réseau", desc: "Service (Cloud NAT) permettant à des VM sans adresse IP publique d'accéder à Internet pour télécharger des mises à jour." },
    { domain: "D4", sigle: "DNS", en: "Domain Name System", fr: "Système de noms de domaine", desc: "Annuaire traduisant un nom de domaine (ex. exemple.fr) en adresse IP (Cloud DNS)." },
    { domain: "D4", sigle: "BGP", en: "Border Gateway Protocol", fr: "Protocole de passerelle frontière", desc: "Protocole de routage dynamique utilisé par Cloud Router pour échanger automatiquement les routes entre le réseau sur site et Google Cloud." },
    { domain: "D4", sigle: "IP", en: "Internet Protocol", fr: "Protocole Internet", desc: "Adresse numérique identifiant chaque machine sur un réseau (IPv4 / IPv6)." },
    { domain: "D4", sigle: "HTTP / HTTPS", en: "Hypertext Transfer Protocol (Secure)", fr: "Protocole de transfert hypertexte (sécurisé)", desc: "Protocole de communication du web ; HTTPS ajoute le chiffrement TLS en transit." },
    { domain: "D4", sigle: "REST", en: "Representational State Transfer", fr: "Transfert d'état représentationnel", desc: "Standard d'architecture le plus répandu pour concevoir des API web gérées par Apigee." },
    { domain: "D4", sigle: "HPC", en: "High Performance Computing", fr: "Calcul haute performance", desc: "Calcul scientifique ou financier massif exécuté en parallèle sur des centaines de processeurs (Cloud Batch)." },
    { domain: "D4", sigle: "SSD / HDD", en: "Solid-State Drive / Hard Disk Drive", fr: "Disque électronique / Disque dur magnétique", desc: "Technologies de disques persistants (Persistent Disk) : SSD pour la haute performance, HDD pour le stockage économique." },
    { domain: "D4", sigle: "IOPS", en: "Input/Output Operations Per Second", fr: "Opérations d'entrée/sortie par seconde", desc: "Indicateur de vitesse de lecture/écriture d'un disque virtuel (critique pour les bases de données)." },

    // Domaine 5
    { domain: "D5", sigle: "CIA", en: "Confidentiality, Integrity, Availability", fr: "Confidentialité, Intégrité, Disponibilité", desc: "Les trois piliers fondamentaux de la cybersécurité : protéger le secret, empêcher l'altération et garantir l'accès." },
    { domain: "D5", sigle: "IAM", en: "Identity and Access Management", fr: "Gestion des identités et des accès", desc: "Système central contrôlant Qui (identité) peut faire Quoi (rôle) sur Quelle ressource selon le principe du moindre privilège." },
    { domain: "D5", sigle: "MFA / 2SV", en: "Multi-Factor Authentication / 2-Step Verification", fr: "Authentification multifacteur / Validation en deux étapes", desc: "Double vérification d'identité (mot de passe + clé physique ou smartphone) recommandée pour tous les comptes." },
    { domain: "D5", sigle: "SSO", en: "Single Sign-On", fr: "Authentification unique", desc: "Mécanisme permettant à un utilisateur de se connecter une seule fois pour accéder à toutes ses applications d'entreprise (Cloud Identity)." },
    { domain: "D5", sigle: "IdP", en: "Identity Provider", fr: "Fournisseur d'identité", desc: "Annuaire central gérant les comptes et mots de passe des collaborateurs (Cloud Identity, Microsoft Active Directory)." },
    { domain: "D5", sigle: "KMS", en: "Key Management Service", fr: "Service de gestion des clés", desc: "Service (Cloud KMS) permettant de créer, renouveler et contrôler les clés de chiffrement cryptographiques." },
    { domain: "D5", sigle: "CMEK", en: "Customer-Managed Encryption Keys", fr: "Clés de chiffrement gérées par le client", desc: "Clés créées et administrées par le client directement au sein de Cloud KMS." },
    { domain: "D5", sigle: "CSEK", en: "Customer-Supplied Encryption Keys", fr: "Clés de chiffrement fournies par le client", desc: "Clés générées sur site par le client et fournies à chaque requête sans jamais être conservées sur les disques de Google." },
    { domain: "D5", sigle: "EKM", en: "External Key Manager", fr: "Gestionnaire de clés externe", desc: "Utilisation de clés stockées hors de Google Cloud chez un partenaire de confiance tiers." },
    { domain: "D5", sigle: "HSM", en: "Hardware Security Module", fr: "Module de sécurité matériel", desc: "Boîtier matériel inviolable certifié FIPS 140-2 niveau 3 hébergeant des clés cryptographiques (Cloud HSM)." },
    { domain: "D5", sigle: "WAF", en: "Web Application Firewall", fr: "Pare-feu applicatif web", desc: "Bouclier filtrant le trafic HTTP/HTTPS (Couche 7) contre les attaques web (Cloud Armor)." },
    { domain: "D5", sigle: "DDoS", en: "Distributed Denial of Service", fr: "Attaque par déni de service distribué", desc: "Attaque visant à saturer un serveur par un afflux massif de requêtes, bloquée en périphérie par Cloud Armor." },
    { domain: "D5", sigle: "SQLi", en: "SQL Injection", fr: "Injection SQL", desc: "Faille web consistant à insérer du code SQL malveillant dans un formulaire, bloquée par le WAF Cloud Armor." },
    { domain: "D5", sigle: "XSS", en: "Cross-Site Scripting", fr: "Script intersite", desc: "Attaque injectant du code malveillant dans une page web consultée par d'autres utilisateurs, bloquée par Cloud Armor." },
    { domain: "D5", sigle: "IAP", en: "Identity-Aware Proxy", fr: "Proxy sensible à l'identité", desc: "Brique clé de BeyondCorp (Zero Trust) autorisant l'accès aux applications internes selon l'identité et l'appareil, sans VPN." },
    { domain: "D5", sigle: "SCC", en: "Security Command Center", fr: "Centre de commande de sécurité", desc: "Tableau de bord centralisé détectant les vulnérabilités, mauvaises configurations (ex. bucket public) et menaces." },
    { domain: "D5", sigle: "CSPM", en: "Cloud Security Posture Management", fr: "Gestion de la posture de sécurité Cloud", desc: "Audit continu de la conformité et de la sécurité des configurations Cloud assuré par Security Command Center." },
    { domain: "D5", sigle: "DLP", en: "Data Loss Prevention", fr: "Prévention contre la perte de données", desc: "Service (Cloud DLP / Sensitive Data Protection) détectant et masquant automatiquement les données sensibles (numéros de carte bancaire, NIR)." },
    { domain: "D5", sigle: "PII", en: "Personally Identifiable Information", fr: "Informations personnellement identifiables", desc: "Données permettant d'identifier directement ou indirectement une personne physique (nom, email, IBAN, numéro de sécurité sociale)." },
    { domain: "D5", sigle: "RAM", en: "Random Access Memory", fr: "Mémoire vive", desc: "Mémoire de travail des serveurs chiffrée pendant l'exécution grâce à Confidential Computing." },
    { domain: "D5", sigle: "RGPD / GDPR", en: "General Data Protection Regulation", fr: "Règlement Général sur la Protection des Données", desc: "Règlement européen encadrant la protection, la confidentialité et la résidence des données personnelles." },
    { domain: "D5", sigle: "HIPAA", en: "Health Insurance Portability and Accountability Act", fr: "Loi américaine sur la portabilité et la responsabilité de l'assurance maladie", desc: "Réglementation stricte encadrant la sécurité des données médicales aux États-Unis." },
    { domain: "D5", sigle: "PCI-DSS", en: "Payment Card Industry Data Security Standard", fr: "Norme de sécurité de l'industrie des cartes de paiement", desc: "Standard mondial obligatoire pour toute entreprise traitant ou stockant des données de cartes bancaires." },
    { domain: "D5", sigle: "ISO / SOC", en: "International Organization for Standardization / System and Organization Controls", fr: "Normes internationales de certification et d'audit", desc: "Référentiels indépendants (ex. ISO 27001, SOC 2) attestant la sécurité des datacenters et services Google Cloud." },

    // Domaine 6
    { domain: "D6", sigle: "FinOps", en: "Cloud Financial Operations", fr: "Gestion financière du Cloud", desc: "Culture et pratiques visant à maîtriser, ventiler et optimiser les dépenses Cloud en temps réel." },
    { domain: "D6", sigle: "CUD", en: "Committed Use Discount", fr: "Remise sur engagement d'utilisation", desc: "Réduction tarifaire importante (jusqu'à 57 % ou 70 %) contre un engagement de 1 ou 3 ans sur des ressources stables." },
    { domain: "D6", sigle: "SUD", en: "Sustained Use Discount", fr: "Remise sur utilisation soutenue", desc: "Remise automatique (jusqu'à 30 %) accordée sans engagement lorsqu'une VM Compute Engine tourne une grande partie du mois." },
    { domain: "D6", sigle: "SRE", en: "Site Reliability Engineering", fr: "Ingénierie de la fiabilité des sites", desc: "Approche inventée par Google appliquant les méthodes du génie logiciel à l'exploitation des infrastructures." },
    { domain: "D6", sigle: "DevOps", en: "Development and Operations", fr: "Développement et Exploitation", desc: "Culture collaborative unifiant les équipes de développement et d'exploitation pour livrer plus vite et plus sûrement." },
    { domain: "D6", sigle: "SLI", en: "Service Level Indicator", fr: "Indicateur de niveau de service", desc: "Mesure technique réelle et chiffrée de la performance d'un service (ex. temps de réponse mesuré de 120 ms)." },
    { domain: "D6", sigle: "SLO", en: "Service Level Objective", fr: "Objectif de niveau de service", desc: "Cible interne de performance fixée par l'équipe SRE (ex. 99,9 % de requêtes < 200 ms). Toujours plus strict que le SLA." },
    { domain: "D6", sigle: "SLA", en: "Service Level Agreement", fr: "Accord de niveau de service", desc: "Engagement contractuel juridique envers le client comportant des pénalités financières en cas de non-respect (ex. 99,5 %)." },
    { domain: "D6", sigle: "RPO", en: "Recovery Point Objective", fr: "Objectif de point de reprise", desc: "Durée maximale de perte de données tolérée lors d'un sinistre (ex. perdre au maximum 15 minutes de données)." },
    { domain: "D6", sigle: "RTO", en: "Recovery Time Objective", fr: "Objectif de temps de reprise", desc: "Temps maximal d'interruption de service toléré avant remise en route complète de l'application." },
    { domain: "D6", sigle: "DR / PRA", en: "Disaster Recovery", fr: "Plan de Reprise d'Activité", desc: "Stratégie et procédures permettant de redémarrer le système d'information après un sinistre majeur." },
    { domain: "D6", sigle: "HA", en: "High Availability", fr: "Haute disponibilité", desc: "Architecture éliminant les points de défaillance uniques (déploiement multi-zones) pour assurer la continuité de service." },
    { domain: "D6", sigle: "SPOF", en: "Single Point of Failure", fr: "Point de défaillance unique", desc: "Composant isolé dont la panne entraîne l'arrêt complet de tout le système." },
    { domain: "D6", sigle: "MTTR", en: "Mean Time To Repair (or Recovery)", fr: "Temps moyen de réparation (ou de rétablissement)", desc: "Durée moyenne nécessaire pour diagnostiquer et corriger une panne en production." },
    { domain: "D6", sigle: "MTBF", en: "Mean Time Between Failures", fr: "Temps moyen entre pannes", desc: "Indicateur mesurant la fiabilité moyenne d'un système entre deux incidents." },
    { domain: "D6", sigle: "TAM", en: "Technical Account Manager", fr: "Responsable de compte technique dédié", desc: "Expert Google Cloud attribué aux entreprises ayant souscrit l'offre Premium Support." },
    { domain: "D6", sigle: "P1", en: "Priority 1", fr: "Incident critique de priorité 1", desc: "Panne majeure bloquant la production (temps de réponse garanti < 15 minutes avec le support Premium)." }
  ]
};
