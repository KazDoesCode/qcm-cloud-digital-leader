/**
 * Domaine 6 — Scaling avec la suite Google Cloud Operations
 *
 * Pour ajouter ou modifier une question, éditez simplement un objet ci-dessous :
 * - id          : identifiant numérique unique
 * - domain      : "D6"
 * - notion      : thème pédagogique (utilisé dans le suivi prof)
 * - q           : énoncé de la question
 * - options     : tableau de 4 propositions [A, B, C, D]
 * - answer      : index de la bonne réponse (0 = A, 1 = B, 2 = C, 3 = D)
 * - explanation : explication affichée lors de la correction
 */
window.QUESTION_BANK_FILES.D6 = [
  {
    "id": 151,
    "domain": "D6",
    "notion": "Observabilité (Monitoring, Logging, Trace)",
    "q": "Une entreprise souhaite visualiser en temps réel la consommation CPU, la mémoire et le trafic réseau de ses services et recevoir une alerte Slack ou e-mail si le taux d'erreur dépasse 1 %. Quel service utiliser ?",
    "options": [
      "Cloud Monitoring",
      "Transfer Appliance",
      "Cloud KMS",
      "Cloud Storage"
    ],
    "answer": 0,
    "explanation": "Cloud Monitoring collecte les métriques de performance, affiche des tableaux de bord opérationnels et déclenche des alertes proactives."
  },
  {
    "id": 152,
    "domain": "D6",
    "notion": "Observabilité (Monitoring, Logging, Trace)",
    "q": "Un ingénieur cherche à diagnostiquer une erreur applicative survenue hier à 14h32 en interrogeant l'ensemble des journaux système et applicatifs centralisés. Quel service consulte-t-il ?",
    "options": [
      "Cloud Armor",
      "Cloud Logging",
      "Cloud Spanner",
      "Cloud CDN"
    ],
    "answer": 1,
    "explanation": "Cloud Logging stocke, indexe et permet d'interroger en temps réel les journaux provenant de tous les services Google Cloud et des applications."
  },
  {
    "id": 153,
    "domain": "D6",
    "notion": "Observabilité (Monitoring, Logging, Trace)",
    "q": "Une application distribuée en microservices met parfois 4 secondes à afficher une page produit. L'équipe veut identifier précisément quel microservice ralentit la requête de bout en bout. Quel outil de Google Cloud Observability utiliser ?",
    "options": [
      "Cloud Trace",
      "Cloud DNS",
      "Cloud Armor",
      "Cloud Scheduler"
    ],
    "answer": 0,
    "explanation": "Cloud Trace analyse la latence des requêtes distribuées à travers plusieurs microservices afin d'isoler les goulots d'étranglement."
  },
  {
    "id": 154,
    "domain": "D6",
    "notion": "Culture SRE (SLI/SLO/SLA, Error Budget)",
    "q": "Dans la méthodologie SRE (Site Reliability Engineering) de Google, quelle est la relation exacte entre SLI, SLO et SLA ?",
    "options": [
      "Le SLI est un contrat juridique signé avec le client.",
      "Le SLA est toujours plus strict que le SLO.",
      "Ce sont trois acronymes désignant des formats de disques durs.",
      "Le SLI est la mesure réelle, le SLO est l'objectif interne de fiabilité, et le SLA est l'engagement contractuel externe avec pénalités (toujours moins strict que le SLO)."
    ],
    "answer": 3,
    "explanation": "SLI (indicateur mesuré) → SLO (cible interne ambitieuse, ex: 99,9 %) → SLA (promesse contractuelle client, ex: 99,5 %, laissant une marge avant pénalité)."
  },
  {
    "id": 155,
    "domain": "D6",
    "notion": "Culture SRE (SLI/SLO/SLA, Error Budget)",
    "q": "Dans l'approche SRE, à quoi sert le « Budget d'erreur » (Error Budget = 100 % - SLO) ?",
    "options": [
      "À calculer les impôts annuels de l'entreprise.",
      "À autoriser les administrateurs à supprimer les sauvegardes.",
      "À trouver un équilibre objectif entre la vitesse de livraison de nouvelles fonctionnalités et la stabilité du service en production.",
      "À financer l'achat de nouveaux ordinateurs portables."
    ],
    "answer": 2,
    "explanation": "Tant que le budget d'erreur n'est pas épuisé, les équipes peuvent déployer rapidement de nouvelles fonctionnalités ; s'il est épuisé, la priorité bascule sur la fiabilité."
  },
  {
    "id": 156,
    "domain": "D6",
    "notion": "Optimisation Compute (CUD, SUD, Spot VMs)",
    "q": "Une entreprise exécute une charge de travail critique et stable 24h/24 sur Compute Engine et prévoit de la maintenir pendant les trois prochaines années. Quelle option tarifaire offre la plus forte réduction ?",
    "options": [
      "Paiement à la demande sans engagement ni remise.",
      "Cloud Storage Archive.",
      "Arrêt manuel des serveurs chaque soir.",
      "Committed Use Discounts (CUD) sur 3 ans."
    ],
    "answer": 3,
    "explanation": "Les Committed Use Discounts (CUD) offrent d'importantes remises (jusqu'à 57 % ou 70 %) en échange d'un engagement d'utilisation sur 1 ou 3 ans."
  },
  {
    "id": 157,
    "domain": "D6",
    "notion": "Optimisation Compute (CUD, SUD, Spot VMs)",
    "q": "Une entreprise utilise une machine virtuelle Compute Engine pendant 80 % du mois sans avoir souscrit d'engagement préalable. Quelle remise s'applique automatiquement sur sa facture ?",
    "options": [
      "Spot VM discount",
      "Sustained Use Discounts (SUD)",
      "Remise étudiante",
      "Aucune remise n'existe sans contrat de 3 ans"
    ],
    "answer": 1,
    "explanation": "Les Sustained Use Discounts (SUD) sont des remises progressives automatiques accordées lorsqu'une instance tourne une grande partie du mois."
  },
  {
    "id": 158,
    "domain": "D6",
    "notion": "Optimisation Compute (CUD, SUD, Spot VMs)",
    "q": "Un studio d'animation 3D doit effectuer des rendus graphiques massifs mais tolérants aux interruptions (le calcul peut reprendre automatiquement s'il est interrompu). Quelle option permet d'économiser jusqu'à 60 à 91 % sur le calcul ?",
    "options": [
      "Les engagements CUD de 3 ans sans interruption",
      "Les Spot VMs (machines virtuelles préemptives)",
      "Les serveurs dédiés Sole-Tenant Nodes",
      "Le support Premium"
    ],
    "answer": 1,
    "explanation": "Les Spot VMs utilisent la capacité excédentaire de Google Cloud à très bas coût en contrepartie d'une possible interruption par Google en cas de besoin."
  },
  {
    "id": 159,
    "domain": "D6",
    "notion": "FinOps, Facturation, Budgets & Quotas",
    "q": "Une direction financière souhaite recevoir une alerte e-mail dès que les dépenses d'un projet atteignent 50 %, 80 % et 100 % de l'enveloppe mensuelle prévue. Quel outil FinOps configurer ?",
    "options": [
      "Les budgets et alertes de facturation (Cloud Billing Budgets & Alerts).",
      "Cloud VPN",
      "Cloud Armor",
      "Cloud DNS"
    ],
    "answer": 0,
    "explanation": "Les budgets Cloud Billing permettent de définir des seuils de dépenses et d'envoyer automatiquement des notifications avant tout dépassement."
  },
  {
    "id": 160,
    "domain": "D6",
    "notion": "FinOps, Facturation, Budgets & Quotas",
    "q": "Comment une entreprise peut-elle ventiler précisément ses coûts Google Cloud par département, par environnement (prod, dev) et par application sur ses rapports de facturation ?",
    "options": [
      "En désactivant les journaux de facturation.",
      "En utilisant uniquement Cloud Storage Standard.",
      "En appliquant systématiquement des libellés (Labels) sur ses projets et ressources, puis en exportant la facturation vers BigQuery.",
      "En créant un compte Google gratuit par employé."
    ],
    "answer": 2,
    "explanation": "Les Labels (paires clé-valeur) permettent d'attribuer chaque coût à une équipe ou un centre de coûts dans les rapports Cloud Billing et BigQuery."
  },
  {
    "id": 161,
    "domain": "D6",
    "notion": "FinOps, Facturation, Budgets & Quotas",
    "q": "Avant de migrer une infrastructure sur Google Cloud, un responsable veut estimer le coût mensuel prévisionnel de ses VM, bases de données et stockage. Quel outil gratuit Google met-il à disposition ?",
    "options": [
      "Cloud Trace",
      "Security Command Center",
      "Cloud Shell",
      "Google Cloud Pricing Calculator (calculateur de prix)"
    ],
    "answer": 3,
    "explanation": "Le Google Cloud Pricing Calculator permet de simuler et chiffrer précisément le coût mensuel d'une architecture avant son déploiement."
  },
  {
    "id": 162,
    "domain": "D6",
    "notion": "Continuité d'activité & Résilience (RPO/RTO)",
    "q": "Lors de la conception d'un Plan de Reprise d'Activité (Disaster Recovery), que mesure le RPO (Recovery Point Objective) ?",
    "options": [
      "La quantité maximale de données (exprimée en temps, ex: 15 minutes) qu'une entreprise peut tolérer de perdre en cas de sinistre.",
      "Le nombre d'utilisateurs connectés simultanément.",
      "Le coût d'achat des licences logicielles.",
      "Le temps maximal autorisé pour redémarrer les serveurs."
    ],
    "answer": 0,
    "explanation": "Le RPO détermine la fréquence des sauvegardes ou de la réplication (perte maximale tolérée), tandis que le RTO fixe le délai maximal de remise en service."
  },
  {
    "id": 163,
    "domain": "D6",
    "notion": "Continuité d'activité & Résilience (RPO/RTO)",
    "q": "Que mesure le RTO (Recovery Time Objective) dans une stratégie de continuité d'activité ?",
    "options": [
      "La taille maximale d'un bucket Cloud Storage.",
      "La vitesse de transfert d'une clé USB.",
      "La durée de validité d'un certificat SSL.",
      "La durée maximale d'interruption de service tolérée entre la survenue d'un sinistre et le rétablissement complet de l'application."
    ],
    "answer": 3,
    "explanation": "Le RTO définit l'objectif de temps de rétablissement du service après un incident majeur."
  },
  {
    "id": 164,
    "domain": "D6",
    "notion": "Support Google Cloud",
    "q": "Une entreprise exploite des applications critiques en production et exige un temps de réponse inférieur à 15 minutes pour les incidents critiques (P1) ainsi qu'un responsable de compte technique dédié (TAM). Quel niveau de support Google Cloud doit-elle souscrire ?",
    "options": [
      "Standard Support",
      "Support communautaire uniquement",
      "Basic Support (gratuit)",
      "Premium Support"
    ],
    "answer": 3,
    "explanation": "Le niveau Premium Support offre un temps de réponse de 15 minutes sur les incidents critiques P1, un support 24/7 et un Technical Account Manager (TAM)."
  },
  {
    "id": 165,
    "domain": "D6",
    "notion": "Culture SRE (SLI/SLO/SLA, Error Budget)",
    "q": "Après un incident majeur en production, les équipes SRE de Google rédigent un « Postmortem sans blâme » (Blameless Postmortem). Quel est l'objectif de cette pratique ?",
    "options": [
      "Analyser les causes racines techniques et organisationnelles pour éviter que l'incident ne se reproduise, sans punir individuellement les ingénieurs.",
      "Identifier un coupable unique et le sanctionner publiquement.",
      "Cacher l'incident aux autres équipes.",
      "Supprimer tous les tests automatisés."
    ],
    "answer": 0,
    "explanation": "La culture SRE encourage la transparence et l'amélioration continue des systèmes plutôt que la recherche de coupables individuels."
  },
  {
    "id": 166,
    "domain": "D6",
    "notion": "Optimisation Compute (CUD, SUD, Spot VMs)",
    "q": "Quelle recommandation automatique de Google Cloud permet de détecter les machines virtuelles surdimensionnées (sous-utilisées) et de proposer un type de machine plus économique ?",
    "options": [
      "Active Assist / Recommender (Rightsizing recommendations)",
      "Cloud Armor",
      "Cloud VPN",
      "Transfer Appliance"
    ],
    "answer": 0,
    "explanation": "Active Assist (Recommender) analyse l'utilisation réelle des ressources et suggère des optimisations de coûts, de sécurité et de performance."
  },
  {
    "id": 167,
    "domain": "D6",
    "notion": "FinOps, Facturation, Budgets & Quotas",
    "q": "Pourquoi la démarche FinOps repose-t-elle sur une collaboration étroite entre les équipes Finance, Technologie et Métiers ?",
    "options": [
      "Parce que FinOps interdit l'utilisation de services managés.",
      "Parce que le service financier doit valider manuellement chaque requête HTTP.",
      "Parce que dans le Cloud, chaque ingénieur peut provisionner des ressources à la demande ; la visibilité partagée permet de responsabiliser les équipes et d'optimiser la valeur métier de chaque euro dépensé.",
      "Parce que les coûts Cloud sont identiques quel que soit l'usage."
    ],
    "answer": 2,
    "explanation": "FinOps instaure une gouvernance financière agile où les équipes techniques et métiers pilotent conjointement coût, vitesse et qualité."
  },
  {
    "id": 168,
    "domain": "D6",
    "notion": "Observabilité (Monitoring, Logging, Trace)",
    "q": "Quel outil de Google Cloud Observability regroupe automatiquement les exceptions et plantages d'une application en production et notifie les développeurs dès qu'une nouvelle erreur apparaît ?",
    "options": [
      "Cloud Storage",
      "Error Reporting",
      "Cloud DNS",
      "Filestore"
    ],
    "answer": 1,
    "explanation": "Error Reporting agrège et analyse les traces d'erreurs applicatives en temps réel pour accélérer leur résolution."
  },
  {
    "id": 169,
    "domain": "D6",
    "notion": "Observabilité (Monitoring, Logging, Trace)",
    "q": "Une entreprise veut surveiller la disponibilité de son site web public en simulant toutes les minutes des requêtes HTTP depuis plusieurs régions du monde. Quelle fonctionnalité de Cloud Monitoring utiliser ?",
    "options": [
      "Les contrôles de disponibilité (Uptime Checks)",
      "Bucket Lock",
      "Database Migration Service",
      "Cloud NAT"
    ],
    "answer": 0,
    "explanation": "Les Uptime Checks testent régulièrement l'accessibilité et le temps de réponse d'un point de terminaison public ou privé depuis plusieurs emplacements."
  },
  {
    "id": 170,
    "domain": "D6",
    "notion": "FinOps, Facturation, Budgets & Quotas",
    "q": "Quel service permet de visualiser la consommation d'énergie et l'empreinte carbone estimée (émissions de gaz à effet de serre) liée à l'utilisation des services Google Cloud d'une organisation ?",
    "options": [
      "Carbon Footprint (Empreinte carbone Google Cloud)",
      "Memorystore",
      "Cloud Router",
      "Cloud Armor"
    ],
    "answer": 0,
    "explanation": "L'outil Carbon Footprint fournit des mesures détaillées des émissions brutes associées aux projets et services Google Cloud pour le reporting RSE."
  },
  {
    "id": 171,
    "domain": "D6",
    "notion": "Continuité d'activité & Résilience (RPO/RTO)",
    "q": "Dans une architecture haute disponibilité, qu'est-ce qu'un SPOF (Single Point of Failure) ?",
    "options": [
      "Un tableau de bord analytique Looker.",
      "Une remise tarifaire de 50 % sur le stockage.",
      "Un protocole de chiffrement matériel.",
      "Un composant unique non redondant dont la défaillance entraîne l'arrêt complet de tout le système."
    ],
    "answer": 3,
    "explanation": "Éliminer les SPOF par la redondance multi-zones et l'équilibrage de charge est la base de la haute disponibilité."
  },
  {
    "id": 172,
    "domain": "D6",
    "notion": "Optimisation Compute (CUD, SUD, Spot VMs)",
    "q": "Une application de reporting interne n'est utilisée que du lundi au vendredi de 8h à 19h. Quelle action FinOps simple permet de réduire immédiatement sa facture de calcul de plus de 60 % ?",
    "options": [
      "Planifier l'arrêt automatique des instances de développement et de reporting la nuit et le week-end (Instance Schedules).",
      "Augmenter le nombre de processeurs par machine.",
      "Souscrire un engagement de 3 ans pour des machines éteintes.",
      "Migrer vers des serveurs physiques sur site."
    ],
    "answer": 0,
    "explanation": "Comme la facturation Compute Engine s'arrête dès qu'une VM est stoppée, automatiser l'arrêt hors heures ouvrées génère des économies immédiates."
  },
  {
    "id": 173,
    "domain": "D6",
    "notion": "FinOps, Facturation, Budgets & Quotas",
    "q": "Quel est l'avantage d'exporter les données détaillées de facturation Cloud Billing vers BigQuery ?",
    "options": [
      "Supprimer automatiquement toutes les factures.",
      "Pouvoir analyser finement l'évolution des coûts, croiser les données avec des indicateurs métiers et créer des tableaux de bord FinOps personnalisés dans Looker Studio.",
      "Accélérer la bande passante du réseau VPC.",
      "Chiffrer les clés KMS."
    ],
    "answer": 1,
    "explanation": "L'export vers BigQuery donne accès à la granularité maximale des lignes de facturation pour des analyses FinOps sur mesure."
  },
  {
    "id": 174,
    "domain": "D6",
    "notion": "Culture SRE (SLI/SLO/SLA, Error Budget)",
    "q": "Dans le domaine de la fiabilité opérationnelle, que signifie l'indicateur MTTR (Mean Time To Recovery / Repair) ?",
    "options": [
      "Le nombre de zones dans une région.",
      "La taille maximale d'une base BigQuery.",
      "Le temps moyen nécessaire pour diagnostiquer un incident et rétablir le service en production.",
      "Le temps moyen entre deux achats de serveurs."
    ],
    "answer": 2,
    "explanation": "Réduire le MTTR grâce à une bonne observabilité (Monitoring, Logging, Trace) et à l'automatisation limite fortement l'impact des pannes."
  },
  {
    "id": 175,
    "domain": "D6",
    "notion": "Culture SRE (SLI/SLO/SLA, Error Budget)",
    "q": "Une entreprise veut appliquer le principe d'« infrastructure immuable » lors de ses mises à jour applicatives. En quoi cela consiste-t-il ?",
    "options": [
      "Interdire toute mise à jour logicielle pendant 10 ans.",
      "Au lieu de modifier un serveur en place, on déploie une nouvelle version testée (nouvelle image de conteneur ou VM) et on bascule le trafic vers elle.",
      "Modifier le code directement sur le serveur de production sans test.",
      "Stocker le code sur des disques en lecture seule sans sauvegarde."
    ],
    "answer": 1,
    "explanation": "L'infrastructure immuable évite la dérive de configuration entre serveurs et permet un retour arrière (rollback) instantané en cas d'anomalie."
  },
  {
    "id": 176,
    "domain": "D6",
    "notion": "Observabilité (Monitoring, Logging, Trace)",
    "q": "Quel service Google Cloud permet aux développeurs d'analyser la consommation CPU et mémoire ligne par ligne de leur code en production avec un impact minimal sur les performances ?",
    "options": [
      "Cloud Storage Archive",
      "Cloud VPN",
      "Cloud Profiler",
      "Cloud DNS"
    ],
    "answer": 2,
    "explanation": "Cloud Profiler collecte en continu des profils d'utilisation CPU et mémoire afin d'aider les équipes à optimiser les performances et le coût du code."
  },
  {
    "id": 177,
    "domain": "D6",
    "notion": "Continuité d'activité & Résilience (RPO/RTO)",
    "q": "Quelle approche Google Cloud recommande-t-il pour tester régulièrement la résilience d'une architecture critique avant qu'une vraie panne ne survienne ?",
    "options": [
      "Réaliser des exercices réguliers de reprise après sinistre et des tests d'injection de pannes (Chaos Engineering / Game Days).",
      "Désactiver toutes les alertes pendant les week-ends.",
      "Attendre qu'une catastrophe réelle se produise pour tester les sauvegardes.",
      "Héberger l'application et ses sauvegardes sur le même disque."
    ],
    "answer": 0,
    "explanation": "Tester périodiquement les procédures de bascule et de restauration garantit que les objectifs RPO et RTO sont réellement tenus le jour J."
  },
  {
    "id": 178,
    "domain": "D6",
    "notion": "Support Google Cloud",
    "q": "Une startup en forte croissance souhaite bénéficier d'un support technique avec un temps de réponse de 4 heures pour les incidents à fort impact et un accès 24/7 pour les cas critiques. Quel niveau de support choisir ?",
    "options": [
      "Basic Support uniquement",
      "Aucun support n'existe sur Google Cloud",
      "Standard Support (ou Enhanced Support selon les besoins d'entreprise)",
      "Support papier par courrier postal"
    ],
    "answer": 2,
    "explanation": "Google Cloud propose une gamme progressive de support (Basic, Standard, Enhanced, Premium) adaptée à la criticité des environnements de production."
  },
  {
    "id": 179,
    "domain": "D6",
    "notion": "FinOps, Facturation, Budgets & Quotas",
    "q": "Comment les « Quotas » Google Cloud protègent-ils une entreprise contre les erreurs de configuration coûteuses ou les boucles infinies de création de ressources ?",
    "options": [
      "En supprimant les données chaque fin de mois.",
      "En plafonnant la quantité maximale d'une ressource (ex: nombre de CPU ou d'API calls) pouvant être consommée dans un projet sans demande d'augmentation préalable.",
      "En bloquant définitivement toute création de projet.",
      "En limitant l'accès à un seul utilisateur."
    ],
    "answer": 1,
    "explanation": "Les quotas protègent à la fois Google Cloud et les clients contre les pics accidentels de consommation liés à un bug ou une attaque."
  },
  {
    "id": 180,
    "domain": "D6",
    "notion": "Observabilité (Monitoring, Logging, Trace)",
    "q": "Quelle synthèse résume le mieux la valeur de la suite Google Cloud Operations (Observabilité) pour une entreprise ?",
    "options": [
      "Stocker des archives légales pendant 50 ans.",
      "Offrir une visibilité unifiée sur la santé, les performances et les journaux des applications sur Google Cloud et en environnement hybride/multicloud pour détecter et résoudre les incidents plus vite.",
      "Remplacer les développeurs par des feuilles de calcul.",
      "Gérer uniquement la messagerie Gmail des collaborateurs."
    ],
    "answer": 1,
    "explanation": "Google Cloud Operations (Monitoring, Logging, Trace, Profiler, Error Reporting) fournit l'observabilité complète nécessaire au pilotage fiable des systèmes en production."
  }
];
