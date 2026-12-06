/**
 * Domaine 4 — Moderniser l'infrastructure et les applications avec Google Cloud
 *
 * Pour ajouter ou modifier une question, éditez simplement un objet ci-dessous :
 * - id          : identifiant numérique unique
 * - domain      : "D4"
 * - notion      : thème pédagogique (utilisé dans le suivi prof)
 * - q           : énoncé de la question
 * - options     : tableau de 4 propositions [A, B, C, D]
 * - answer      : index de la bonne réponse (0 = A, 1 = B, 2 = C, 3 = D)
 * - explanation : explication affichée lors de la correction
 */
window.QUESTION_BANK_FILES.D4 = [
  {
    "id": 91,
    "domain": "D4",
    "notion": "Stratégies de migration & Modernisation",
    "q": "Une entreprise souhaite migrer rapidement 50 machines virtuelles existantes depuis son datacenter vers Google Cloud sans modifier leur architecture ni leur code dans un premier temps. Quelle stratégie des « 6R » applique-t-elle ?",
    "options": [
      "Retain (maintien sur site)",
      "Rehost (Lift and Shift)",
      "Retire (mise au rebut)",
      "Refactor (réécriture cloud-native complète)"
    ],
    "answer": 1,
    "explanation": "Le Rehost (Lift and Shift) consiste à déplacer les machines virtuelles telles quelles vers Compute Engine pour sortir rapidement du datacenter."
  },
  {
    "id": 92,
    "domain": "D4",
    "notion": "Stratégies de migration & Modernisation",
    "q": "Une société possède un environnement VMware vSphere sur site et veut le migrer vers Google Cloud sans convertir ses machines virtuelles ni reformer ses administrateurs VMware. Quel service choisir ?",
    "options": [
      "BigQuery",
      "Cloud Run functions",
      "App Engine",
      "Google Cloud VMware Engine (GCVE)"
    ],
    "answer": 3,
    "explanation": "Google Cloud VMware Engine permet d'exécuter nativement une pile VMware complète sur une infrastructure dédiée Google Cloud."
  },
  {
    "id": 93,
    "domain": "D4",
    "notion": "Conteneurs & Kubernetes (GKE, Anthos)",
    "q": "Quelle est la principale différence entre une machine virtuelle (Compute Engine) et un conteneur ?",
    "options": [
      "Les VM ne fonctionnent que sur site et jamais dans le Cloud.",
      "Une VM démarre en quelques millisecondes alors qu'un conteneur prend 10 minutes.",
      "La VM virtualise le matériel complet et embarque son propre système d'exploitation, tandis que le conteneur virtualise uniquement l'espace applicatif en partageant le noyau de l'OS hôte, le rendant beaucoup plus léger et rapide à démarrer.",
      "Les conteneurs ne peuvent exécuter que des bases de données SQL."
    ],
    "answer": 2,
    "explanation": "Les conteneurs empaquettent l'application et ses dépendances sans dupliquer un OS complet, ce qui les rend portables, légers et rapides à démarrer."
  },
  {
    "id": 94,
    "domain": "D4",
    "notion": "Conteneurs & Kubernetes (GKE, Anthos)",
    "q": "Une équipe veut déployer des conteneurs sur un cluster Kubernetes managé sans avoir à dimensionner, configurer ni maintenir les nœuds (serveurs) sous-jacents. Quel mode de Google Kubernetes Engine (GKE) doit-elle choisir ?",
    "options": [
      "GKE Autopilot",
      "Cloud Storage",
      "Cloud VPN",
      "Compute Engine Bare Metal"
    ],
    "answer": 0,
    "explanation": "En mode GKE Autopilot, Google gère intégralement l'infrastructure des nœuds, la sécurité et la mise à l'échelle ; le client paie uniquement les ressources demandées par ses pods."
  },
  {
    "id": 95,
    "domain": "D4",
    "notion": "Conteneurs & Kubernetes (GKE, Anthos)",
    "q": "Une entreprise a besoin de contrôler finement la configuration des nœuds de son cluster Kubernetes, les pilotes matériels et les options réseau avancées. Quel mode GKE convient le mieux ?",
    "options": [
      "GKE Standard",
      "Cloud CDN",
      "Google Workspace",
      "GKE Autopilot"
    ],
    "answer": 0,
    "explanation": "GKE Standard offre une flexibilité et un contrôle complets sur la configuration des pools de nœuds tout en automatisant le plan de contrôle Kubernetes."
  },
  {
    "id": 96,
    "domain": "D4",
    "notion": "Compute & Serverless (Cloud Run, VM, Batch)",
    "q": "Une application web reçoit du trafic uniquement en journée et aucun appel la nuit. L'entreprise veut réduire sa facture à zéro durant les périodes d'inactivité tout en supportant des pics soudains. Quel service choisir ?",
    "options": [
      "Transfer Appliance",
      "Cloud Run (avec mise à l'échelle jusqu'à zéro instance)",
      "Des machines virtuelles allumées en permanence 24h/24",
      "Filestore"
    ],
    "answer": 1,
    "explanation": "Cloud Run ajuste automatiquement le nombre d'instances de conteneurs en fonction du trafic et peut descendre jusqu'à zéro instance active lorsque personne n'utilise le service."
  },
  {
    "id": 97,
    "domain": "D4",
    "notion": "Compute & Serverless (Cloud Run, VM, Batch)",
    "q": "Une entreprise veut exécuter de courts extraits de code (Python ou Node.js) déclenchés automatiquement à chaque fois qu'un fichier image est déposé dans un bucket Cloud Storage. Quel service serverless utiliser ?",
    "options": [
      "Cloud Spanner",
      "Cloud Interconnect",
      "Compute Engine",
      "Cloud Run functions (anciennement Cloud Functions)"
    ],
    "answer": 3,
    "explanation": "Cloud Run functions (FaaS) exécute des fonctions événementielles sans serveur déclenchées par des événements Cloud (Cloud Storage, Pub/Sub, requêtes HTTP)."
  },
  {
    "id": 98,
    "domain": "D4",
    "notion": "Microservices & Gestion API (Apigee)",
    "q": "Une organisation publie de nombreuses API destinées à des partenaires externes et a besoin d'un portail développeurs, d'une gestion fine des quotas, d'une authentification OAuth et d'une monétisation de ses API. Quelle plateforme Google Cloud utiliser ?",
    "options": [
      "Cloud DNS",
      "Cloud Scheduler",
      "Persistent Disk",
      "Apigee"
    ],
    "answer": 3,
    "explanation": "Apigee est la plateforme complète de gestion du cycle de vie des API (API Management) de Google Cloud : sécurité, quotas, analyse et portail développeurs."
  },
  {
    "id": 99,
    "domain": "D4",
    "notion": "Conteneurs & Kubernetes (GKE, Anthos)",
    "q": "Une entreprise exécute des applications conteneurisées à la fois sur Google Cloud, dans son datacenter sur site et sur AWS. Elle souhaite les gérer, les sécuriser et appliquer des politiques communes depuis une console unique. Quelle solution choisir ?",
    "options": [
      "Cloud NAT",
      "Cloud Storage Archive",
      "Google Kubernetes Engine (GKE) Enterprise (anciennement Anthos)",
      "Google Sheets"
    ],
    "answer": 2,
    "explanation": "GKE Enterprise (Anthos) permet d'administrer de façon unifiée des clusters Kubernetes et des applications sur Google Cloud, sur site et sur d'autres Clouds publics."
  },
  {
    "id": 100,
    "domain": "D4",
    "notion": "Microservices & Gestion API (Apigee)",
    "q": "Pourquoi les entreprises remplacent-elles les architectures « monolithes » par des architectures « microservices » ?",
    "options": [
      "Pour empêcher le travail en parallèle de plusieurs équipes.",
      "Pour regrouper tout le code dans un seul fichier exécutable géant.",
      "Pour supprimer l'utilisation des API.",
      "Pour pouvoir développer, déployer et faire évoluer chaque fonctionnalité indépendamment sans bloquer toute l'application."
    ],
    "answer": 3,
    "explanation": "Les microservices découpent une application en services indépendants communicant par API, ce qui accélère les mises en production et améliore la résilience."
  },
  {
    "id": 101,
    "domain": "D4",
    "notion": "Réseau & Connectivité (VPC, Interconnect, VPN)",
    "q": "Une banque souhaite relier son datacenter parisien à son réseau privé VPC sur Google Cloud via une connexion physique dédiée à très haut débit (10 Gbit/s ou 100 Gbit/s) sans passer par l'Internet public. Quelle solution choisir ?",
    "options": [
      "Cloud CDN",
      "Cloud VPN standard",
      "Cloud Interconnect (Dedicated Interconnect)",
      "Cloud NAT"
    ],
    "answer": 2,
    "explanation": "Cloud Interconnect établit une liaison réseau privée directe à haute capacité et faible latence entre l'infrastructure sur site et Google Cloud."
  },
  {
    "id": 102,
    "domain": "D4",
    "notion": "Réseau & Connectivité (VPC, Interconnect, VPN)",
    "q": "Une PME souhaite établir rapidement une connexion chiffrée (IPsec) entre son bureau et Google Cloud en utilisant sa connexion Internet existante à moindre coût. Quel service réseau utiliser ?",
    "options": [
      "Dedicated Interconnect",
      "Cloud VPN",
      "Cloud Vision API",
      "Transfer Appliance"
    ],
    "answer": 1,
    "explanation": "Cloud VPN crée un tunnel chiffré IPsec sécurisé à travers l'Internet public pour relier un réseau d'entreprise à un VPC Google Cloud."
  },
  {
    "id": 103,
    "domain": "D4",
    "notion": "Réseau & Connectivité (VPC, Interconnect, VPN)",
    "q": "Des machines virtuelles hébergées dans un sous-réseau privé sans adresse IP publique doivent télécharger des mises à jour logicielles sur Internet sans être accessibles depuis l'extérieur. Quel service activer ?",
    "options": [
      "Cloud Armor",
      "Cloud NAT",
      "Cloud DNS",
      "Cloud CDN"
    ],
    "answer": 1,
    "explanation": "Cloud NAT (Network Address Translation) permet aux instances privées sans IP externe d'initier des connexions sortantes vers Internet tout en bloquant les connexions entrantes."
  },
  {
    "id": 104,
    "domain": "D4",
    "notion": "Réseau & Connectivité (VPC, Interconnect, VPN)",
    "q": "Quel est le rôle d'un Cloud Load Balancer (équilibreur de charge) devant un groupe de serveurs web ?",
    "options": [
      "Traduire les textes des pages web en plusieurs langues.",
      "Répartir automatiquement le trafic entrant entre plusieurs instances saines sur une ou plusieurs régions et rediriger le trafic en cas de panne d'une instance.",
      "Remplacer le système d'exploitation Linux.",
      "Sauvegarder les bases de données sur bande magnétique."
    ],
    "answer": 1,
    "explanation": "Cloud Load Balancing distribue le trafic utilisateur vers les instances disponibles les plus proches, assurant haute disponibilité et montée en charge."
  },
  {
    "id": 105,
    "domain": "D4",
    "notion": "DevOps, CI/CD & IaC (Cloud Build, Terraform)",
    "q": "Une équipe DevOps souhaite automatiser la compilation de son code, l'exécution des tests unitaires et la création d'images Docker à chaque commit sur Git. Quel service Google Cloud utiliser ?",
    "options": [
      "Cloud Spanner",
      "Looker",
      "Cloud Storage Coldline",
      "Cloud Build"
    ],
    "answer": 3,
    "explanation": "Cloud Build est le service CI/CD sans serveur de Google Cloud qui exécute des étapes de compilation, de test et d'empaquetage de conteneurs."
  },
  {
    "id": 106,
    "domain": "D4",
    "notion": "DevOps, CI/CD & IaC (Cloud Build, Terraform)",
    "q": "Une entreprise veut stocker ses images de conteneurs Docker et ses paquets logiciels de manière privée et sécurisée avec analyse automatique des vulnérabilités. Quel service choisir ?",
    "options": [
      "Cloud Router",
      "Artifact Registry",
      "Cloud Firestore",
      "Google Drive"
    ],
    "answer": 1,
    "explanation": "Artifact Registry est le référentiel centralisé pour stocker des images de conteneurs et des artefacts logiciels sur Google Cloud."
  },
  {
    "id": 107,
    "domain": "D4",
    "notion": "DevOps, CI/CD & IaC (Cloud Build, Terraform)",
    "q": "Que signifie le concept d'« Infrastructure as Code » (IaC) avec des outils comme Terraform sur Google Cloud ?",
    "options": [
      "Remplacer les serveurs par des feuilles de calcul.",
      "Écrire le code de l'application mobile en langage C.",
      "Décrire et provisionner automatiquement les réseaux, VM et services Cloud à l'aide de fichiers de configuration versionnés et reproductibles.",
      "Configurer chaque serveur manuellement en cliquant dans la console."
    ],
    "answer": 2,
    "explanation": "L'Infrastructure as Code permet de créer, modifier et reproduire des environnements Cloud de manière fiable et automatisée sans erreur manuelle."
  },
  {
    "id": 108,
    "domain": "D4",
    "notion": "Compute & Serverless (Cloud Run, VM, Batch)",
    "q": "Une laboratoire de recherche doit exécuter un calcul scientifique massif nécessitant 500 processeurs pendant 4 heures, puis libérer automatiquement toutes les ressources une fois le travail terminé. Quel service managé utiliser ?",
    "options": [
      "Google Workspace",
      "Cloud Batch",
      "Cloud SQL",
      "Cloud Identity"
    ],
    "answer": 1,
    "explanation": "Cloud Batch est un service entièrement géré qui planifie, met en file d'attente et exécute des tâches de calcul par lots (HPC) à grande échelle."
  },
  {
    "id": 109,
    "domain": "D4",
    "notion": "Réseau & Connectivité (VPC, Interconnect, VPN)",
    "q": "Quelle est une caractéristique unique du réseau VPC (Virtual Private Cloud) de Google Cloud par rapport aux fournisseurs traditionnels ?",
    "options": [
      "Un VPC nécessite l'achat de routeurs physiques par le client.",
      "Un VPC est strictement limité à un seul bâtiment.",
      "Un VPC ne permet pas de définir des règles de pare-feu.",
      "Un VPC Google Cloud est une ressource mondiale (globale) permettant à des sous-réseaux situés dans différentes régions de communiquer en privé sans VPN intermédiaire."
    ],
    "answer": 3,
    "explanation": "Contrairement aux VPC strictement régionaux d'autres fournisseurs, le VPC de Google Cloud est global et s'appuie sur le réseau privé mondial de Google."
  },
  {
    "id": 110,
    "domain": "D4",
    "notion": "Compute & Serverless (Cloud Run, VM, Batch)",
    "q": "Une entreprise utilise des instances Compute Engine mais souhaite éviter que l'application ne tombe en panne si une machine virtuelle plante ou subit une charge élevée. Quelle fonctionnalité utiliser ?",
    "options": [
      "Un disque dur externe USB.",
      "Cloud Translation API.",
      "Managed Instance Groups (MIG) avec autoscaling et autohealing.",
      "Cloud Storage Archive."
    ],
    "answer": 2,
    "explanation": "Un groupe d'instances géré (MIG) surveille la santé des VM (autohealing), les recrée en cas de défaillance et ajuste leur nombre selon la charge (autoscaling)."
  },
  {
    "id": 111,
    "domain": "D4",
    "notion": "Réseau & Connectivité (VPC, Interconnect, VPN)",
    "q": "Quel service permet de gérer et publier les enregistrements de noms de domaine (ex: www.entreprise.fr) avec une disponibilité de 100 % ?",
    "options": [
      "Cloud Bigtable",
      "Cloud KMS",
      "Cloud DNS",
      "Cloud Armor"
    ],
    "answer": 2,
    "explanation": "Cloud DNS est le service de système de noms de domaine (DNS) évolutif, fiable et géré de Google Cloud."
  },
  {
    "id": 112,
    "domain": "D4",
    "notion": "Stratégies de migration & Modernisation",
    "q": "Une entreprise veut moderniser une application historique en plusieurs étapes sans tout réécrire d'un coup, en remplaçant progressivement certains modules par des microservices Cloud Run derrière un répartiteur de charge. Quel avantage offre cette approche ?",
    "options": [
      "Réduire les risques de bascule tout en livrant rapidement de la valeur métier.",
      "Augmenter la dette technique matérielle.",
      "Supprimer tous les tests automatisés.",
      "Obliger l'arrêt complet de l'activité pendant 18 mois."
    ],
    "answer": 0,
    "explanation": "La modernisation incrémentale (pattern Strangler Fig) permet de migrer et moderniser module par module sans interrompre le service existant."
  },
  {
    "id": 113,
    "domain": "D4",
    "notion": "Compute & Serverless (Cloud Run, VM, Batch)",
    "q": "Quelle est l'utilité principale d'un « Persistent Disk » attaché à une machine virtuelle Compute Engine ?",
    "options": [
      "Servir uniquement de mémoire cache volatile effacée chaque minute.",
      "Conserver durablement les données même si la machine virtuelle est arrêtée ou redémarrée, indépendamment du cycle de vie de l'instance.",
      "Remplacer le pare-feu réseau VPC.",
      "Gérer les comptes utilisateurs Google Workspace."
    ],
    "answer": 1,
    "explanation": "Les Persistent Disks sont des volumes de stockage réseau durables et redondants découplés des VM Compute Engine."
  },
  {
    "id": 114,
    "domain": "D4",
    "notion": "Compute & Serverless (Cloud Run, VM, Batch)",
    "q": "Une startup développe une application mobile et souhaite une plateforme complète prête à l'emploi incluant authentification, base temps réel, hébergement web et notifications push. Quelle plateforme de Google est dédiée à ce besoin ?",
    "options": [
      "Dataproc",
      "Transfer Appliance",
      "Cloud Interconnect",
      "Firebase"
    ],
    "answer": 3,
    "explanation": "Firebase est la plateforme de développement d'applications mobiles et web de Google intégrée à Google Cloud."
  },
  {
    "id": 115,
    "domain": "D4",
    "notion": "Stratégies de migration & Modernisation",
    "q": "Dans le cadre des stratégies de migration (6R), que signifie « Refactor » (ou Re-architect) ?",
    "options": [
      "Supprimer définitivement une application obsolète.",
      "Copier une VM à l'identique sans aucun changement.",
      "Déplacer les serveurs physiques par camion vers un autre bureau.",
      "Repenser et réécrire l'application pour tirer pleinement parti des services cloud-natifs (microservices, serverless, bases managées)."
    ],
    "answer": 3,
    "explanation": "Le Refactoring consiste à transformer l'architecture applicative pour maximiser l'agilité, la scalabilité et l'optimisation des coûts dans le Cloud."
  },
  {
    "id": 116,
    "domain": "D4",
    "notion": "DevOps, CI/CD & IaC (Cloud Build, Terraform)",
    "q": "Un développeur souhaite tester rapidement des commandes `gcloud` directement depuis son navigateur web sans installer le SDK sur son ordinateur personnel. Quel outil intégré à la console Google Cloud utilise-t-il ?",
    "options": [
      "Cloud Armor",
      "Cloud Spanner",
      "Cloud Shell",
      "Looker Studio"
    ],
    "answer": 2,
    "explanation": "Cloud Shell fournit un environnement en ligne de commande Linux persistant et préconfiguré accessible directement depuis le navigateur."
  },
  {
    "id": 117,
    "domain": "D4",
    "notion": "DevOps, CI/CD & IaC (Cloud Build, Terraform)",
    "q": "Quelle différence existe-t-il entre Cloud Build et Cloud Deploy ?",
    "options": [
      "Ils réalisent exactement la même tâche réseau.",
      "Cloud Build compile le code et construit les artefacts/conteneurs, tandis que Cloud Deploy orchestre la livraison continue vers des environnements cibles (test, préproduction, production).",
      "Cloud Deploy est un service de messagerie électronique.",
      "Cloud Build sert uniquement à stocker des sauvegardes froides."
    ],
    "answer": 1,
    "explanation": "Cloud Build assure l'intégration continue (CI) et Cloud Deploy automatise les pipelines de livraison continue (CD) vers GKE ou Cloud Run."
  },
  {
    "id": 118,
    "domain": "D4",
    "notion": "Conteneurs & Kubernetes (GKE, Anthos)",
    "q": "Pourquoi Google Cloud recommande-t-il l'utilisation de conteneurs standardisés (OCI / Docker) pour la portabilité des applications ?",
    "options": [
      "Parce que les conteneurs fonctionnent uniquement sous Windows 95.",
      "Parce que les conteneurs suppriment le besoin de sauvegardes.",
      "Parce qu'un même conteneur peut s'exécuter de manière identique sur un poste développeur, sur Cloud Run, sur GKE ou sur un autre Cloud.",
      "Parce qu'un conteneur ne nécessite jamais de réseau."
    ],
    "answer": 2,
    "explanation": "La standardisation des conteneurs garantit que l'application et ses dépendances s'exécutent de façon cohérente quel que soit l'environnement d'hébergement."
  },
  {
    "id": 119,
    "domain": "D4",
    "notion": "Compute & Serverless (Cloud Run, VM, Batch)",
    "q": "Quel service Google Cloud permet de déclencher automatiquement des tâches planifiées (ex: lancer un script de nettoyage tous les dimanches à 2h00 du matin, équivalent managé de cron) ?",
    "options": [
      "AlloyDB",
      "Cloud VPN",
      "Cloud Armor",
      "Cloud Scheduler"
    ],
    "answer": 3,
    "explanation": "Cloud Scheduler est un planificateur de tâches cron entièrement géré permettant de déclencher des appels HTTP, Pub/Sub ou Cloud Run à heures fixes."
  },
  {
    "id": 120,
    "domain": "D4",
    "notion": "Microservices & Gestion API (Apigee)",
    "q": "Une entreprise souhaite exposer plusieurs microservices internes via un point d'entrée unique sécurisé gérant le routage, les clés API et le contrôle de débit léger. Quel service sans serveur choisir ?",
    "options": [
      "Cloud HSM",
      "Transfer Appliance",
      "API Gateway",
      "Filestore"
    ],
    "answer": 2,
    "explanation": "API Gateway permet de créer, sécuriser et surveiller facilement des API pour des backends sans serveur comme Cloud Run ou Cloud Run functions."
  }
];
