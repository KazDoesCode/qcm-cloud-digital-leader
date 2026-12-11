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
      "Cloud Logging",
      "Cloud Monitoring",
      "Cloud Trace",
      "Security Command Center"
    ],
    "answer": 1,
    "explanation": "Cloud Monitoring collecte les métriques de performance, affiche des tableaux de bord opérationnels et déclenche des alertes proactives."
  },
  {
    "id": 152,
    "domain": "D6",
    "notion": "Observabilité (Monitoring, Logging, Trace)",
    "q": "Un ingénieur cherche à diagnostiquer une erreur applicative survenue hier à 14h32 en interrogeant l'ensemble des journaux système et applicatifs centralisés. Quel service consulte-t-il ?",
    "options": [
      "Cloud Trace",
      "Cloud Logging",
      "Cloud Profiler",
      "Error Reporting"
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
      "Cloud Logging",
      "Cloud Profiler",
      "Cloud Monitoring"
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
      "Le SLA définit l'objectif interne d'ingénierie, tandis que le SLO constitue la promesse contractuelle client.",
      "Le SLI correspond au contrat juridique externe, alors que le SLO et le SLA servent de métriques techniques.",
      "Le SLO doit rester inférieur au SLA contractuel afin de limiter le budget d'erreur alloué aux équipes.",
      "Le SLI mesure le service réel, le SLO fixe la cible interne, et le SLA reste un contrat externe moins strict."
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
      "À provisionner une enveloppe financière dédiée aux pénalités de rupture de contrat SLA client.",
      "À autoriser automatiquement les équipes à désactiver les contrôles de santé en période de pic.",
      "À arbitrer objectivement entre la vitesse des déploiements et la fiabilité du service en production.",
      "À mesurer le montant maximal de ressources Cloud consommables avant le déclenchement d'une alerte."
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
      "La tarification à la demande avec facturation à la seconde",
      "Les remises automatiques SUD sans engagement",
      "Les serveurs physiques dédiés Sole-Tenant avec facturation horaire",
      "Les remises d'engagement CUD sur trois ans"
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
      "La tarification préemptive des Spot VMs",
      "Les remises d'utilisation soutenue SUD",
      "Les crédits automatiques FinOps Hub",
      "Les remises d'engagement flexibles CUD sur 1 an"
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
      "Les engagements CUD flexibles de trois ans",
      "Les machines virtuelles préemptives Spot VMs",
      "Les serveurs physiques dédiés Sole-Tenant Nodes",
      "Les instances avec remises automatiques SUD"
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
      "Les budgets et alertes Cloud Billing",
      "Les quotas d'API Compute Engine",
      "Les rapports d'exportation vers BigQuery",
      "Les recommandations du hub Active Assist"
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
      "En activant les remises automatiques SUD et en consultant les quotas par zone.",
      "En regroupant toutes les applications dans un projet supervisé par Cloud Monitoring.",
      "En appliquant des labels sur les ressources puis en exportant les coûts vers BigQuery.",
      "En créant des politiques d'alerte sur Cloud Trace pour chaque environnement déployé."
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
      "Cloud Billing Cost Breakdown",
      "Active Assist Cost Recommender",
      "Cloud Billing Budgets and Alerts",
      "Google Cloud Pricing Calculator"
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
      "Le nombre maximal d'utilisateurs impactés simultanément lors d'une bascule de zone.",
      "La durée maximale d'indisponibilité tolérée entre la panne et le redémarrage.",
      "Le délai nécessaire pour répliquer un snapshot vers une région secondaire distante.",
      "La quantité maximale de données qu'une entreprise tolère de perdre en cas de sinistre."
    ],
    "answer": 3,
    "explanation": "Le RPO détermine la fréquence des sauvegardes ou de la réplication (perte maximale tolérée), tandis que le RTO fixe le délai maximal de remise en service."
  },
  {
    "id": 163,
    "domain": "D6",
    "notion": "Continuité d'activité & Résilience (RPO/RTO)",
    "q": "Que mesure le RTO (Recovery Time Objective) dans une stratégie de continuité d'activité ?",
    "options": [
      "La quantité maximale de données récentes qu'il est acceptable de perdre lors d'une panne.",
      "La fréquence minimale imposée pour l'exécution des sauvegardes automatisées inter-régions.",
      "Le temps moyen écoulé entre deux défaillances matérielles sur un même cluster de calcul.",
      "Le délai maximal toléré entre un sinistre et le rétablissement du service."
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
      "Basic Support",
      "Enhanced Support",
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
      "Analyser les causes techniques et organisationnelles d'une panne sans sanctionner les individus.",
      "Documenter la chronologie de l'incident afin d'imputer le coût de la panne au budget de l'équipe.",
      "Suspendre systématiquement les mises en production pendant un trimestre après tout incident majeur.",
      "Transférer automatiquement la gestion des alertes critiques vers une équipe externe de support."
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
      "Cloud Billing Budgets",
      "Active Assist Recommender",
      "Managed Instance Groups",
      "Google Cloud Pricing Calculator"
    ],
    "answer": 1,
    "explanation": "Active Assist (Recommender) analyse l'utilisation réelle des ressources et suggère des optimisations de coûts, de sécurité et de performance."
  },
  {
    "id": 167,
    "domain": "D6",
    "notion": "FinOps, Facturation, Budgets & Quotas",
    "q": "Pourquoi la démarche FinOps repose-t-elle sur une collaboration étroite entre les équipes Finance, Technologie et Métiers ?",
    "options": [
      "Car la direction financière doit approuver manuellement chaque déploiement de machine virtuelle.",
      "Car les tarifs Cloud changent selon le service demandeur au sein d'une même organisation.",
      "Car les équipes provisionnent à la demande et doivent piloter ensemble coût et valeur métier.",
      "Car l'architecture technique n'a aucun impact direct sur la facturation mensuelle des ressources."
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
      "Cloud Profiler",
      "Error Reporting",
      "Cloud Monitoring",
      "Cloud Trace"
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
      "Les contrôles Uptime Checks",
      "Les métriques basées sur les logs",
      "Les profils continus Cloud Profiler",
      "Les journaux de flux VPC Flow Logs"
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
      "Carbon Footprint",
      "Active Assist",
      "FinOps Hub Billing",
      "Cloud Asset Inventory"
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
      "Un mécanisme de bascule qui isole une zone défaillante sans couper le service.",
      "Un contrat de niveau de service garantissant une disponibilité minimale de 99,99 %.",
      "Un seuil de saturation mémoire qui déclenche l'arrêt préventif d'une instance.",
      "Un composant unique non redondant dont la panne entraîne l'arrêt complet du système."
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
      "Planifier l'arrêt automatique des instances la nuit et le week-end.",
      "Souscrire des engagements CUD de trois ans sur l'ensemble des instances.",
      "Basculer les machines virtuelles sur des nœuds physiques Sole-Tenant.",
      "Migrer les disques de démarrage vers la classe Cloud Storage Archive."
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
      "Appliquer automatiquement des remises CUD de trois ans sur l'ensemble des projets actifs.",
      "Analyser finement les coûts et créer des tableaux de bord FinOps sur mesure dans Looker.",
      "Bloquer automatiquement le provisionnement des machines virtuelles dès qu'un budget expire.",
      "Réduire les frais de sortie réseau inter-régions lors des transferts de données massifs."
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
      "L'intervalle moyen observé entre deux pannes matérielles majeures en production.",
      "La durée maximale autorisée contractuellement dans le SLA pour clôturer un ticket.",
      "Le délai moyen pour diagnostiquer un incident et rétablir le service.",
      "Le temps moyen requis pour déployer une nouvelle version applicative via CI/CD."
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
      "Appliquer les correctifs logiciels directement en SSH sur les instances actives.",
      "Déployer une nouvelle image testée pour chaque mise à jour et y basculer le trafic.",
      "Verrouiller les serveurs en lecture seule pour empêcher toute modification.",
      "Redémarrer périodiquement les machines existantes sans mettre à jour le code."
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
      "Cloud Trace",
      "Cloud Logging",
      "Cloud Profiler",
      "Error Reporting"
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
      "Réaliser des exercices réguliers de reprise et des tests d'injection de pannes.",
      "Activer la réplication multi-zones sans jamais simuler de bascule applicative.",
      "Multiplier par deux la capacité CPU des instances pour absorber tout trafic imprévu.",
      "Conserver des snapshots mensuels sur le même disque persistant que la production."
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
      "Basic Support gratuit",
      "Support communautaire en ligne",
      "Standard ou Enhanced Support",
      "Support facturation sans SLA technique"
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
      "En arrêtant automatiquement la facturation dès qu'une alerte budgétaire retentit.",
      "En plafonnant la quantité maximale d'une ressource consommable dans un projet.",
      "En supprimant les ressources inactives après vingt-quatre heures sans trafic réseau.",
      "En bloquant les appels API sortants dès qu'un seuil mensuel est atteint."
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
      "Automatiser la refacturation des coûts Cloud entre les différents départements.",
      "Offrir une visibilité unifiée sur métriques, journaux et traces en environnement hybride.",
      "Remplacer les pare-feux réseau en filtrant le trafic HTTP entrant sur les serveurs.",
      "Assurer l'archivage réglementaire à long terme des bases relationnelles critiques."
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
      "Google Cloud Pricing Calculator",
      "FinOps Hub de Cloud Billing",
      "Cloud Asset Inventory Console",
      "BigQuery Billing Data Export"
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
      "Planifier, Provisionner et Facturer",
      "Inform, Optimize et Operate",
      "Estimer, Déployer et Surveiller",
      "Allouer, Limiter et Archiver"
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
      "Les alertes budgétaires ne s'appliquent qu'aux engagements CUD souscrits sur trois années.",
      "Un budget envoie uniquement des alertes sans couper les ressources actives automatiquement.",
      "Le dépassement n'est bloqué que si le compte de facturation est lié à un seul projet.",
      "Les seuils Cloud Billing recalculent la consommation uniquement le dernier jour du mois."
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
      "Utiliser des libellés IAM distincts sur un compte de facturation partagé unique.",
      "Regrouper toutes les filiales dans un projet unique filtré par Cloud Trace.",
      "Conserver un seul compte de facturation et appliquer des quotas par continent.",
      "Associer les projets de chaque filiale à des comptes Cloud Billing distincts."
    ],
    "answer": 3,
    "explanation": "La hiérarchie Organisation -> Dossiers -> Projets combinée aux comptes Cloud Billing et aux labels permet une imputation budgétaire rigoureuse par filiale ou équipe."
  },
  {
    "id": 535,
    "domain": "D6",
    "notion": "Optimisation Compute (CUD, SUD, Spot VMs)",
    "q": "Quelle différence oppose les « Sustained Use Discounts » (SUD) aux « Committed Use Discounts » (CUD) ?",
    "options": [
      "Les SUD sont automatiques sans engagement, alors que les CUD exigent un engagement de 1 ou 3 ans.",
      "Les CUD s'appliquent automatiquement chaque mois, tandis que les SUD exigent un contrat dédié.",
      "Les SUD couvrent uniquement le stockage objet, alors que les CUD réduisent le coût des VM.",
      "Les deux mécanismes imposent un paiement anticipé intégral avant tout déploiement de ressource."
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
      "Cloud Monitoring Alerts",
      "Google Cloud Pricing Calculator",
      "Managed Instance Autoscaler",
      "Active Assist Recommender"
    ],
    "answer": 3,
    "explanation": "Active Assist (Recommender) identifie automatiquement les VM sous-utilisées, disques orphelins et adresses IP inutilisées pour réduire les coûts sans effort."
  },
  {
    "id": 537,
    "domain": "D6",
    "notion": "Optimisation Compute (CUD, SUD, Spot VMs)",
    "q": "Comment Google Cloud permet-il d'éteindre et démarrer automatiquement des VM de développement tous les jours ouvrés à 8h et 19h sans intervention humaine ?",
    "options": [
      "En basculant les VM vers des nœuds dédiés chaque fin de journée.",
      "En convertissant les disques vers Cloud Storage Archive chaque soir.",
      "En appliquant des remises automatiques SUD hors heures ouvrées.",
      "Avec les planifications Instance Schedules ou Cloud Scheduler."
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
      "Cloud Trace",
      "Cloud Logging",
      "Cloud Profiler",
      "Cloud Monitoring"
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
      "Cloud Trace",
      "Cloud Logging",
      "Cloud Profiler",
      "Cloud Monitoring"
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
      "Redimensionner automatiquement les machines virtuelles lors d'un pic CPU.",
      "Archiver les journaux applicatifs dans un bucket Coldline chaque semaine.",
      "Exporter les traces distribuées vers BigQuery pour analyse financière.",
      "Notifier automatiquement les équipes dès qu'une métrique critique dépasse un seuil."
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
      "Le SLI représente l'objectif de fiabilité interne, tandis que le SLO sert de contrat commercial.",
      "Le SLA définit l'indicateur mesuré, le SLO fixe le contrat client et le SLI gère les pénalités.",
      "Le SLO reste toujours moins strict que le SLA pour garantir une marge financière aux équipes.",
      "Le SLI mesure le service réel, le SLO fixe la cible interne et le SLA engage envers le client."
    ],
    "answer": 3,
    "explanation": "Le SLO interne doit toujours être plus exigeant que le SLA contractuel afin d'intervenir et consommer le budget d'erreur interne bien avant de risquer des pénalités SLA."
  },
  {
    "id": 542,
    "domain": "D6",
    "notion": "Culture SRE (SLI/SLO/SLA, Error Budget)",
    "q": "Une équipe SRE dispose d'un budget d'erreur mensuel (Error Budget) entièrement épuisé à la suite de plusieurs pannes causées par des mises en production précipitées. Quelle décision recommande la pratique SRE jusqu'à la fin du mois ?",
    "options": [
      "Doubler le nombre de déploiements quotidiens pour compenser le retard fonctionnel.",
      "Geler les fonctionnalités non critiques pour prioriser la fiabilité et les tests.",
      "Modifier les seuils du SLI afin d'afficher artificiellement un budget d'erreur positif.",
      "Transférer l'ensemble des applications vers des Spot VMs pour réduire la facture."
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
      "Pour archiver l'incident sans impliquer les équipes techniques dans sa résolution.",
      "Pour encourager la transparence et corriger durablement les causes racines techniques.",
      "Pour éviter toute modification des procédures existantes après un arrêt critique.",
      "Pour déléguer l'analyse des pannes exclusivement au support externe Google Cloud."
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
      "Le Toil mesure le temps consacré à la conception d'architectures multi-régions résilientes.",
      "Le Toil regroupe les tâches manuelles répétitives qu'il faut automatiser pour innover.",
      "Le Toil désigne le budget financier dédié au maintien des infrastructures sur site.",
      "Le Toil correspond aux tests de charge automatisés exécutés avant chaque mise en ligne."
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
      "Au maximum 15 minutes de données perdues et un service rétabli sous 1 heure.",
      "Au maximum 1 heure de données perdues et un rétablissement complet sous 15 minutes.",
      "Une sauvegarde complète toutes les heures et une réplication synchrone chaque quart d'heure.",
      "Une coupure tolérée de 15 minutes par mois pour un délai de diagnostic de 1 heure."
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
      "Cold assure un basculement instantané sans coût fixe, alors qu'Active-Active exige un arrêt manuel.",
      "Active-Active s'appuie uniquement sur des snapshots hors ligne, tandis que Cold réplique en continu.",
      "Cold coûte peu avec un RTO long, tandis qu'Active-Active sert deux régions avec un RTO quasi nul.",
      "Les deux architectures offrent le même RTO mais des frais réseau totalement différents."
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
      "La haute disponibilité empêche toute erreur applicative d'altérer les bases en ligne.",
      "La réplication HA propage aussi les suppressions ; seuls les backups restaurent un état antérieur.",
      "Les sauvegardes servent uniquement à l'archivage fiscal et ne permettent aucune reprise système.",
      "La haute disponibilité fonctionne hors ligne tandis que les sauvegardes exigent un réseau dédié."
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
      "Basic Support inclus par défaut",
      "Standard Support avec accès portail",
      "Enhanced ou Premium Support",
      "Support communautaire et forums"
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
      "Pour garder un historique détaillé par projet et label afin de créer des bilans FinOps.",
      "Pour activer automatiquement les engagements CUD sur l'ensemble des nouveaux projets.",
      "Pour transférer la gestion des factures vers l'interface de Cloud Monitoring.",
      "Pour appliquer des quotas de consommation stricts sur les requêtes SQL analytiques."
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
      "Cloud Billing Cost Breakdown",
      "Active Assist Cost Recommender",
      "Google Cloud Pricing Calculator",
      "Cloud Billing Budgets and Alerts"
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
      "La surveillance analyse les journaux tandis que l'observabilité gère les budgets.",
      "Les deux approches fournissent des métriques identiques avec des noms différents.",
      "La surveillance signale qu'un problème survient ; l'observabilité aide à comprendre pourquoi.",
      "L'observabilité remplace totalement les alertes en temps réel par des audits annuels."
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
      "Pour modifier automatiquement les budgets de facturation et les quotas sans validation.",
      "Pour remplacer entièrement Cloud Monitoring et supprimer les journaux de production.",
      "Pour analyser les logs complexes, expliquer les anomalies et proposer des remédiations.",
      "Pour exécuter des sauvegardes physiques automatiques des clusters sur des disques hors ligne."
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
      "Activer Autoclass ou une règle Lifecycle vers Coldline ou Archive.",
      "Répliquer l'ensemble des buckets vers une configuration multi-régions.",
      "Déplacer les données les moins consultées vers des instances Cloud SQL.",
      "Souscrire des engagements CUD de trois ans sur le stockage en classe Standard."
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
      "Les disques détachés déclenchent automatiquement des pénalités de quota sur le projet.",
      "Les disques non supprimés et IP réservées inutilisées restent facturés chaque mois.",
      "Google Cloud convertit automatiquement ces disques en snapshots gratuits après 24 heures.",
      "La facturation s'arrête dès que la machine virtuelle associée cesse de fonctionner."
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
      "À chiffrer automatiquement les données stockées sur les disques SSD.",
      "À ventiler les coûts dans la facturation et filtrer les ressources par équipe.",
      "À appliquer des règles de pare-feu Cloud Armor sur les groupes de VM.",
      "À remplacer les comptes de service IAM lors des appels entre API internes."
    ],
    "answer": 1,
    "explanation": "Les labels se propagent dans l'export de facturation Cloud Billing, permettant une comptabilité analytique précise (chargeback / showback)."
  },
  {
    "id": 556,
    "domain": "D6",
    "notion": "Continuité d'activité & Résilience (RPO/RTO)",
    "q": "Que vérifie une organisation qui réalise des exercices réguliers de « Chaos Engineering » ou de bascule DR planifiée (Game Days) ?",
    "options": [
      "Que les procédures de reprise, alertes et bascules fonctionnent en conditions réelles.",
      "Que les coûts de facturation mensuels restent sous le budget fixé pour l'environnement.",
      "Que les utilisateurs finaux tolèrent une coupure planifiée sans contacter le support.",
      "Que les sauvegardes restent accessibles même depuis une unique zone géographique."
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
      "Car Google Cloud plafonne tous ses SLA contractuels à 99,5 %.",
      "Car une disponibilité maximale réduit la sécurité des données en production.",
      "Car cela explose les coûts, freine l'innovation et reste irréaliste côté réseau.",
      "Car cela oblige à supprimer tout déploiement automatisé durant l'année."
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
      "L'exportation hebdomadaire des journaux vers Cloud Storage Coldline.",
      "La connexion via Identity-Aware Proxy sur chaque machine virtuelle.",
      "La consultation des métriques CPU directement dans Cloud Profiler.",
      "La centralisation indexée des journaux dans Cloud Logging."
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
      "Showback bloque les dépenses excessives, tandis que Chargeback ajuste les quotas IAM.",
      "Chargeback affiche les coûts à titre informatif ; Showback refacture chaque équipe.",
      "Les deux pratiques désignent des méthodes de remboursement automatique par Google.",
      "Showback informe chaque équipe de ses coûts ; Chargeback les refacture à son budget réel."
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
      "Ils convertissent automatiquement les instances Compute Engine en fonctions Cloud Run.",
      "Ils figent la configuration matérielle choisie pendant toute la durée de l'engagement.",
      "Ils s'appliquent uniquement aux disques persistants dans une région définie.",
      "Ils couvrent automatiquement plusieurs familles de VM, régions et services Compute."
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
      "Cloud Logging Log Explorer",
      "Cloud Trace Span Inspector",
      "Cloud Profiler CPU Sampling",
      "Les sondes Uptime Checks"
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
      "Pour concentrer l'ensemble des traitements critiques sur une unique zone géographique.",
      "Pour réduire le nombre de réplicas de base de données et simplifier la facturation.",
      "Pour supprimer le besoin de sauvegardes externes sur Cloud Storage Archive.",
      "Pour qu'aucune panne d'un composant unique n'entraîne l'arrêt complet du service."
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
      "Un engagement contractuel SLA",
      "Un objectif interne SLO",
      "Un indicateur de service SLI",
      "Une enveloppe d'Error Budget mensuel"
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
      "En plafonnant le nombre maximal de ressources créables sans validation d'augmentation.",
      "En suspendant le compte de facturation dès qu'une anomalie réseau est détectée.",
      "En convertissant automatiquement les VM excédentaires en instances préemptives Spot.",
      "En redirigeant les appels API vers des régions secondaires à tarification réduite."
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
      "Cloud Trace",
      "Cloud Profiler",
      "Cloud Monitoring",
      "Error Reporting"
    ],
    "answer": 3,
    "explanation": "Cloud Error Reporting agrège, déduplique et suit les exceptions applicatives en temps réel avec alertes lorsqu'un nouveau type de crash survient."
  },
  {
    "id": 566,
    "domain": "D6",
    "notion": "Optimisation Compute (CUD, SUD, Spot VMs)",
    "q": "Lorsqu'une entreprise transfère très souvent d'énormes volumes de données vers Internet (egress) depuis ses buckets Cloud Storage, quelle action architecturelle réduit les frais réseau sortants ?",
    "options": [
      "Dupliquer les buckets sur tous les continents afin de rapprocher les données.",
      "Basculer les machines virtuelles associées vers des nœuds Sole-Tenant Nodes.",
      "Déplacer les fichiers fréquemment lus vers la classe Cloud Storage Archive.",
      "Activer Cloud CDN devant Cloud Storage pour servir depuis le cache Edge."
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
      "Car une facture totale peut croître avec le succès pendant que le coût par transaction baisse.",
      "Car la facturation Google Cloud dépend uniquement du nombre total d'employés connectés.",
      "Car cette métrique permet de masquer les pics de consommation GPU aux équipes financières.",
      "Car le budget Cloud doit rester strictement identique même si le trafic est multiplié par dix."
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
      "L'infrastructure immuable déployant une nouvelle image validée via CI/CD.",
      "La mise à jour directe en SSH sur les instances actives pour éviter tout redémarrage.",
      "Le verrouillage permanent des configurations afin d'interdire tout changement applicatif.",
      "La suspension temporaire des sauvegardes automatiques durant chaque fenêtre de mise à jour."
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
      "Il impose de migrer l'ensemble des serveurs sur site vers Compute Engine avant collecte.",
      "Il sépare strictement les alertes hybrides dans une console distincte sans corrélation.",
      "Il collecte uniquement les journaux d'audit IAM sans prendre en charge les métriques CPU.",
      "Il collecte métriques et logs hybrides via Ops Agent et OpenTelemetry dans une même vue."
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
      "L'activation automatique de Spot VMs sans redondance.",
      "Le service Event Management pour planifier capacité et astreinte.",
      "La suppression temporaire des équilibreurs de charge régionaux.",
      "Le transfert des journaux de production vers BigQuery sans alertes."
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
      "Fixer des budgets stricts et automatiser l'expiration des sandbox via IaC.",
      "Déployer toutes les démonstrations commerciales dans le projet de production.",
      "Supprimer les labels d'équipe pour alléger la configuration des nouveaux projets.",
      "Désactiver les alertes de facturation sur les projets temporaires."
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
      "Le délai moyen entre l'ouverture d'un ticket et sa prise en charge initiale.",
      "L'intervalle moyen constaté entre deux mises en production automatisées.",
      "Le temps moyen entre la détection d'un incident et le rétablissement.",
      "La durée maximale fixée contractuellement pour la conservation des sauvegardes."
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
      "L'absence de couche de cache obligeant à surdimensionner la base relationnelle.",
      "L'activation des journaux Cloud Audit Logs sur chaque table de configuration.",
      "L'utilisation de labels FinOps pour filtrer les requêtes SQL en production.",
      "Le déploiement de l'application via Cloud Build dans une région européenne."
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
      "L'inter-zones permet le synchrone à faible latence ; l'inter-régions privilégie l'asynchrone.",
      "L'inter-régions reste toujours synchrone sans latence, alors que l'inter-zones est asynchrone.",
      "Les deux modes exigent la coupure complète des écritures applicatives durant chaque sauvegarde.",
      "L'inter-zones garantit la continuité même en cas d'indisponibilité totale d'une région."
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
      "Cloud Trace Explorer",
      "Cloud Logging Analytics Engine",
      "Error Reporting Stack Analyzer",
      "Cloud Monitoring Dashboards"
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
      "Cloud Asset Inventory",
      "FinOps Hub Analytics",
      "Carbon Footprint",
      "Active Assist Recommender"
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
      "Pour éviter la fatigue d'alerte et concentrer l'astreinte sur les impacts réels.",
      "Pour désactiver la surveillance automatique des nœuds sur les clusters GKE.",
      "Pour réduire le nombre de métriques collectées dans Cloud Monitoring.",
      "Pour reporter le diagnostic des incidents critiques aux heures ouvrées."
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
      "Car Cloud Run applique automatiquement des remises CUD sans engagement.",
      "Car les machines Compute Engine ne supportent pas l'arrêt automatique hors heures ouvrées.",
      "Car Cloud Run revient à zéro sans facturation hors trafic, contrairement à une VM.",
      "Car Cloud Run exonère l'entreprise des frais de sortie réseau vers Internet."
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
      "Ouvrir plusieurs tickets parallèles en priorité P1 pour accélérer l'escalade.",
      "Fournir l'ID du projet, l'horodatage UTC, les logs et la priorité réelle.",
      "Joindre les clés privées de compte de service afin de faciliter les tests.",
      "Attendre la résolution interne complète avant de documenter le contexte initial."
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
      "Collecter traces et métriques via un SDK portable sans dépendance fournisseur.",
      "Réduire automatiquement le coût de stockage des logs dans Cloud Logging.",
      "Remplacer les contrôles d'identité IAM par une authentification applicative unique.",
      "Garantir un temps de réponse inférieur à 10 ms pour toute requête inter-régions."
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
      "Supprimer les labels de facturation associés aux ensembles de données.",
      "Fixer des quotas de volume scanné ou passer en tarification par capacité.",
      "Transférer toutes les tables BigQuery vers Cloud Storage Archive chaque soir.",
      "Appliquer des remises automatiques SUD sur les requêtes SQL interactives."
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
      "Il suspend l'ensemble du trafic entrant jusqu'à la réparation manuelle du nœud.",
      "Il redirige les utilisateurs vers une page statique stockée sur Cloud Storage.",
      "Il retire l'instance du routage, répartit le trafic sur les 3 saines et la recrée.",
      "Il augmente automatiquement le quota CPU des trois machines virtuelles actives."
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
      "Réserver le traitement des incidents nocturnes aux seuls architectes ayant conçu le code.",
      "Suspendre les notifications d'astreinte lorsque la procédure dépasse quinze minutes.",
      "Remplacer les tests automatisés par des vérifications manuelles en astreinte.",
      "Permettre à tout ingénieur d'astreinte de diagnostiquer et atténuer un incident vite."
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
      "Maintenir les GPU actifs en continu avec des remises automatiques SUD.",
      "Migrer l'entraînement des modèles vers des disques Cloud Storage Archive.",
      "Utiliser des Spot VMs avec checkpoints et éteindre les GPU hors usage.",
      "Réserver des nœuds dédiés Sole-Tenant facturés à la journée complète."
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
      "Car l'optimisation des coûts reste impossible une fois l'application en ligne.",
      "Car la comptabilité rédige les scripts Terraform de déploiement des ressources.",
      "Car les équipes financières n'ont pas accès aux rapports de Cloud Billing.",
      "Car chaque choix technique impacte les coûts dès la conception de l'architecture."
    ],
    "answer": 3,
    "explanation": "En FinOps, le coût devient une métrique d'architecture non fonctionnelle au même titre que la performance et la sécurité."
  },
  {
    "id": 586,
    "domain": "D6",
    "notion": "Observabilité (Monitoring, Logging, Trace)",
    "q": "À quoi servent les « Log-based Metrics » (métriques basées sur les journaux) dans Cloud Monitoring ?",
    "options": [
      "À convertir des messages de logs en courbes numériques et alertes.",
      "À compresser automatiquement les journaux d'audit avant exportation.",
      "À corréler les traces réseau entre microservices via Cloud Profiler.",
      "À filtrer les attaques applicatives détectées par les règles Cloud Armor."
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
      "Le multi-zones ne supporte pas l'équilibrage de charge HTTP global.",
      "Une panne d'une seule zone interrompt systématiquement les écritures.",
      "Une indisponibilité régionale complète exige une réplication multi-régions.",
      "Les zones d'une même région ne disposent pas d'accès réseau privé."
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
      "Regrouper toutes les évolutions dans une livraison semestrielle unique.",
      "Appliquer les correctifs directement en SSH sur les serveurs en ligne.",
      "Des déploiements fréquents et automatisés avec Canary et rollback rapide.",
      "Suspendre les alertes Cloud Monitoring durant chaque mise en ligne."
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
      "Il applique automatiquement des remises SUD sur des nœuds fixes.",
      "Le client paie uniquement les vCPU, RAM et stockage demandés par ses pods.",
      "Il facture un forfait mensuel fixe quel que soit le volume de conteneurs déployés.",
      "Il supprime le besoin de définir des budgets et alertes dans Cloud Billing."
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
      "En fusionnant les droits administrateur système et gestionnaire de facturation.",
      "En regroupant toutes les équipes dans un unique projet sans droits IAM.",
      "En séparant les rôles IAM techniques et de facturation avec budgets et politiques.",
      "En limitant l'accès à la console de facturation aux seuls chefs de projet."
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
      "Pour archiver les logs d'audit longtemps et limiter les logs verbeux.",
      "Pour accélérer l'exécution des requêtes analytiques dans Looker Studio.",
      "Pour suspendre automatiquement les métriques Cloud Monitoring la nuit.",
      "Pour répliquer les journaux applicatifs vers plusieurs régions simultanément."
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
      "L'entreprise gère elle-même le remplacement des serveurs défaillants.",
      "La haute disponibilité, les mises à jour et l'auto-scaling sont gérés par Google.",
      "Les pannes de zone imposent une restauration manuelle de toutes les tables.",
      "L'adoption du serverless impose de gérer manuellement chaque correctif de sécurité."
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
      "En appliquant exactement le même seuil de latence p99 à tous les services.",
      "En adaptant les SLI : durabilité pour le stockage, latence et disponibilité pour le flux.",
      "En évaluant uniquement le volume de trafic réseau sortant généré par les utilisateurs.",
      "En mesurant exclusivement la charge CPU et mémoire des serveurs durant les heures ouvrées."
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
      "Car Google peut récupérer une Spot VM avec un préavis de 30 secondes.",
      "Car les Spot VMs ne prennent pas en charge l'équilibrage de charge HTTP.",
      "Car les Spot VMs facturent des frais réseau supérieurs aux VM standard.",
      "Car les Spot VMs exigent un engagement préalable de trois ans minimum."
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
      "Supprimer automatiquement les ressources orphelines dans les projets sandbox.",
      "Convertir les dépenses opérationnelles OPEX en investissements matériels.",
      "Visualiser le coût brut, l'impact des remises CUD/SUD et le coût net final.",
      "Appliquer des plafonds de consommation automatiques sur les requêtes SQL."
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
      "Conserver les journaux localement sur chaque nœud pour éviter le trafic réseau.",
      "Désactiver la journalisation détaillée en production afin de réduire la latence.",
      "Utiliser des formats d'horodatage spécifiques par microservice sans lien commun.",
      "Propager un identifiant Trace ID unique reliant les journaux et traces d'une requête."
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
      "La dégradation gracieuse avec découplage et repli.",
      "Le couplage fort monolithique entre tous les modules.",
      "La suppression complète des caches de recommandation.",
      "L'arrêt immédiat du site jusqu'au redémarrage complet."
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
      "Car elle supprime l'obligation de réaliser des revues de code avant la fusion.",
      "Car elle remplace les journaux Cloud Audit Logs par des historiques de compilation.",
      "Car des pipelines reproductibles appliquent scans et contrôles sans oubli manuel.",
      "Car elle autorise les développeurs à modifier directement la production en SSH."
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
      "Active Assist Cost Recommender",
      "Cloud Support Case Escalator",
      "Gemini Cloud Assist intégré",
      "Cloud Shell Admin Troubleshooter"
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
      "Remplacer les équipes d'exploitation par des serveurs dédiés gérés hors ligne sur site.",
      "Fusionner les environnements de développement et production pour réduire les coûts.",
      "Déployer les charges critiques sans budget ni plan de reprise après sinistre.",
      "Exploiter à grande échelle de façon fiable, observable, résiliente et maîtrisée."
    ],
    "answer": 3,
    "explanation": "Passer à l'échelle sereinement dans le Cloud repose sur quatre piliers : gouvernance financière FinOps, observabilité complète, fiabilité SRE et continuité d'activité testée."
  }
];
