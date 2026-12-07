/**
 * Domaine 6 - Scaling avec la suite Google Cloud Operations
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
  },
  {
    "id": 531,
    "domain": "D6",
    "notion": "FinOps, Facturation, Budgets & Quotas",
    "q": "Une grande entreprise compte 40 équipes travaillant sur Google Cloud et souhaite un tableau de bord centralisé pour suivre l'efficacité des remises CUD/SUD, les opportunités d'économies et la gouvernance budgétaire. Quel espace dédié dans la console Google Cloud utiliser ?",
    "options": [
      "Bare Metal Solution",
      "FinOps Hub (Cloud Billing)",
      "Cloud Shell",
      "Speech-to-Text"
    ],
    "answer": 1,
    "explanation": "FinOps Hub offre une vue consolidée des indicateurs FinOps, du taux d'optimisation, des remises CUD et des recommandations d'économies classées par impact."
  },
  {
    "id": 532,
    "domain": "D6",
    "notion": "FinOps, Facturation, Budgets & Quotas",
    "q": "Quelles sont les trois phases continues du cycle FinOps recommandées pour maîtriser durablement les coûts Cloud ?",
    "options": [
      "Acheter, Surprovisionner, Oublier.",
      "Inform (visibilité/allocation), Optimize (dimensionnement/remises) et Operate (automatisation/gouvernance continue).",
      "Compiler, Tester, Traduire.",
      "Chiffrer, Sauvegarder, Supprimer."
    ],
    "answer": 1,
    "explanation": "Le cadre FinOps s'articule en boucle continue autour de Inform (donner de la visibilité par équipe), Optimize (réduire gaspillages et tarifs) et Operate (gouverner en continu)."
  },
  {
    "id": 533,
    "domain": "D6",
    "notion": "FinOps, Facturation, Budgets & Quotas",
    "q": "Un directeur financier constate qu'un budget Cloud configuré sur un projet n'a PAS empêché un développeur de dépenser le double après avoir atteint le seuil d'alerte à 100 %. Pourquoi ?",
    "options": [
      "Parce que Google Cloud ignore toujours le montant configuré.",
      "Par défaut, un Cloud Billing Budget envoie uniquement des notifications/alertes (e-mail ou Pub/Sub) sans couper les ressources ; pour bloquer automatiquement, il faut une action programmatique ou des quotas.",
      "Parce que le seuil 100 % désactive les alertes.",
      "Parce que les budgets ne fonctionnent que pour le stockage Archive."
    ],
    "answer": 1,
    "explanation": "Les budgets servent à alerter (y compris via Pub/Sub pour déclencher une Cloud Run function si souhaité), jamais à arrêter brutalement la production par surprise ; les Quotas servent de garde-fous techniques."
  },
  {
    "id": 534,
    "domain": "D6",
    "notion": "FinOps, Facturation, Budgets & Quotas",
    "q": "Dans la hiérarchie Google Cloud, comment isoler proprement les coûts entre trois filiales indépendantes (Europe, Amérique, Asie) qui ont besoin de factures séparées ?",
    "options": [
      "Associer des projets (organisés dans des Dossiers par filiale) à des comptes Cloud Billing distincts.",
      "Utiliser un compte Gmail personnel différent par VM.",
      "Désactiver Cloud Monitoring.",
      "Mettre toutes les ressources dans un seul projet sans labels ni comptes séparés."
    ],
    "answer": 0,
    "explanation": "La hiérarchie Organisation -> Dossiers -> Projets combinée aux comptes Cloud Billing et aux labels permet une imputation budgétaire rigoureuse par filiale ou équipe."
  },
  {
    "id": 535,
    "domain": "D6",
    "notion": "Optimisation Compute (CUD, SUD, Spot VMs)",
    "q": "Quelle différence oppose les « Sustained Use Discounts » (SUD) aux « Committed Use Discounts » (CUD) ?",
    "options": [
      "Les SUD sont appliqués automatiquement sans engagement dès qu'une VM compatible tourne plus de 25 % du mois ; les CUD offrent une remise bien plus forte en échange d'un engagement de 1 ou 3 ans.",
      "Les deux mécanismes augmentent la facture de 30 %.",
      "Les CUD ne s'appliquent qu'aux e-mails Gmail.",
      "Les SUD exigent un engagement de 5 ans sur site."
    ],
    "answer": 0,
    "explanation": "Les SUD récompensent automatiquement la durée d'exécution mensuelle sur certaines familles, tandis que les CUD (spend-based ou resource-based) maximisent les économies sur des usages prévisibles 1 ou 3 ans."
  },
  {
    "id": 536,
    "domain": "D6",
    "notion": "Optimisation Compute (CUD, SUD, Spot VMs)",
    "q": "Une entreprise utilise des instances Compute Engine surdimensionnées (CPU moyen à 4 %, RAM à 10 %). Quel service gratuit intégré analyse l'historique d'utilisation et propose la taille exacte adaptée ?",
    "options": [
      "Cloud Armor",
      "Transfer Appliance",
      "Active Assist / Compute Engine Rightsizing Recommender",
      "Speech-to-Text API"
    ],
    "answer": 2,
    "explanation": "Active Assist (Recommender) identifie automatiquement les VM sous-utilisées, disques orphelins et adresses IP inutilisées pour réduire les coûts sans effort."
  },
  {
    "id": 537,
    "domain": "D6",
    "notion": "Optimisation Compute (CUD, SUD, Spot VMs)",
    "q": "Comment Google Cloud permet-il d'éteindre et démarrer automatiquement des VM de développement tous les jours ouvrés à 8h et 19h sans intervention humaine ?",
    "options": [
      "En migrant les VM en classe Archive chaque soir.",
      "En supprimant le projet tous les soirs.",
      "En demandant au dernier salarié qui part de couper le disjoncteur.",
      "Avec des planifications d'instances Compute Engine (Instance Schedules) ou Cloud Scheduler."
    ],
    "answer": 3,
    "explanation": "Les Instance Schedules automatisent démarrage et arrêt selon un calendrier CRON, économisant souvent plus de 65 % sur les environnements hors production."
  },
  {
    "id": 538,
    "domain": "D6",
    "notion": "Observabilité (Monitoring, Logging, Trace)",
    "q": "Une application web répond correctement en 200 ms la plupart du temps, mais certaines requêtes mettent 8 secondes. Quel outil d'observabilité détaille précisément combien de millisecondes ont été passées dans chaque appel API ou requête base de données ?",
    "options": [
      "Cloud Trace (traçage distribué)",
      "Transfer Service",
      "Cloud KMS",
      "Cloud Storage Coldline"
    ],
    "answer": 0,
    "explanation": "Cloud Trace suit une requête de bout en bout à travers les microservices distribués pour localiser exactement les goulots d'étranglement de latence."
  },
  {
    "id": 539,
    "domain": "D6",
    "notion": "Observabilité (Monitoring, Logging, Trace)",
    "q": "Un microservice Go ou Java consomme soudainement deux fois plus de CPU et mémoire après une mise à jour. Quel outil continu et à très faible surcharge analyse ligne par ligne quelles fonctions consomment ces ressources en production ?",
    "options": [
      "Cloud DNS",
      "Artifact Registry",
      "Cloud Profiler",
      "Cloud CDN"
    ],
    "answer": 2,
    "explanation": "Cloud Profiler collecte en continu des profils CPU et mémoire en production pour repérer les fonctions gourmandes et optimiser à la fois latence et coûts."
  },
  {
    "id": 540,
    "domain": "D6",
    "notion": "Observabilité (Monitoring, Logging, Trace)",
    "q": "À quoi sert une politique d'alerte (Alerting Policy) configurée dans Cloud Monitoring ?",
    "options": [
      "Redimensionner manuellement les images PNG.",
      "Supprimer automatiquement les logs d'audit.",
      "Remplacer le chiffrement KMS.",
      "Notifier automatiquement les équipes (Slack, PagerDuty, e-mail, SMS) dès qu'une métrique critique (latence, taux d'erreur 5xx, saturation disque) dépasse un seuil défini."
    ],
    "answer": 3,
    "explanation": "Cloud Monitoring transforme métriques et logs en alertes exploitables afin de détecter les anomalies avant que les utilisateurs ne soient massivement impactés."
  },
  {
    "id": 541,
    "domain": "D6",
    "notion": "Culture SRE (SLI/SLO/SLA, Error Budget)",
    "q": "Dans la méthodologie SRE (Site Reliability Engineering) de Google, quelle différence précise distingue SLI, SLO et SLA ?",
    "options": [
      "SLI = mesure réelle observée (ex. latence ou disponibilité mesurée) ; SLO = objectif interne visé (ex. 99,9 %) ; SLA = contrat commercial externe avec pénalités envers le client (ex. 99,5 %).",
      "SLA est toujours plus strict que SLO.",
      "SLI désigne le budget financier annuel.",
      "Les trois acronymes signifient exactement la même chose."
    ],
    "answer": 0,
    "explanation": "Le SLO interne doit toujours être plus exigeant que le SLA contractuel afin d'intervenir et consommer le budget d'erreur interne bien avant de risquer des pénalités SLA."
  },
  {
    "id": 542,
    "domain": "D6",
    "notion": "Culture SRE (SLI/SLO/SLA, Error Budget)",
    "q": "Une équipe SRE dispose d'un budget d'erreur mensuel (Error Budget) entièrement épuisé à la suite de plusieurs pannes causées par des mises en production précipitées. Quelle décision recommande la pratique SRE jusqu'à la fin du mois ?",
    "options": [
      "Licencier le développeur ayant commis la dernière erreur.",
      "Geler temporairement les nouvelles fonctionnalités non critiques pour concentrer 100 % des efforts sur la fiabilité, les tests et la résilience.",
      "Publier encore plus de changements risqués sans tests.",
      "Supprimer la mesure du SLI pour afficher 100 % artificiellement."
    ],
    "answer": 1,
    "explanation": "Le budget d'erreur réconcilie vitesse d'innovation (Dev) et stabilité (Ops) : tant qu'il reste du budget, on déploie vite ; s'il est épuisé, la priorité bascule sur la fiabilisation."
  },
  {
    "id": 543,
    "domain": "D6",
    "notion": "Culture SRE (SLI/SLO/SLA, Error Budget)",
    "q": "Pourquoi Google SRE insiste-t-il sur le principe de « Post-mortem sans blâme » (Blameless Postmortem) après un incident ?",
    "options": [
      "Pour éviter de documenter la chronologie de la panne.",
      "Parce qu'un incident résulte presque toujours de faiblesses techniques ou de processus (manque de garde-fous, tests incomplets) ; ne pas punir les individus encourage la transparence et permet de corriger durablement les causes racines.",
      "Pour interdire toute amélioration après une panne.",
      "Pour cacher l'incident aux autres équipes."
    ],
    "answer": 1,
    "explanation": "La culture blameless favorise le partage rapide des erreurs et aboutit à des actions concrètes d'automatisation et de prévention."
  },
  {
    "id": 544,
    "domain": "D6",
    "notion": "Culture SRE (SLI/SLO/SLA, Error Budget)",
    "q": "Dans l'approche SRE, que désigne le terme « Toil » (corvée opérationnelle) et pourquoi cherche-t-on à le limiter sous les 50 % du temps ?",
    "options": [
      "Le Toil désigne la bande passante réseau internationale.",
      "Le Toil regroupe les tâches manuelles, répétitives, sans valeur durable (ex. redémarrer à la main des services) ; le réduire par l'automatisation libère du temps d'ingénierie pour améliorer le système.",
      "Le Toil correspond à l'écriture de tests automatisés.",
      "Le Toil est le montant de la TVA Cloud."
    ],
    "answer": 1,
    "explanation": "Automatiser le Toil est un fondamental SRE permettant aux systèmes de passer à l'échelle sans augmenter linéairement la taille des équipes."
  },
  {
    "id": 545,
    "domain": "D6",
    "notion": "Continuité d'activité & Résilience (RPO/RTO)",
    "q": "Lors d'une reprise après sinistre (Disaster Recovery), une banque exige un RPO (Recovery Point Objective) de 15 minutes et un RTO (Recovery Time Objective) de 1 heure. Que signifient ces deux chiffres ?",
    "options": [
      "En cas de sinistre majeur, l'entreprise tolère au maximum 15 minutes de perte de données récentes (RPO) et doit avoir restauré le service en 1 heure maximum (RTO).",
      "Les sauvegardes ne sont faites qu'une fois par an.",
      "Le service peut rester coupé 15 jours.",
      "Le système doit coûter exactement 15 euros par heure."
    ],
    "answer": 0,
    "explanation": "Le RPO fixe la fréquence maximale acceptable de réplication/sauvegarde (perte de données maximale tolérée), tandis que le RTO fixe le temps maximal d'interruption."
  },
  {
    "id": 546,
    "domain": "D6",
    "notion": "Continuité d'activité & Résilience (RPO/RTO)",
    "q": "Quelle différence oppose une architecture de reprise « Cold / Backup & Restore » à une architecture « Active-Active multi-région » ?",
    "options": [
      "Cold ne nécessite aucune sauvegarde.",
      "Active-Active est toujours moins disponible que Cold.",
      "Cold (sauvegardes restaurées à la demande) coûte très peu mais a un RTO plus long ; Active-Active réplique et sert en continu depuis deux régions avec un RTO quasi nul mais un coût plus élevé.",
      "Les deux ont exactement le même temps de reprise et le même coût."
    ],
    "answer": 2,
    "explanation": "La conception DR consiste à arbitrer coût de maintien permanent versus exigences RTO/RPO du métier (Cold, Warm/Pilot Light, Warm Standby, Active-Active)."
  },
  {
    "id": 547,
    "domain": "D6",
    "notion": "Continuité d'activité & Résilience (RPO/RTO)",
    "q": "Quelle erreur d'exploitation consiste à dire que « la Haute Disponibilité (HA) remplace les sauvegardes (Backups) » ?",
    "options": [
      "La haute disponibilité est incompatible avec le chiffrement.",
      "Si un bug applicatif ou une erreur humaine supprime une table en production, la réplication HA recopie immédiatement cette suppression sur le réplica ; seules des sauvegardes/snapshots indépendants permettent de restaurer l'état antérieur.",
      "La haute disponibilité fonctionne hors ligne sans réseau.",
      "Les sauvegardes empêchent l'utilisation de Cloud Load Balancing."
    ],
    "answer": 1,
    "explanation": "HA protège contre les pannes matérielles/zones ; Backups & DR protègent contre suppressions accidentelles, corruption logique, ransomwares et sinistres régionaux."
  },
  {
    "id": 548,
    "domain": "D6",
    "notion": "Support Google Cloud",
    "q": "Quel niveau de support Google Cloud offre un délai de réponse initial très rapide (15 min sur incidents P1 critiques), des revues d'architecture et un Technical Account Manager dédié pour des charges de production majeures ?",
    "options": [
      "Forum communautaire seul",
      "Basic Support gratuit uniquement",
      "Enhanced / Premium Support (ou Google Cloud Unified Support)",
      "Aucun support n'existe sur Google Cloud"
    ],
    "answer": 2,
    "explanation": "Google Cloud propose plusieurs niveaux (Basic gratuit pour facturation, Standard, Enhanced et Premium Support avec TAM dédié et SLA de réponse rapide sur P1)."
  },
  {
    "id": 549,
    "domain": "D6",
    "notion": "FinOps, Facturation, Budgets & Quotas",
    "q": "Pourquoi est-il recommandé d'exporter automatiquement les données détaillées de facturation Cloud Billing vers BigQuery dès l'ouverture d'une organisation ?",
    "options": [
      "Pour conserver un historique granulaire complet par projet, SKU et label, construire des tableaux de bord FinOps sur mesure dans Looker Studio et détecter toute dérive fine.",
      "Pour augmenter le coût réseau.",
      "Pour empêcher Google de générer une facture.",
      "Parce que BigQuery supprime automatiquement toutes les factures."
    ],
    "answer": 0,
    "explanation": "La console Billing conserve un historique limité ; l'export BigQuery permet des analyses FinOps illimitées et personnalisées par produit, équipe et environnement."
  },
  {
    "id": 550,
    "domain": "D6",
    "notion": "FinOps, Facturation, Budgets & Quotas",
    "q": "Avant de présenter le budget prévisionnel d'un nouveau projet IA et Kubernetes à la direction financière, quel outil gratuit public permet d'estimer le coût mensuel selon régions, VM, stockage et remises ?",
    "options": [
      "Cloud Profiler",
      "Datastream",
      "Google Cloud Pricing Calculator",
      "Identity-Aware Proxy"
    ],
    "answer": 2,
    "explanation": "Le Google Cloud Pricing Calculator modélise précisément les coûts prévisionnels des services avant même d'ouvrir ou déployer l'architecture."
  },
  {
    "id": 551,
    "domain": "D6",
    "notion": "Observabilité (Monitoring, Logging, Trace)",
    "q": "Quelle est la différence entre la « surveillance » (Monitoring : vérifier si le site répond 200 OK) et « l'observabilité » complète (Metrics + Logs + Traces + Profiles) ?",
    "options": [
      "La surveillance n'utilise que du papier.",
      "Les deux concepts sont incompatibles.",
      "La surveillance indique QUAND quelque chose ne va pas ; l'observabilité donne les signaux croisés nécessaires pour comprendre POURQUOI un problème inédit se produit dans un système distribué.",
      "L'observabilité désactive les alertes."
    ],
    "answer": 2,
    "explanation": "L'observabilité unifie métriques, journaux, traces distribuées et profilage afin de diagnostiquer rapidement la cause racine des incidents complexes."
  },
  {
    "id": 552,
    "domain": "D6",
    "notion": "Observabilité (Monitoring, Logging, Trace)",
    "q": "Comment Google Cloud utilise-t-il Gemini au sein des opérations (« Gemini Cloud Assist ») pour aider les équipes Ops ?",
    "options": [
      "Pour supprimer les budgets Cloud Billing.",
      "Pour remplacer le protocole TCP/IP.",
      "Pour analyser plus vite des journaux d'erreur complexes, expliquer des pics d'anomalie, générer des requêtes Monitoring/Logging et suggérer des remédiations.",
      "Pour éteindre aléatoirement des datacenters."
    ],
    "answer": 2,
    "explanation": "Gemini Cloud Assist accélère l'investigation d'incidents, la synthèse d'alertes et la compréhension des architectures et coûts dans la console Google Cloud."
  },
  {
    "id": 553,
    "domain": "D6",
    "notion": "Optimisation Compute (CUD, SUD, Spot VMs)",
    "q": "Une entreprise veut optimiser ses dépenses Cloud Storage. Après audit, elle découvre que 70 % de ses 300 To stockés en classe Standard n'ont pas été lus depuis plus d'un an. Quelle action immédiate est la plus rentable ?",
    "options": [
      "Activer Autoclass ou configurer une règle de cycle de vie (Lifecycle) pour passer les objets anciens vers Coldline ou Archive.",
      "Déplacer les 300 To dans Memorystore Redis.",
      "Tout copier dans Cloud Spanner.",
      "Ajouter 10 adresses IP statiques."
    ],
    "answer": 0,
    "explanation": "Adapter la classe de stockage à l'âge et à la fréquence d'accès réelle via Lifecycle ou Autoclass réduit fortement la facture stockage sans toucher au code applicatif."
  },
  {
    "id": 554,
    "domain": "D6",
    "notion": "Optimisation Compute (CUD, SUD, Spot VMs)",
    "q": "Quelle mauvaise surprise financière peut survenir si une équipe laisse attachés des « Persistent Disks » orphelins après avoir supprimé d'anciennes machines virtuelles de test ?",
    "options": [
      "Le projet est automatiquement bloqué.",
      "Les disques persistants non supprimés et les adresses IP statiques réservées non attachées continuent d'être facturés chaque mois jusqu'à suppression (repérable via Active Assist Recommender).",
      "Google Cloud détruit automatiquement toute donnée en 10 secondes.",
      "Les disques deviennent gratuits dès que la VM est supprimée."
    ],
    "answer": 1,
    "explanation": "Nettoyer les ressources orphelines (disques non attachés, snapshots obsolètes, IP réservées inutilisées) grâce aux recommandations Active Assist génère des économies rapides."
  },
  {
    "id": 555,
    "domain": "D6",
    "notion": "FinOps, Facturation, Budgets & Quotas",
    "q": "À quoi servent les « Labels » (étiquettes clé/valeur comme `equipe:finance`, `env:prod`) appliqués sur les ressources Google Cloud ?",
    "options": [
      "À ventiler précisément les coûts dans les rapports de facturation et BigQuery et faciliter le filtrage opérationnel par équipe, application ou centre de coûts.",
      "À chiffrer le contenu des disques SSD.",
      "À bloquer les attaques DDoS sur Cloud Armor.",
      "À remplacer les comptes de service IAM."
    ],
    "answer": 0,
    "explanation": "Les labels se propagent dans l'export de facturation Cloud Billing, permettant une comptabilité analytique précise (chargeback / showback)."
  },
  {
    "id": 556,
    "domain": "D6",
    "notion": "Continuité d'activité & Résilience (RPO/RTO)",
    "q": "Que vérifie une organisation qui réalise des exercices réguliers de « Chaos Engineering » ou de bascule DR planifiée (Game Days) ?",
    "options": [
      "Que ses procédures de reprise, alertes, sauvegardes et bascules automatiques fonctionnent réellement en conditions proches du réel avant qu'une vraie panne ne survienne.",
      "Si elle peut supprimer ses environnements de test.",
      "Si ses factures sont imprimées en couleur.",
      "Combien de temps les employés peuvent travailler sans électricité."
    ],
    "answer": 0,
    "explanation": "Un plan de reprise d'activité non testé est un risque majeur ; les simulations régulières valident que RTO et RPO sont réellement tenus."
  },
  {
    "id": 557,
    "domain": "D6",
    "notion": "Culture SRE (SLI/SLO/SLA, Error Budget)",
    "q": "Pourquoi viser systématiquement « 100 % de disponibilité » pour une application interne secondaire est-il contre-productif selon les principes SRE ?",
    "options": [
      "Parce que 100 % de disponibilité consomme moins de ressources que 99 %.",
      "Parce que Google Cloud interdit les niveaux supérieurs à 50 %.",
      "Car passer de 99,9 % à 100 % explose les coûts d'architecture, ralentit l'innovation et est techniquement irréaliste puisque le réseau utilisateur lui-même n'est pas fiable à 100 %.",
      "Parce que les utilisateurs préfèrent que le site tombe en panne chaque matin."
    ],
    "answer": 2,
    "explanation": "Chaque « neuf » supplémentaire coûte exponentiellement plus cher : le SLO doit refléter le niveau juste nécessaire pour satisfaire les utilisateurs tout en conservant de l'agilité."
  },
  {
    "id": 558,
    "domain": "D6",
    "notion": "Observabilité (Monitoring, Logging, Trace)",
    "q": "Une entreprise exploite des microservices sur Cloud Run, GKE et Compute Engine et veut éviter qu'un développeur ne doive se connecter en SSH sur 20 machines pour lire les logs d'un bug. Quelle fonctionnalité native résout ce problème ?",
    "options": [
      "Désactiver toute journalisation applicative.",
      "Ouvrir le port SSH 22 à `0.0.0.0/0`.",
      "Envoyer les fichiers logs par clé USB chaque semaine.",
      "La centralisation automatique des journaux dans Cloud Logging (Logs Explorer) avec recherche indexée et corrélation par requête."
    ],
    "answer": 3,
    "explanation": "Cloud Logging agrège de façon centralisée les journaux système, audit et applicatifs pour interroger et corréler les incidents sans accès SSH aux machines."
  },
  {
    "id": 559,
    "domain": "D6",
    "notion": "FinOps, Facturation, Budgets & Quotas",
    "q": "Quelle différence oppose la démarche « Chargeback » et la démarche « Showback » en gouvernance FinOps ?",
    "options": [
      "Showback interdit aux équipes de voir leurs coûts.",
      "Les deux termes désignent un pare-feu réseau.",
      "Chargeback signifie remboursement intégral par Google Cloud.",
      "Showback informe chaque département de sa consommation Cloud pour sensibilisation ; Chargeback refacture réellement ce montant sur le budget comptable de chaque département."
    ],
    "answer": 3,
    "explanation": "Showback et Chargeback responsabilisent les équipes métier et techniques sur l'impact financier réel de leurs architectures."
  },
  {
    "id": 560,
    "domain": "D6",
    "notion": "Optimisation Compute (CUD, SUD, Spot VMs)",
    "q": "Comment les « engagements flexibles » (Flexible CUDs basés sur un montant de dépense horaire) facilitent-ils la vie d'une entreprise dont l'architecture évolue vite entre familles de VM, GKE Autopilot et Cloud Run ?",
    "options": [
      "Ils s'appliquent uniquement au stockage Archive.",
      "Ils empêchent toute montée en charge.",
      "Ils obligent à garder exactement le même modèle de serveur sur site pendant 10 ans.",
      "Ils s'appliquent automatiquement sur l'ensemble des familles de machines, régions et services Compute éligibles sans bloquer le client sur une unique région ou un seul gabarit de VM."
    ],
    "answer": 3,
    "explanation": "Les Spend-based / Flexible CUDs combinent fortes remises sur engagement (1 ou 3 ans) et grande souplesse de modernisation technologique."
  },
  {
    "id": 561,
    "domain": "D6",
    "notion": "Observabilité (Monitoring, Logging, Trace)",
    "q": "Une boutique en ligne veut vérifier depuis plusieurs continents (Europe, Asie, Amérique) toutes les minutes que sa page de paiement répond bien en HTTPS 200 et recevoir une alerte immédiate en cas de coupure. Quel outil Cloud Monitoring utiliser ?",
    "options": [
      "BigQuery Time Travel",
      "Dataproc",
      "Cloud KMS",
      "Uptime Checks (contrôles de disponibilité synthétiques)"
    ],
    "answer": 3,
    "explanation": "Les Uptime Checks sondent périodiquement les endpoints publics ou privés depuis plusieurs emplacements mondiaux et déclenchent des alertes en cas d'échec."
  },
  {
    "id": 562,
    "domain": "D6",
    "notion": "Continuité d'activité & Résilience (RPO/RTO)",
    "q": "Pourquoi est-il essentiel d'éliminer tout « SPOF » (Single Point of Failure) dans une architecture de production critique ?",
    "options": [
      "Pour concentrer tous les serveurs sur un seul câble électrique.",
      "Pour doubler le temps de réponse aux clients.",
      "Pour réduire le nombre de sauvegardes à zéro.",
      "Pour qu'aucun composant unique (une seule VM, une seule zone, une seule base non répliquée, un seul lien réseau) ne puisse provoquer l'arrêt total du service s'il tombe en panne."
    ],
    "answer": 3,
    "explanation": "Supprimer les SPOF via la redondance multi-zones/multi-régions et l'équilibrage de charge est la base de la haute disponibilité."
  },
  {
    "id": 563,
    "domain": "D6",
    "notion": "Culture SRE (SLI/SLO/SLA, Error Budget)",
    "q": "Une équipe suit un KPI technique : « Pourcentage de requêtes API aboutissant en moins de 300 ms avec code HTTP 2xx ». Que représente cet indicateur ?",
    "options": [
      "Un contrat juridique SLA",
      "Une classe de stockage Cloud Storage",
      "Un SLI (Service Level Indicator)",
      "Une facture CAPEX"
    ],
    "answer": 2,
    "explanation": "Le SLI est la métrique quantitative précise qui mesure la qualité de service vécue par l'utilisateur ; le SLO fixe sa cible (ex. >= 99,5 %)."
  },
  {
    "id": 564,
    "domain": "D6",
    "notion": "FinOps, Facturation, Budgets & Quotas",
    "q": "Comment les « Quotas » de projet Google Cloud protègent-ils une entreprise contre une erreur de script infini qui tenterait de démarrer 5 000 VM GPU en boucle ?",
    "options": [
      "En plafonnant la quantité maximale d'une ressource (CPU, GPU, requêtes API) pouvant être créée simultanément dans un projet/région jusqu'à validation explicite d'augmentation.",
      "En coupant l'accès Internet de tout le pays.",
      "En remboursant automatiquement l'erreur sans rien limiter.",
      "En chiffrant la console web."
    ],
    "answer": 0,
    "explanation": "Les quotas servent de limite technique de sécurité contre les boucles accidentelles, erreurs de Terraform ou pics imprévus."
  },
  {
    "id": 565,
    "domain": "D6",
    "notion": "Observabilité (Monitoring, Logging, Trace)",
    "q": "Un développeur constate dans les rapports qu'une même exception Java non gérée est remontée 4 000 fois en une heure sur GKE. Quel outil regroupe automatiquement ces piles d'appels identiques et signale toute nouvelle erreur apparue après un déploiement ?",
    "options": [
      "Cloud Armor",
      "Filestore",
      "Error Reporting",
      "Transfer Service"
    ],
    "answer": 2,
    "explanation": "Cloud Error Reporting agrège, déduplique et suit les exceptions applicatives en temps réel avec alertes lorsqu'un nouveau type de crash survient."
  },
  {
    "id": 566,
    "domain": "D6",
    "notion": "Optimisation Compute (CUD, SUD, Spot VMs)",
    "q": "Lorsqu'une entreprise transfère très souvent d'énormes volumes de données vers Internet (egress) depuis ses buckets Cloud Storage, quelle action architecturelle réduit les frais réseau sortants ?",
    "options": [
      "Copier les données chaque heure entre 10 continents différents.",
      "Passer toutes les VM en Sole-Tenant Nodes.",
      "Désactiver la compression Gzip/Brotli.",
      "Utiliser Cloud CDN devant Cloud Storage pour servir depuis le cache Edge et éviter de transférer entre régions éloignées sans nécessité."
    ],
    "answer": 3,
    "explanation": "La colocalisation compute/stockage dans la même région et l'utilisation de Cloud CDN réduisent fortement les frais de sortie et de transfert inter-régions."
  },
  {
    "id": 567,
    "domain": "D6",
    "notion": "FinOps, Facturation, Budgets & Quotas",
    "q": "Pourquoi est-il préférable en Cloud de penser les économies en termes de « coût unitaire métier » (ex. coût Cloud par commande client ou par 1 000 appels API) plutôt qu'en valeur absolue brute ?",
    "options": [
      "Car si l'activité commerciale triple, la facture totale peut monter légitimement tandis que le coût par transaction baisse grâce aux économies d'échelle et à l'optimisation.",
      "Pour masquer la facture au directeur financier.",
      "Parce que Google Cloud facture uniquement au nombre de salariés.",
      "Parce que le coût total brut ne doit jamais varier même si le trafic est multiplié par 100."
    ],
    "answer": 0,
    "explanation": "L'économie unitaire (Unit Economics) relie directement la dépense Cloud à la croissance et la marge réelle de l'entreprise."
  },
  {
    "id": 568,
    "domain": "D6",
    "notion": "Continuité d'activité & Résilience (RPO/RTO)",
    "q": "Dans un environnement Cloud moderne, quelle stratégie de mise à jour garantit que l'environnement de production reste fiable et facile à restaurer sans interventions manuelles risquées sur des serveurs déjà en marche ?",
    "options": [
      "L'infrastructure immuable (remplacer proprement une instance/conteneur par une nouvelle image validée et testée via CI/CD plutôt que patcher à chaud en SSH).",
      "Ne jamais appliquer aucune mise à jour de sécurité.",
      "Couper les sauvegardes pendant les déploiements.",
      "Se connecter en SSH sur chaque serveur de production pour modifier les fichiers à la main."
    ],
    "answer": 0,
    "explanation": "L'infrastructure immuable élimine la dérive de configuration (« configuration drift ») et garantit des déploiements reproductibles avec rollback rapide."
  },
  {
    "id": 569,
    "domain": "D6",
    "notion": "Observabilité (Monitoring, Logging, Trace)",
    "q": "Une entreprise utilise à la fois Google Cloud et un cluster sur site. Comment Google Cloud Observability (Cloud Monitoring) facilite-t-il une supervision unifiée ?",
    "options": [
      "Il refuse toute métrique ne venant pas de Compute Engine.",
      "Il impose deux consoles séparées sans alerte.",
      "Il supprime les métriques sur site.",
      "Il peut collecter les métriques et journaux d'environnements hybrides ou multi-Cloud (via agents Ops Agent / OpenTelemetry / GKE Enterprise) dans des tableaux de bord communs."
    ],
    "answer": 3,
    "explanation": "Le support des standards ouverts comme OpenTelemetry et l'Ops Agent permet de superviser de manière cohérente environnements Google Cloud, hybrides et multi-Cloud."
  },
  {
    "id": 570,
    "domain": "D6",
    "notion": "Support Google Cloud",
    "q": "Avant un événement commercial majeur prévu dans deux mois (Black Friday, lancement TV mondial), quel service d'accompagnement Google Cloud (inclus dans les offres Support avancées) aide à vérifier capacité, quotas et résilience ?",
    "options": [
      "Suppression de tous les équilibreurs de charge.",
      "Event Management Service (Customer Care / TAM planifiant capacité, tests de charge et astreinte dédiée pendant l'événement).",
      "Désactivation des alertes Cloud Monitoring.",
      "Passage des instances en Spot VMs uniques sans redondance."
    ],
    "answer": 1,
    "explanation": "Le support avancé Google Cloud propose l'Event Management pour anticiper les pics exceptionnels (vérification de quotas, architecture HA et suivi dédié le jour J)."
  },
  {
    "id": 571,
    "domain": "D6",
    "notion": "FinOps, Facturation, Budgets & Quotas",
    "q": "Une équipe oublie régulièrement des projets « bac à sable » (sandbox) remplis de ressources actives créées pour une démo de 2 jours. Quelle pratique gouvernance évite ce gaspillage durable ?",
    "options": [
      "Définir des budgets stricts sur le dossier Sandbox, automatiser l'arrêt ou l'expiration des projets de test via IaC/Terraform après la démo.",
      "Interdire l'usage des labels.",
      "Créer les démos directement dans le projet Production.",
      "Accorder des ressources illimitées sans visibilité budgétaire."
    ],
    "answer": 0,
    "explanation": "L'isolation dans un dossier Sandbox dédié, des budgets courts et le nettoyage automatisé par code évitent la prolifération de ressources oubliées (« Cloud Sprawl »)."
  },
  {
    "id": 572,
    "domain": "D6",
    "notion": "Culture SRE (SLI/SLO/SLA, Error Budget)",
    "q": "Que mesure le « MTTR » (Mean Time to Recover / Restore) qu'une équipe SRE cherche continuellement à réduire ?",
    "options": [
      "Le temps moyen d'achat d'un serveur physique.",
      "Le délai de paiement d'une facture fournisseur.",
      "Le temps moyen écoulé entre la détection d'un incident et le rétablissement complet du service pour les utilisateurs.",
      "La taille moyenne des tables BigQuery."
    ],
    "answer": 2,
    "explanation": "Réduire le MTTR grâce à une meilleure observabilité, des runbooks clairs et des rollbacks rapides améliore directement l'expérience utilisateur et la fiabilité."
  },
  {
    "id": 573,
    "domain": "D6",
    "notion": "Optimisation Compute (CUD, SUD, Spot VMs)",
    "q": "Quelle erreur d'architecture augmente inutilement la facture lorsqu'une application lit un milliard de fois par jour des configurations quasi statiques directement depuis Cloud SQL au lieu d'utiliser Memorystore ou Cloud CDN ?",
    "options": [
      "Ne pas exploiter de couche de mise en cache (Memorystore / CDN), forçant à dimensionner et payer une base relationnelle beaucoup plus grosse qu'utile.",
      "Utiliser des labels FinOps.",
      "Activer Cloud Audit Logs.",
      "Utiliser Cloud Build pour déployer."
    ],
    "answer": 0,
    "explanation": "La mise en cache réduit simultanément la latence utilisateur et la capacité compute requise côté bases de données."
  },
  {
    "id": 574,
    "domain": "D6",
    "notion": "Continuité d'activité & Résilience (RPO/RTO)",
    "q": "Lors d'une panne complète rare d'une région Cloud entière, quelle différence distingue la réplication synchrone inter-zones de la réplication asynchrone inter-régions ?",
    "options": [
      "Inter-zones (quelques km) autorise la réplication synchrone (RPO = 0) avec latence très faible ; inter-régions (centaines/milliers de km) utilise souvent l'asynchrone pour éviter de pénaliser la latence des écritures, sauf architectures spécialisées comme Spanner.",
      "Inter-régions s'effectue sans aucune connexion réseau.",
      "Inter-zones prend toujours 24 heures de délai.",
      "Les deux modes sont impossibles sur Google Cloud."
    ],
    "answer": 0,
    "explanation": "La physique (vitesse de la lumière sur longue distance) impose d'arbitrer entre latence d'écriture et RPO lors de la conception multi-régions."
  },
  {
    "id": 575,
    "domain": "D6",
    "notion": "Observabilité (Monitoring, Logging, Trace)",
    "q": "Dans Cloud Monitoring, quel outil permet de créer des graphiques personnalisés combinant métriques système (CPU GKE), métriques métier (commandes/minute) et état des SLO pour toute l'équipe sur un écran unique ?",
    "options": [
      "Cloud KMS",
      "Document AI",
      "Transfer Appliance",
      "Custom Dashboards (tableaux de bord Cloud Monitoring / Google Cloud Managed Service for Prometheus)"
    ],
    "answer": 3,
    "explanation": "Cloud Monitoring propose des tableaux de bord prêts à l'emploi et personnalisables intégrant métriques infrastructure, applicatives et Prometheus."
  },
  {
    "id": 576,
    "domain": "D6",
    "notion": "FinOps, Facturation, Budgets & Quotas",
    "q": "Une entreprise souhaite comparer sa consommation d'énergie carbone selon les régions où tournent ses clusters afin de réduire ses émissions scope 3 pour son bilan RSE. Quel service fournit ces données ?",
    "options": [
      "Cloud Armor",
      "Apigee",
      "Cloud Carbon Footprint (exportable également vers BigQuery)",
      "Memorystore"
    ],
    "answer": 2,
    "explanation": "Carbon Footprint calcule l'estimation des émissions associées à l'usage Google Cloud par projet, service et région, facilitant le pilotage FinOps + GreenOps."
  },
  {
    "id": 577,
    "domain": "D6",
    "notion": "Culture SRE (SLI/SLO/SLA, Error Budget)",
    "q": "Pourquoi est-il important d'écrire des alertes basées sur le « symptôme utilisateur » (taux d'erreur ou latence élevée sur le SLO) plutôt que d'envoyer un SMS à 3h du matin dès qu'un seul nœud redémarre automatiquement sans impact ?",
    "options": [
      "Pour éviter la fatigue d'alerte (Alert Fatigue) : si un système auto-réparateur absorbe la panne sans violer le SLO, l'astreinte reste concentrée sur les vrais incidents impactant les utilisateurs.",
      "Pour cacher toutes les pannes réelles.",
      "Pour supprimer complètement Cloud Monitoring.",
      "Pour doubler le nombre d'appels d'astreinte nocturnes."
    ],
    "answer": 0,
    "explanation": "Alerter sur les symptômes affectant le budget d'erreur/SLO réduit drastiquement les fausses alertes et préserve l'efficacité des équipes SRE."
  },
  {
    "id": 578,
    "domain": "D6",
    "notion": "Optimisation Compute (CUD, SUD, Spot VMs)",
    "q": "Une entreprise lance un projet avec des microservices très intermittents (10 000 requêtes par jour groupées sur quelques minutes). Pourquoi Cloud Run est-il généralement plus économique FinOps qu'une VM Compute Engine permanente ?",
    "options": [
      "Parce que Cloud Run ne nécessite aucun réseau.",
      "Parce que les VM Compute Engine ne peuvent pas s'arrêter.",
      "Parce que Cloud Run redescend à zéro instance sans facturation hors trafic, tandis qu'une VM Compute Engine standard allumée en continu facture chaque heure même à 0 % d'utilisation.",
      "Parce que Compute Engine facture 100 fois plus cher le réseau DNS."
    ],
    "answer": 2,
    "explanation": "Adapter le modèle de calcul (Serverless scale-to-zero vs VM continues + CUD) à la forme réelle du trafic est un levier FinOps majeur."
  },
  {
    "id": 579,
    "domain": "D6",
    "notion": "Support Google Cloud",
    "q": "Lorsque le personnel d'exploitation ouvre un ticket d'incident auprès du support Google Cloud, quelle bonne pratique accélère la résolution ?",
    "options": [
      "Ouvrir 15 tickets identiques pour le même incident mineur en priorité critique.",
      "Fournir l'ID du projet concerné, l'horodatage précis en UTC, les messages d'erreur complets, les étapes de reproduction et la priorité métier réelle.",
      "Écrire simplement « ça ne marche pas » sans aucun contexte.",
      "Coller des mots de passe administrateurs ou secrets en clair dans le ticket."
    ],
    "answer": 1,
    "explanation": "Un ticket documenté (project ID, logs, horodatage, impact) permet au support d'intervenir immédiatement sur le bon composant sans aller-retour inutile."
  },
  {
    "id": 580,
    "domain": "D6",
    "notion": "Observabilité (Monitoring, Logging, Trace)",
    "q": "Qu'apporte l'adoption du standard ouvert « OpenTelemetry » pour instrumenter les applications hébergées sur Google Cloud ?",
    "options": [
      "Collecter métriques, logs et traces avec un SDK standard indépendant du fournisseur Cloud afin d'éviter tout enfermement propriétaire.",
      "Supprimer la facturation BigQuery.",
      "Limiter l'application à un seul processeur.",
      "Remplacer le protocole HTTPS par du texte clair."
    ],
    "answer": 0,
    "explanation": "Google Cloud supporte pleinement OpenTelemetry comme standard ouvert pour instrumenter traces et métriques de façon portable."
  },
  {
    "id": 581,
    "domain": "D6",
    "notion": "FinOps, Facturation, Budgets & Quotas",
    "q": "Une entreprise constate que ses coûts BigQuery ont bondi ce mois-ci parce que des analystes exécutent sans limite des requêtes `SELECT *` non optimisées sur des pétaoctets de tables. Quel garde-fou technique évite ces dérapages ?",
    "options": [
      "Désactiver BigQuery pour toute l'entreprise sans prévenir.",
      "Configurer des quotas personnalisés de volume scanné par utilisateur/projet (ou passer à la tarification par capacité/éditions avec réservations de slots).",
      "Supprimer les labels de facturation.",
      "Transférer les tables dans Cloud DNS."
    ],
    "answer": 1,
    "explanation": "BigQuery permet à la fois de limiter le volume maximal scanné par requête/jour/utilisateur et de lisser les coûts grâce aux réservations de slots (Capacity pricing)."
  },
  {
    "id": 582,
    "domain": "D6",
    "notion": "Continuité d'activité & Résilience (RPO/RTO)",
    "q": "Comment un équilibreur de charge Cloud Load Balancing réagit-il automatiquement lorsqu'une des 4 instances d'un groupe Compute Engine cesse de répondre à son contrôle de santé (Health Check) ?",
    "options": [
      "Il envoie un courrier postal avant de réagir 3 jours plus tard.",
      "Il coupe l'ensemble du site web pour tous les utilisateurs.",
      "Il cesse immédiatement de lui envoyer du trafic utilisateur et le répartit sur les 3 instances saines restantes, pendant que l'Instance Group la recrée automatiquement.",
      "Il supprime la base Cloud SQL associée."
    ],
    "answer": 2,
    "explanation": "Les Health Checks couplés à l'auto-réparation (Autohealing) des Managed Instance Groups assurent la continuité de service transparente."
  },
  {
    "id": 583,
    "domain": "D6",
    "notion": "Culture SRE (SLI/SLO/SLA, Error Budget)",
    "q": "Quel principe SRE consiste à garder des procédures d'exploitation automatisées et testables (« Playbooks / Runbooks ») pour chaque type d'alerte critique ?",
    "options": [
      "Interdire l'écriture de documentation.",
      "Désactiver les alertes la nuit.",
      "Garder toutes les procédures secrètes dans la tête d'une seule personne.",
      "Garantir que n'importe quel ingénieur d'astreinte puisse diagnostiquer et atténuer un incident rapidement à 3h du matin sans dépendre de la mémoire d'un seul expert."
    ],
    "answer": 3,
    "explanation": "Des runbooks clairs et automatisés réduisent le MTTR et le stress opérationnel lors des astreintes."
  },
  {
    "id": 584,
    "domain": "D6",
    "notion": "Optimisation Compute (CUD, SUD, Spot VMs)",
    "q": "Une entreprise utilise des instances GPU coûteuses pour entraîner des modèles ML 8 heures par jour. Quelles deux techniques combinées optimisent le plus la facture GPU ?",
    "options": [
      "Laisser tourner les GPU 24h/24 à plein tarif sans sauvegarde intermédiaire.",
      "Désactiver Cloud Monitoring.",
      "Utiliser des Spot VMs avec checkpoints réguliers pour l'entraînement tolérant aux interruptions + éteindre/autoscaler à zéro hors des plages d'entraînement.",
      "Stocker les GPU dans Cloud Storage Archive."
    ],
    "answer": 2,
    "explanation": "La combinaison checkpoints + Spot VMs + arrêt hors usage divise massivement le coût d'entraînement des modèles."
  },
  {
    "id": 585,
    "domain": "D6",
    "notion": "FinOps, Facturation, Budgets & Quotas",
    "q": "Pourquoi est-il indispensable d'associer les équipes ingénierie dès la conception d'architecture aux objectifs FinOps plutôt que de tout confier à la comptabilité après réception de la facture ?",
    "options": [
      "Parce que dans le Cloud, chaque choix technique (région, classe de stockage, serverless vs VM, requêtes SQL) a un impact financier immédiat ; concevoir sobrement évite les surcoûts dès le départ.",
      "Parce que la comptabilité écrit le code Terraform.",
      "Parce que Google Cloud n'émet aucune facture mensuelle.",
      "Parce que le service financier n'a pas le droit de voir le montant de la facture."
    ],
    "answer": 0,
    "explanation": "En FinOps, le coût devient une métrique d'architecture non fonctionnelle au même titre que la performance et la sécurité."
  },
  {
    "id": 586,
    "domain": "D6",
    "notion": "Observabilité (Monitoring, Logging, Trace)",
    "q": "À quoi servent les « Log-based Metrics » (métriques basées sur les journaux) dans Cloud Monitoring ?",
    "options": [
      "Transformer l'apparition de messages précis dans Cloud Logging (ex. « Échec paiement Stripe ») en courbe numérique suivie dans le temps et déclencheur d'alerte.",
      "Remplacer Cloud Armor.",
      "Supprimer tous les logs avant leur lecture.",
      "Augmenter la taille du bucket Storage."
    ],
    "answer": 0,
    "explanation": "Les métriques issues des journaux relient Cloud Logging et Cloud Monitoring pour compter, tracer et alerter sur des événements applicatifs précis."
  },
  {
    "id": 587,
    "domain": "D6",
    "notion": "Continuité d'activité & Résilience (RPO/RTO)",
    "q": "Quelle est la principale limite d'une haute disponibilité configurée uniquement « multi-zones » dans une seule région (par ex. Paris) face à un sinistre majeur ?",
    "options": [
      "Le multi-zones ne supporte pas les adresses IP.",
      "Une zone ne contient aucun serveur.",
      "Si un événement exceptionnel affecte simultanément toute la région entière, une redondance multi-régions (avec sauvegarde/réplication distante) reste nécessaire pour assurer le plan de reprise d'activité.",
      "Le multi-zones coûte moins cher que zéro VM."
    ],
    "answer": 2,
    "explanation": "Le multi-zones protège contre la perte d'un datacenter ; le multi-régions protège contre une indisponibilité régionale complète selon le PRA."
  },
  {
    "id": 588,
    "domain": "D6",
    "notion": "Culture SRE (SLI/SLO/SLA, Error Budget)",
    "q": "Quelle pratique DevOps réduit le risque qu'un changement mis en production un vendredi soir ne provoque une panne catastrophique ?",
    "options": [
      "Modifier directement les serveurs en production sans tests.",
      "Désactiver Cloud Audit Logs.",
      "Petits déploiements fréquents et automatisés avec tests de non-régression, Canary rollout et rollback en un clic.",
      "Accumuler 6 mois de modifications dans une énorme mise à jour manuelle annuelle."
    ],
    "answer": 2,
    "explanation": "Des lots de changement petits et fréquents rendent chaque anomalie facile à isoler et à annuler rapidement."
  },
  {
    "id": 589,
    "domain": "D6",
    "notion": "Optimisation Compute (CUD, SUD, Spot VMs)",
    "q": "Une entreprise utilise GKE Autopilot pour ses microservices. Comment ce mode aide-t-il l'effort FinOps au quotidien ?",
    "options": [
      "Il désactive l'autoscaling horizontal.",
      "Le client ne paie que les vCPU, RAM et stockage demandés par ses pods actifs, évitant de payer des nœuds sous-utilisés et simplifiant le dimensionnement.",
      "Il interdit l'usage de tout outil de suivi des coûts.",
      "Il force à louer au minimum 100 serveurs physiques dédiés."
    ],
    "answer": 1,
    "explanation": "La facturation au pod de GKE Autopilot aligne étroitement coût et consommation applicative réelle tout en réduisant le coût opérationnel de gestion des nœuds."
  },
  {
    "id": 590,
    "domain": "D6",
    "notion": "FinOps, Facturation, Budgets & Quotas",
    "q": "Comment Google Cloud garantit-il la prévisibilité et le contrôle d'accès financier au niveau le plus haut d'une organisation ?",
    "options": [
      "En cachant la console de facturation à la direction.",
      "En remplaçant tous les projets par un projet unique sans droits.",
      "En séparant les rôles IAM administrateur technique des rôles `Billing Account Administrator` / `Viewer` et en appliquant budgets, alertes et politiques d'organisation.",
      "En donnant à tous les développeurs le droit de supprimer le compte de facturation."
    ],
    "answer": 2,
    "explanation": "La séparation des tâches IAM entre technique et finance associée aux budgets/quotas sécurise la gouvernance financière Cloud."
  },
  {
    "id": 591,
    "domain": "D6",
    "notion": "Observabilité (Monitoring, Logging, Trace)",
    "q": "Pourquoi est-il utile de définir des « durées de rétention différenciées » sur les buckets de journaux Cloud Logging ?",
    "options": [
      "Pour conserver longtemps (à bas coût) les journaux de sécurité/conformité tout en limitant à 30 jours les journaux verbeux de débogage très volumineux.",
      "Pour accélérer les requêtes SQL de Looker.",
      "Pour désactiver Cloud Trace.",
      "Pour perdre volontairement les preuves d'incidents de sécurité."
    ],
    "answer": 0,
    "explanation": "Filtrer à l'ingestion (exclusions de logs bruités) et ajuster la rétention par bucket évite de payer pour stocker indéfiniment des logs sans valeur."
  },
  {
    "id": 592,
    "domain": "D6",
    "notion": "Continuité d'activité & Résilience (RPO/RTO)",
    "q": "Lorsqu'une entreprise migre vers des services entièrement managés et sans serveur (BigQuery, Cloud Run, Cloud Spanner), quel impact positif observe-t-elle sur sa résilience opérationnelle ?",
    "options": [
      "L'entreprise doit désormais réparer elle-même les disques physiques.",
      "La haute disponibilité multi-zones, les mises à jour sans coupure et l'auto-scaling sont intégrés nativement par Google Cloud, réduisant la charge SRE interne.",
      "La continuité d'activité disparaît.",
      "Les pannes de zone arrêtent systématiquement le service pendant 48 heures."
    ],
    "answer": 1,
    "explanation": "Adopter des services managés et serverless transfère une grande part de la complexité HA/scaling/patching vers les équipes SRE de Google."
  },
  {
    "id": 593,
    "domain": "D6",
    "notion": "Culture SRE (SLI/SLO/SLA, Error Budget)",
    "q": "Comment une équipe SRE évalue-t-elle objectivement la qualité perçue d'un service de stockage objet par opposition à un service de streaming interactif ?",
    "options": [
      "En utilisant uniquement la température ambiante de la salle.",
      "En choisissant des SLI adaptés à chaque nature de service : durabilité et taux de succès pour le stockage ; latence p95/p99 et disponibilité pour le streaming interactif.",
      "En ignorant les utilisateurs finaux.",
      "En mesurant uniquement le nombre de lignes de code."
    ],
    "answer": 1,
    "explanation": "Un bon SLI mesure directement ce qui compte pour l'utilisateur du service concerné (latence, fraîcheur, exactitude, disponibilité)."
  },
  {
    "id": 594,
    "domain": "D6",
    "notion": "Optimisation Compute (CUD, SUD, Spot VMs)",
    "q": "Une entreprise utilise des instances Compute Engine avec l'option « Preemptible / Spot » pour un service de connexion client critique qui ne tolère aucune coupure aléatoire. Pourquoi cette décision est-elle inadaptée ?",
    "options": [
      "Parce que Google peut récupérer une Spot VM avec un préavis de 30 secondes à tout moment ; les Spot VMs sont réservées aux charges sans état ou tolérantes aux interruptions (batch, rendu, CI).",
      "Parce que les Spot VMs ne disposent pas d'accès réseau.",
      "Parce que les Spot VMs ne supportent pas Linux.",
      "Parce que les Spot VMs coûtent trois fois plus cher que les VM standard."
    ],
    "answer": 0,
    "explanation": "Choisir le bon modèle tarifaire implique de réserver les Spot VMs aux jobs interrompables/stateless, et les VM standard (+ CUD si stables) à la production critique."
  },
  {
    "id": 595,
    "domain": "D6",
    "notion": "FinOps, Facturation, Budgets & Quotas",
    "q": "Quel avantage concret procure la fonction « Cost Breakdown / Rapport de facturation » incluant l'impact des remises et crédits ?",
    "options": [
      "Désactiver automatiquement les alertes budgétaires.",
      "Cacher l'utilisation des GPU à la direction.",
      "Visualiser clairement la dépense brute, l'économie exacte apportée par les remises CUD/SUD/négociées et le coût net final par service.",
      "Convertir l'OPEX en achat de bâtiments."
    ],
    "answer": 2,
    "explanation": "Les rapports Cloud Billing transparents montrent le détail des coûts bruts, crédits et remises pour piloter précisément l'efficacité FinOps."
  },
  {
    "id": 596,
    "domain": "D6",
    "notion": "Observabilité (Monitoring, Logging, Trace)",
    "q": "Quelle bonne pratique de conception facilite grandement la gestion des incidents entre plusieurs microservices appelés en cascade ?",
    "options": [
      "Écrire tous les logs dans des fichiers texte locaux non centralisés.",
      "Utiliser un format différent et non horodaté dans chaque service.",
      "Ne journaliser aucun identifiant ni horodatage.",
      "Propager un identifiant de corrélation unique (Trace ID) dans les journaux et traces afin de reconstituer instantanément tout le parcours d'une requête défaillante."
    ],
    "answer": 3,
    "explanation": "Corréler logs et traces via un Trace ID commun (intégré entre Cloud Logging et Cloud Trace) réduit considérablement le temps de diagnostic."
  },
  {
    "id": 597,
    "domain": "D6",
    "notion": "Continuité d'activité & Résilience (RPO/RTO)",
    "q": "Une entreprise retail stocke son catalogue et ses paniers clients sur Google Cloud et souhaite maintenir une activité minimale dégradée (consultation catalogue possible même si un service secondaire de recommandations tombe). Quel pattern de résilience applique-t-elle ?",
    "options": [
      "La dégradation gracieuse (Graceful Degradation) avec découplage et repli (fallback).",
      "L'arrêt manuel complet du site.",
      "La suppression de tout mécanisme de cache.",
      "Le couplage fort monolithique (tout s'arrête dès qu'un widget échoue)."
    ],
    "answer": 0,
    "explanation": "Concevoir pour la panne (Design for Failure) permet aux fonctions critiques (navigation, commande) de continuer même si un service annexe est indisponible."
  },
  {
    "id": 598,
    "domain": "D6",
    "notion": "Culture SRE (SLI/SLO/SLA, Error Budget)",
    "q": "Pourquoi dit-on souvent que l'automatisation des tests et déploiements améliore autant la sécurité que la fiabilité ?",
    "options": [
      "Car elle supprime l'accès au dépôt Git.",
      "Car elle désactive les pares-feux.",
      "Car des pipelines reproductibles appliquent systématiquement scans de vulnérabilités, contrôles qualité et configurations validées, éliminant les oublis manuels.",
      "Car elle empêche l'utilisation de Cloud Audit Logs."
    ],
    "answer": 2,
    "explanation": "L'automatisation (CI/CD + IaC + contrôles automatisés) renforce simultanément vélocité DevOps, fiabilité SRE et conformité SecOps."
  },
  {
    "id": 599,
    "domain": "D6",
    "notion": "Support Google Cloud",
    "q": "Lorsqu'un client souhaite obtenir des réponses rapides à des questions de bonne pratique Cloud sans ouvrir immédiatement un ticket humain, quel assistant intégré dans la console Google Cloud l'aide en premier niveau ?",
    "options": [
      "Transfer Appliance",
      "Cloud VPN",
      "Gemini Cloud Assist / documentation interactive intégrée dans la console.",
      "Filestore"
    ],
    "answer": 2,
    "explanation": "Gemini Cloud Assist répond directement dans la console aux questions d'architecture, dépannage, coûts et configuration Google Cloud."
  },
  {
    "id": 600,
    "domain": "D6",
    "notion": "FinOps, Facturation, Budgets & Quotas",
    "q": "Quelle formule synthétise le mieux l'objectif du domaine « Scaling avec Google Cloud Operations » ?",
    "options": [
      "Acheter un maximum de matériel physique sur site et ignorer les alertes.",
      "Supprimer la séparation entre développement et production.",
      "Déployer sans aucun budget, sans surveillance ni plan de reprise d'activité.",
      "Exploiter à grande échelle de manière fiable, observable, résiliente et financièrement maîtrisée (SRE + Observability + FinOps + Gouvernance)."
    ],
    "answer": 3,
    "explanation": "Passer à l'échelle sereinement dans le Cloud repose sur quatre piliers : gouvernance financière FinOps, observabilité complète, fiabilité SRE et continuité d'activité testée."
  }
];
