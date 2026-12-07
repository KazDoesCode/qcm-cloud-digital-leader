/**
 * Domaine 4 - Moderniser l'infrastructure et les applications avec Google Cloud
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
  },
  {
    "id": 391,
    "domain": "D4",
    "notion": "Stratégies de migration & Modernisation",
    "q": "Lors de l'inventaire préalable à une migration Cloud (Discovery & Assessment), une entreprise découvre qu'une ancienne application de reporting n'est plus utilisée par personne depuis 2 ans. Quelle stratégie « R » appliquer ?",
    "options": [
      "Reinvent sur Kubernetes multi-régions.",
      "Retire / Drop (la décommissionner et ne pas la migrer pour économiser immédiatement).",
      "Acheter de nouveaux serveurs sur site pour elle.",
      "Rehost sur les plus grosses VM disponibles."
    ],
    "answer": 1,
    "explanation": "La stratégie Retire (Drop) consiste à supprimer les applications obsolètes ou inutilisées avant de migrer afin de réduire coûts et surface d'attaque."
  },
  {
    "id": 392,
    "domain": "D4",
    "notion": "Stratégies de migration & Modernisation",
    "q": "Une usine exploite un logiciel critique pilotant une machine-outil physique ancienne qui nécessite une liaison série locale directe impossible à déporter à court terme. Quelle stratégie de migration choisir pour ce composant ?",
    "options": [
      "Retain (le conserver temporairement sur site tout en migrant le reste).",
      "Drop immédiat en pleine production.",
      "Reinvent avec Gemini.",
      "Refactor en Cloud Run functions."
    ],
    "answer": 0,
    "explanation": "Retain consiste à conserver délibérément certaines charges de travail sur site lorsqu'une contrainte matérielle, légale ou économique rend leur migration immédiate non pertinente."
  },
  {
    "id": 393,
    "domain": "D4",
    "notion": "Stratégies de migration & Modernisation",
    "q": "Quelle différence existe-t-il entre « Rehost » (Lift and Shift) et « Replatform » (Move and Improve) ?",
    "options": [
      "Rehost déplace l'application telle quelle vers des VM Cloud ; Replatform apporte quelques optimisations managées ciblées (ex. passer sur Cloud SQL) sans réécrire le cœur du code.",
      "Les deux termes désignent exactement la même opération.",
      "Replatform signifie éteindre l'application définitivement.",
      "Rehost oblige à tout réécrire en microservices serverless."
    ],
    "answer": 0,
    "explanation": "Move and Improve (Replatform) conserve l'architecture applicative globale tout en adoptant des briques Cloud managées (bases managées, équilibrage, conteneurs simples)."
  },
  {
    "id": 394,
    "domain": "D4",
    "notion": "Stratégies de migration & Modernisation",
    "q": "Une entreprise décide de découper son ancien logiciel monolithique en microservices conteneurisés et services serverless pour accélérer ses mises en production. Quelle stratégie de modernisation suit-elle ?",
    "options": [
      "Refactor / Rearchitect (ou Reinvent)",
      "Lift and Shift pur",
      "Retain",
      "Retire"
    ],
    "answer": 0,
    "explanation": "Refactorer/réarchitecturer consiste à transformer le code et l'architecture pour tirer pleinement parti des services Cloud-native (conteneurs, serverless, microservices)."
  },
  {
    "id": 395,
    "domain": "D4",
    "notion": "Compute & Serverless (Cloud Run, VM, Batch)",
    "q": "Une équipe possède déjà des conteneurs Docker stateless pour une API REST et souhaite les déployer sans gérer de nœuds Kubernetes, avec mise à l'échelle automatique jusqu'à zéro lorsqu'il n'y a aucun visiteur. Quel service choisir ?",
    "options": [
      "Cloud Run",
      "Google Cloud VMware Engine",
      "Compute Engine Bare Metal",
      "Filestore"
    ],
    "answer": 0,
    "explanation": "Cloud Run est la plateforme serverless pour exécuter des conteneurs à la demande, facturée à l'usage avec scale-to-zero automatique."
  },
  {
    "id": 396,
    "domain": "D4",
    "notion": "Compute & Serverless (Cloud Run, VM, Batch)",
    "q": "Une entreprise souhaite exécuter de petites fonctions événementielles (Node.js/Python) à chaque dépôt de fichier dans Cloud Storage ou message Pub/Sub, en bénéficiant de la tarification et du runtime unifiés Cloud Run. Quel service choisir ?",
    "options": [
      "Cloud Spanner",
      "Cloud Run functions (anciennement Cloud Functions)",
      "Compute Engine Sole-Tenant",
      "Cloud Interconnect"
    ],
    "answer": 1,
    "explanation": "Cloud Run functions permet de déployer du code événementiel pur sans gérer de serveur ni même écrire un Dockerfile manuellement."
  },
  {
    "id": 397,
    "domain": "D4",
    "notion": "Conteneurs & Kubernetes (GKE, Anthos)",
    "q": "Dans Google Kubernetes Engine (GKE), quel avantage majeur offre le mode « GKE Autopilot » par rapport à « GKE Standard » ?",
    "options": [
      "Autopilot interdit l'utilisation de conteneurs Linux.",
      "Autopilot s'exécute uniquement sur des bandes magnétiques.",
      "Google gère automatiquement le provisionnement, la mise à l'échelle, les mises à jour et la sécurité des nœuds sous-jacents ; le client ne paie que pour les ressources demandées par ses pods.",
      "Le client doit configurer manuellement chaque machine virtuelle nœud par nœud."
    ],
    "answer": 2,
    "explanation": "GKE Autopilot est le mode d'exploitation sans serveur/entièrement géré de Kubernetes où Google administre les nœuds, réduisant fortement la charge opérationnelle."
  },
  {
    "id": 398,
    "domain": "D4",
    "notion": "Compute & Serverless (Cloud Run, VM, Batch)",
    "q": "Une banque utilise des logiciels anciens dont la licence fournisseur impose d'être exécutés sur des serveurs physiques isolés sans partage matériel avec d'autres clients Cloud. Quelle option Compute Engine répond à ce besoin ?",
    "options": [
      "Cloud Run functions",
      "Un bucket Cloud Storage standard",
      "Des nœuds mono-locataires (Sole-Tenant Nodes)",
      "Des Spot VMs partagées préemptibles"
    ],
    "answer": 2,
    "explanation": "Les Sole-Tenant Nodes réservent un serveur hôte physique dédié exclusivement à un client sur Compute Engine, facilitant conformité réglementaire et licences BYOL."
  },
  {
    "id": 399,
    "domain": "D4",
    "notion": "Stratégies de migration & Modernisation",
    "q": "Une entreprise industrielle exploite une base Oracle critique très lourde sur matériel spécialisé sur site et souhaite la rapprocher de ses applications Google Cloud à très faible latence sans la réécrire. Quelle offre dédiée propose Google Cloud ?",
    "options": [
      "Bare Metal Solution (ou Oracle Database@Google Cloud)",
      "Cloud Run",
      "Memorystore",
      "Looker Studio"
    ],
    "answer": 0,
    "explanation": "Bare Metal Solution et les offres dédiées permettent d'exécuter des workloads spécialisés comme Oracle sur matériel dédié connecté à très faible latence au réseau Google Cloud."
  },
  {
    "id": 400,
    "domain": "D4",
    "notion": "Conteneurs & Kubernetes (GKE, Anthos)",
    "q": "Pourquoi les conteneurs résolvent-ils le classique problème « ça marche sur mon PC mais pas en production » ?",
    "options": [
      "Parce qu'un conteneur supprime tout besoin de système d'exploitation sur les serveurs hôtes.",
      "Parce qu'un conteneur empaquette l'application avec ses bibliothèques et dépendances exactes dans une unité portable et reproductible.",
      "Parce qu'ils désactivent les pare-feux réseau.",
      "Parce que les conteneurs traduisent automatiquement Java en SQL."
    ],
    "answer": 1,
    "explanation": "En isolant code et dépendances applicatives dans une image immuable, le conteneur s'exécute à l'identique du poste développeur jusqu'à la production."
  },
  {
    "id": 401,
    "domain": "D4",
    "notion": "Microservices & Gestion API (Apigee)",
    "q": "Une assurance veut créer de nouveaux revenus en ouvrant ses API de calcul de devis à des courtiers partenaires et comparateurs web, avec suivi des quotas, portail développeurs et facturation d'accès. Quel service Google Cloud utiliser ?",
    "options": [
      "Transfer Appliance",
      "Cloud DNS",
      "Apigee API Management",
      "Cloud Profiler"
    ],
    "answer": 2,
    "explanation": "Apigee gère le cycle de vie complet des API : sécurité OAuth/clés, limitation de débit, portail développeurs, analytique et monétisation."
  },
  {
    "id": 402,
    "domain": "D4",
    "notion": "Microservices & Gestion API (Apigee)",
    "q": "Quel avantage stratégique offre une architecture de microservices découplée par rapport à une grande application monolithique unique ?",
    "options": [
      "Chaque équipe peut développer, tester, déployer et faire évoluer la capacité de son service indépendamment sans redéployer tout le système.",
      "Tous les développeurs doivent utiliser un seul langage unique.",
      "Les déploiements ne peuvent avoir lieu qu'une fois par an.",
      "Un bug dans un seul module arrête obligatoirement toute l'entreprise."
    ],
    "answer": 0,
    "explanation": "Les microservices favorisent l'autonomie des équipes, les mises en production fréquentes, l'isolation des pannes et la scalabilité granulaire."
  },
  {
    "id": 403,
    "domain": "D4",
    "notion": "Compute & Serverless (Cloud Run, VM, Batch)",
    "q": "Une entreprise exécute des tâches d'encodage vidéo et de simulation financière capables de sauvegarder leur progression et de reprendre après interruption afin de réduire au maximum la facture Compute Engine. Quel type de VM choisir ?",
    "options": [
      "Des Spot VMs",
      "Cloud Spanner",
      "Des instances Bare Metal sur site",
      "Des Sole-Tenant Nodes dédiés"
    ],
    "answer": 0,
    "explanation": "Les Spot VMs offrent jusqu'à 60-91 % de réduction par rapport aux VM standard en échange d'une possible préemption par Google si la capacité est requise."
  },
  {
    "id": 404,
    "domain": "D4",
    "notion": "Compute & Serverless (Cloud Run, VM, Batch)",
    "q": "Une entreprise doit lancer des milliers de tâches de calcul parallèle (batch) avec gestion automatique des files d'attente, réessais et provisionnement de VM/GPU qui s'éteignent dès la fin du travail. Quel service orchestrateur utiliser ?",
    "options": [
      "Cloud Batch",
      "Cloud Armor",
      "Looker",
      "Cloud DNS"
    ],
    "answer": 0,
    "explanation": "Cloud Batch est un service entièrement géré qui planifie, met en file d'attente et exécute des charges de travail batch sur Google Cloud sans gérer manuellement les VM."
  },
  {
    "id": 405,
    "domain": "D4",
    "notion": "Réseau & Connectivité (VPC, Interconnect, VPN)",
    "q": "Une entreprise transfère en continu plusieurs gigabits par seconde de flux financiers et vidéos entre son datacenter parisien et son VPC Google Cloud avec exigence de latence stable sans passer par l'Internet public. Quelle connectivité choisir ?",
    "options": [
      "Cloud Interconnect (Dedicated ou Partner Interconnect)",
      "Un transfert par e-mail",
      "Une adresse IP publique statique sur une VM",
      "Cloud CDN"
    ],
    "answer": 0,
    "explanation": "Cloud Interconnect fournit une liaison physique privée haute capacité (10 à 100+ Gbps) directe entre le réseau sur site et le VPC Google Cloud sans traverser l'Internet public."
  },
  {
    "id": 406,
    "domain": "D4",
    "notion": "Réseau & Connectivité (VPC, Interconnect, VPN)",
    "q": "Dans quel cas choisir plutôt « Cloud VPN » que « Cloud Interconnect » ?",
    "options": [
      "Lorsque l'on exige une fibre physique dédiée de 100 Gbps totalement hors Internet public.",
      "Pour remplacer Kubernetes.",
      "Pour accélérer les fichiers vidéo statiques côté navigateur client.",
      "Pour connecter rapidement et à moindre coût un bureau ou petit datacenter via Internet avec un tunnel chiffré IPsec (débits modérés)."
    ],
    "answer": 3,
    "explanation": "Cloud VPN s'appuie sur Internet via IPsec (mise en place rapide, coût faible), tandis que Cloud Interconnect offre une liaison privée physique à très haut débit et SLA élevé."
  },
  {
    "id": 407,
    "domain": "D4",
    "notion": "Réseau & Connectivité (VPC, Interconnect, VPN)",
    "q": "Une application web hébergée sur des instances Compute Engine dans plusieurs régions reçoit brusquement 10 fois plus de visiteurs. Quels deux mécanismes permettent d'absorber la charge et de répartir les utilisateurs ?",
    "options": [
      "Cloud Shell + Filestore",
      "Cloud Logging + Billing Export",
      "Managed Instance Groups avec Autoscaling + Cloud Load Balancing global",
      "Cloud Storage Archive + Transfer Appliance"
    ],
    "answer": 2,
    "explanation": "Le Cloud Load Balancing répartit le trafic sur les instances saines et vers la région la plus proche, tandis que l'Autoscaling ajoute/retire des VM automatiquement."
  },
  {
    "id": 408,
    "domain": "D4",
    "notion": "DevOps, CI/CD & IaC (Cloud Build, Terraform)",
    "q": "Qu'apporte l'utilisation de Terraform (Infrastructure as Code) dans un projet Google Cloud comptant environnement de dev, préprod et production ?",
    "options": [
      "Désactiver le contrôle IAM.",
      "Garantir que les environnements soient recréés à l'identique de façon automatisée, versionnée sous Git et auditable sans clics manuels sujets aux erreurs.",
      "Remplacer la facturation Cloud par un forfait gratuit.",
      "Éviter d'écrire du code applicatif."
    ],
    "answer": 1,
    "explanation": "L'Infrastructure as Code décrit réseaux, VM, clusters et droits dans des fichiers versionnés, garantissant reproductibilité et réduction des erreurs humaines."
  },
  {
    "id": 409,
    "domain": "D4",
    "notion": "DevOps, CI/CD & IaC (Cloud Build, Terraform)",
    "q": "Une équipe souhaite qu'à chaque commit validé sur GitHub, une pipeline compile le code, exécute les tests unitaires, construise une image Docker et la pousse dans un registre privé. Quel service Google Cloud orchestre ce CI ?",
    "options": [
      "Filestore + Persistent Disk",
      "Cloud Build + Artifact Registry",
      "Cloud Armor + Cloud CDN",
      "BigQuery + Looker"
    ],
    "answer": 1,
    "explanation": "Cloud Build est le service CI serverless qui exécute builds et tests puis stocke images et paquets de manière sécurisée dans Artifact Registry."
  },
  {
    "id": 410,
    "domain": "D4",
    "notion": "Stratégies de migration & Modernisation",
    "q": "Une entreprise utilise 120 VM Compute Engine obtenues via Lift and Shift et veut évaluer automatiquement leur compatibilité pour les transformer en conteneurs sur GKE ou Cloud Run. Quel outil de migration facilite cette modernisation ?",
    "options": [
      "Cloud Trace",
      "Speech-to-Text API",
      "Cloud DNS",
      "Migrate to Containers"
    ],
    "answer": 3,
    "explanation": "Migrate to Containers automatise l'extraction des workloads depuis des VM existantes vers des conteneurs prêts pour GKE ou Cloud Run."
  },
  {
    "id": 411,
    "domain": "D4",
    "notion": "Conteneurs & Kubernetes (GKE, Anthos)",
    "q": "Une entreprise possède déjà des clusters Kubernetes sur AWS et sur site, et veut déployer les mêmes politiques réseau, observabilité et applications depuis une console unique Google Cloud. Quelle solution choisir ?",
    "options": [
      "GKE Enterprise (Anthos)",
      "Compute Engine mono-zone",
      "Cloud Storage Coldline",
      "App Engine Standard"
    ],
    "answer": 0,
    "explanation": "GKE Enterprise permet de gérer et gouverner de manière cohérente des flottes Kubernetes sur Google Cloud, sur site et sur d'autres Clouds."
  },
  {
    "id": 412,
    "domain": "D4",
    "notion": "Compute & Serverless (Cloud Run, VM, Batch)",
    "q": "Une startup hésite entre Compute Engine, GKE et Cloud Run pour une nouvelle API web HTTP sans état développée par une équipe de 3 personnes sans administrateur Kubernetes dédié. Quel choix est le plus pragmatique ?",
    "options": [
      "Cloud Run (conteneurs serverless managés sans cluster à administrer).",
      "Bare Metal Solution.",
      "Google Cloud VMware Engine.",
      "GKE Standard avec configuration manuelle complète de nœuds."
    ],
    "answer": 0,
    "explanation": "Cloud Run offre le meilleur équilibre simplicité/portabilité pour une petite équipe sur une API stateless : pas de nœuds à gérer et facturation uniquement au trafic réel."
  },
  {
    "id": 413,
    "domain": "D4",
    "notion": "Compute & Serverless (Cloud Run, VM, Batch)",
    "q": "Quel type de machine Compute Engine convient le mieux à une base SAP HANA en mémoire nécessitant 4 To de RAM par serveur ?",
    "options": [
      "Une famille de machines optimisées pour la mémoire (Memory-optimized, ex. M2/M3/X4)",
      "Cloud Run functions",
      "Cloud CDN",
      "Une petite instance partagée e2-micro"
    ],
    "answer": 0,
    "explanation": "Compute Engine propose des familles spécialisées : usage général (E2/N2/N4), optimisées calcul (C2/C3), optimisées mémoire (M2/M3/X4) et accélérateurs GPU/TPU."
  },
  {
    "id": 414,
    "domain": "D4",
    "notion": "Microservices & Gestion API (Apigee)",
    "q": "Comment une passerelle API comme Apigee protège-t-elle un ancien système bancaire sur site lorsque l'entreprise lance une application mobile moderne ?",
    "options": [
      "Elle expose des API REST modernes sécurisées, contrôle les pics de requêtes (rate limiting/caching) et traduit les formats sans surcharger ni exposer directement le cœur historique.",
      "Elle ouvre tous les ports réseau internes directement sur Internet.",
      "Elle oblige les clients mobiles à se connecter en VPN d'entreprise.",
      "Elle supprime la base bancaire et la remplace par HTML statique."
    ],
    "answer": 0,
    "explanation": "Apigee joue le rôle de façade moderne et protectrice (pattern Strangler / API facade) devant les systèmes historiques tout en gérant sécurité, quotas et mise en cache."
  },
  {
    "id": 415,
    "domain": "D4",
    "notion": "Stratégies de migration & Modernisation",
    "q": "Quel outil Google Cloud analyse gratuitement l'inventaire sur site (CPU, RAM, dépendances réseau, licences) pour recommander les bonnes tailles de VM et estimer le coût sur Google Cloud avant migration ?",
    "options": [
      "Vision API",
      "Cloud Armor",
      "Cloud Profiler",
      "Migration Center"
    ],
    "answer": 3,
    "explanation": "Google Cloud Migration Center centralise la découverte de parc, l'évaluation d'adéquation Cloud, le TCO estimé et la planification des vagues de migration."
  },
  {
    "id": 416,
    "domain": "D4",
    "notion": "DevOps, CI/CD & IaC (Cloud Build, Terraform)",
    "q": "Lors d'une nouvelle version d'application critique sur GKE ou Cloud Run, comment le déploiement « Canary » réduit-il le risque pour les utilisateurs ?",
    "options": [
      "En dirigeant d'abord un petit pourcentage du trafic (ex. 5 %) vers la nouvelle version pour vérifier sa stabilité avant d'augmenter progressivement à 100 %.",
      "En envoyant les logs uniquement par papier.",
      "En supprimant la version précédente avant tout test.",
      "En coupant le site web pendant 4 heures chaque soir."
    ],
    "answer": 0,
    "explanation": "Le déploiement Canary (supporté nativement par Cloud Deploy / Cloud Run) limite l'impact d'un éventuel bug à une infime fraction du trafic et facilite le rollback immédiat."
  },
  {
    "id": 417,
    "domain": "D4",
    "notion": "DevOps, CI/CD & IaC (Cloud Build, Terraform)",
    "q": "Quelle est la caractéristique d'un déploiement « Blue/Green » ?",
    "options": [
      "Désactiver le pare-feu VPC pendant la mise à jour.",
      "Mettre à jour la base de données sans sauvegarde.",
      "Utiliser exclusivement des serveurs peints en bleu et vert.",
      "Maintenir deux environnements identiques (actuel Blue et nouveau Green), tester Green puis basculer instantanément le routeur/Load Balancer vers Green, avec retour arrière immédiat si besoin."
    ],
    "answer": 3,
    "explanation": "Blue/Green minimise les interruptions lors des mises en production et permet un rollback quasi instantané en rebasculant le trafic vers l'environnement Blue intact."
  },
  {
    "id": 418,
    "domain": "D4",
    "notion": "Réseau & Connectivité (VPC, Interconnect, VPN)",
    "q": "Une entreprise possède plusieurs projets Google Cloud (Ventes, Finance, Données) qui doivent communiquer en privé sans traverser Internet tout en étant gouvernés par l'équipe réseau centrale. Quelle architecture VPC choisir ?",
    "options": [
      "Donner des adresses IP publiques à toutes les bases internes",
      "Déployer un pare-feu différent par employé",
      "Shared VPC (VPC partagé géré depuis un projet hôte central)",
      "Utiliser uniquement Cloud Storage Archive"
    ],
    "answer": 2,
    "explanation": "Shared VPC permet à une organisation de centraliser réseaux et sécurité dans un projet hôte tout en permettant aux projets de service d'y déployer leurs ressources en privé."
  },
  {
    "id": 419,
    "domain": "D4",
    "notion": "Compute & Serverless (Cloud Run, VM, Batch)",
    "q": "Pourquoi une entreprise choisit-elle souvent des machines virtuelles « Custom » sur Compute Engine ?",
    "options": [
      "Pour ajuster précisément le nombre de vCPU et la quantité de RAM aux besoins exacts d'une application au lieu de payer des gabarits fixes surdimensionnés.",
      "Pour éviter d'avoir un système d'exploitation.",
      "Pour obtenir un accès gratuit illimité aux TPU.",
      "Pour remplacer Cloud Spanner."
    ],
    "answer": 0,
    "explanation": "Les Custom Machine Types permettent d'adapter finement le ratio CPU/mémoire aux besoins réels de la charge applicative et d'éviter le gaspillage."
  },
  {
    "id": 420,
    "domain": "D4",
    "notion": "Stratégies de migration & Modernisation",
    "q": "Une société possède des applications d'entreprise basées sur VMware vSphere sur site et veut fermer son datacenter en quelques semaines sans convertir ni réarchitecturer ses VM. Quel service utiliser ?",
    "options": [
      "Pub/Sub",
      "Google Cloud VMware Engine (GCVE)",
      "Cloud Run functions",
      "BigQuery ML"
    ],
    "answer": 1,
    "explanation": "Google Cloud VMware Engine fournit une pile VMware complète et managée sur infrastructure Google Cloud, permettant de migrer des VM vSphere sans modification."
  },
  {
    "id": 421,
    "domain": "D4",
    "notion": "Conteneurs & Kubernetes (GKE, Anthos)",
    "q": "À quoi sert un « orchestrateur de conteneurs » comme Kubernetes (GKE) lorsque l'on passe de quelques conteneurs à plusieurs centaines ?",
    "options": [
      "Remplacer complètement les bases de données BigQuery.",
      "Supprimer la couche réseau VPC.",
      "Envoyer des courriers recommandés postaux.",
      "Planifier le placement sur les nœuds, redémarrer automatiquement les conteneurs en panne, gérer les mises à jour sans coupure et ajuster le nombre de réplicas à la charge."
    ],
    "answer": 3,
    "explanation": "Kubernetes automatise le déploiement, l'auto-réparation, la découverte de services, l'équilibrage et la mise à l'échelle de flottes de conteneurs."
  },
  {
    "id": 422,
    "domain": "D4",
    "notion": "Compute & Serverless (Cloud Run, VM, Batch)",
    "q": "Quelle différence pratique distingue App Engine Standard / Cloud Run de Compute Engine ?",
    "options": [
      "Compute Engine donne un accès complet à l'OS de la VM (IaaS) ; Cloud Run et App Engine gèrent l'infrastructure et mettent à l'échelle automatiquement depuis zéro (serverless/PaaS).",
      "Compute Engine ne supporte pas Linux.",
      "Cloud Run impose de maintenir les câbles réseau physiques.",
      "App Engine sert uniquement à stocker des sauvegardes PDF."
    ],
    "answer": 0,
    "explanation": "Compute Engine convient quand un contrôle OS/noyau bas niveau est requis ; Cloud Run et App Engine libèrent les développeurs de l'administration serveur."
  },
  {
    "id": 423,
    "domain": "D4",
    "notion": "Microservices & Gestion API (Apigee)",
    "q": "Une coopérative agricole veut que des startups partenaires puissent intégrer ses données météo et de parcelles via une interface standardisée sécurisée et documentée. Quel concept technologique facilite cette ouverture ?",
    "options": [
      "Des API (Application Programming Interfaces) publiées et gouvernées avec Apigee.",
      "Partager le mot de passe administrateur SSH de ses serveurs.",
      "Envoyer des clés USB par voie postale.",
      "Ouvrir sa base Cloud SQL directement à `0.0.0.0/0`."
    ],
    "answer": 0,
    "explanation": "Les API fournissent un contrat standardisé, contrôlé et sécurisé permettant à des applications partenaires d'échanger données et services sans exposer les systèmes internes."
  },
  {
    "id": 424,
    "domain": "D4",
    "notion": "DevOps, CI/CD & IaC (Cloud Build, Terraform)",
    "q": "Quelle différence existe-t-il entre « Intégration Continue (CI) » et « Déploiement Continu (CD) » ?",
    "options": [
      "CI gère uniquement le matériel physique ; CD gère uniquement la facturation.",
      "CD interdit tout test automatisé.",
      "Les deux acronymes désignent la sauvegarde de disques durs.",
      "CI compile et teste automatiquement chaque changement de code intégré ; CD automatise la promotion et la mise en production fiable des artefacts validés."
    ],
    "answer": 3,
    "explanation": "En CI/CD (ex. Cloud Build + Cloud Deploy), le CI vérifie la qualité du code à chaque commit, et le CD livre de façon reproductible vers staging et production."
  },
  {
    "id": 425,
    "domain": "D4",
    "notion": "Réseau & Connectivité (VPC, Interconnect, VPN)",
    "q": "Pourquoi est-il recommandé de ne pas attribuer d'adresse IP publique externe aux machines virtuelles internes d'une application (bases de données, traitements backend) ?",
    "options": [
      "Parce que Google Cloud interdit aux VM privées d'utiliser un processeur.",
      "Pour réduire considérablement la surface d'exposition directe sur Internet tout en permettant l'accès sortant contrôlé via Cloud NAT si nécessaire.",
      "Pour augmenter volontairement la latence réseau.",
      "Parce que les adresses IP privées suppriment le besoin de disques durs."
    ],
    "answer": 1,
    "explanation": "Garder les ressources backend sur des adresses privées RFC 1918 derrière un Load Balancer ou IAP/Cloud NAT protège contre les scans et attaques directes depuis Internet."
  },
  {
    "id": 426,
    "domain": "D4",
    "notion": "Compute & Serverless (Cloud Run, VM, Batch)",
    "q": "Lorsqu'une entreprise choisit Compute Engine avec « Live Migration » activé (comportement par défaut), que se passe-t-il lors d'une maintenance planifiée du matériel hôte chez Google ?",
    "options": [
      "L'administrateur client doit intervenir physiquement au datacenter.",
      "La VM est supprimée définitivement avec toutes ses données.",
      "Google déplace à chaud la machine virtuelle en cours d'exécution vers un autre hôte sain sans redémarrage ni coupure de service.",
      "Toutes les connexions réseau passent en classe Archive."
    ],
    "answer": 2,
    "explanation": "La Live Migration déplace de façon transparente les VM actives avant une maintenance matérielle hôte, améliorant la disponibilité sans intervention client."
  },
  {
    "id": 427,
    "domain": "D4",
    "notion": "Stratégies de migration & Modernisation",
    "q": "Pourquoi de nombreuses entreprises adoptent-elles une modernisation « progressive » (itération après migration) plutôt que de tout réécrire avant d'aller dans le Cloud ?",
    "options": [
      "Parce qu'il est impossible d'exécuter des VM sur Google Cloud.",
      "Pour sortir rapidement du datacenter (gains immédiats), maîtriser les risques et moderniser en priorité les services métier à plus fort impact.",
      "Pour conserver leurs anciens coûts CAPEX indéfiniment.",
      "Parce que réécrire 100 % des applications en un week-end ne présente aucun risque."
    ],
    "answer": 1,
    "explanation": "Une approche par vagues (Rehost/Replatform d'abord si besoin, puis conteneurs/serverless sur les domaines prioritaires) réduit les risques et apporte de la valeur plus vite."
  },
  {
    "id": 428,
    "domain": "D4",
    "notion": "Conteneurs & Kubernetes (GKE, Anthos)",
    "q": "Une entreprise souhaite exécuter le même service conteneurisé sur un cloud public et sur des serveurs installés dans ses magasins en cas de perte momentanée d'Internet. Quelle architecture combine ces besoins ?",
    "options": [
      "GKE Enterprise / Kubernetes hybride (Edge + Cloud)",
      "Cloud DNS",
      "Cloud Run functions exclusivement sur Internet",
      "Uniquement BigQuery Omni"
    ],
    "answer": 0,
    "explanation": "GKE Enterprise permet d'exécuter et de gérer de manière homogène des clusters Kubernetes aussi bien dans le Cloud qu'en environnement local/edge."
  },
  {
    "id": 429,
    "domain": "D4",
    "notion": "DevOps, CI/CD & IaC (Cloud Build, Terraform)",
    "q": "Quel avantage concret procure « Artifact Registry » par rapport à stocker des paquets logiciels et images Docker dans des dossiers partagés non structurés ?",
    "options": [
      "Gestion centralisée avec contrôle d'accès IAM, chiffrement, multi-formats (Docker, npm, Maven, Python) et analyse automatique des vulnérabilités.",
      "Exécution de requêtes SQL analytiques.",
      "Suppression automatique de tous les paquets chaque nuit.",
      "Remplacement de Cloud VPN."
    ],
    "answer": 0,
    "explanation": "Artifact Registry sécurise la chaîne d'approvisionnement logicielle (supply chain) en centralisant artefacts, permissions IAM et scan de vulnérabilités."
  },
  {
    "id": 430,
    "domain": "D4",
    "notion": "Réseau & Connectivité (VPC, Interconnect, VPN)",
    "q": "Une entreprise utilise des instances Compute Engine uniquement accessibles depuis un réseau privé mais devant télécharger occasionnellement des correctifs logiciels sécurisés sur Internet. Quel service managé permet cette sortie sans IP publique sur les VM ?",
    "options": [
      "Cloud NAT",
      "Looker Studio",
      "Cloud Spanner",
      "Cloud CDN"
    ],
    "answer": 0,
    "explanation": "Cloud NAT assure la traduction d'adresses sortante managée pour que des VM privées accèdent à Internet en sortie sans jamais accepter de connexion entrante non sollicitée."
  },
  {
    "id": 431,
    "domain": "D4",
    "notion": "Compute & Serverless (Cloud Run, VM, Batch)",
    "q": "Quelle option de disques sur Compute Engine convient lorsque l'application nécessite des IOPS extrêmes (ex. très grosse base transactionnelle sur VM) plutôt que des sauvegardes standard ?",
    "options": [
      "Cloud Storage Archive",
      "Memorystore",
      "Disque local éphémère non sauvegardé pour données critiques",
      "Hyperdisk Extreme / SSD Persistent Disk"
    ],
    "answer": 3,
    "explanation": "Google Cloud propose différentes gammes de disques persistants (Standard, Balanced, SSD, Extreme et Hyperdisk) adaptées aux exigences de débit et d'IOPS."
  },
  {
    "id": 432,
    "domain": "D4",
    "notion": "Microservices & Gestion API (Apigee)",
    "q": "Une plateforme santé expose des API utilisées par des centaines d'hôpitaux et veut éviter qu'un seul partenaire mal configuré envoyant 50 000 requêtes/seconde ne fasse tomber les serveurs pour tous les autres. Quelle fonction Apigee protège l'ensemble ?",
    "options": [
      "La duplication manuelle de la base.",
      "Les politiques de quotas et de limitation de débit (Rate Limiting / Spike Arrest).",
      "La suppression de tous les certificats HTTPS.",
      "Le passage en classe Coldline."
    ],
    "answer": 1,
    "explanation": "Les politiques Spike Arrest et Quota d'Apigee absorbent ou rejettent proprement les rafales anormales par client afin de préserver les backends."
  },
  {
    "id": 433,
    "domain": "D4",
    "notion": "Stratégies de migration & Modernisation",
    "q": "Que désigne le terme « charge de travail » (workload) lors d'un projet de modernisation Cloud ?",
    "options": [
      "Uniquement le poids physique d'un serveur en kilogrammes.",
      "Un câble réseau Ethernet.",
      "Le montant du salaire d'un administrateur.",
      "Un ensemble cohérent d'applications, services, données et ressources informatiques répondant à un objectif métier précis."
    ],
    "answer": 3,
    "explanation": "Une charge de travail (workload) regroupe les composants applicatifs et données qui fonctionnent ensemble pour délivrer une fonction métier."
  },
  {
    "id": 434,
    "domain": "D4",
    "notion": "Conteneurs & Kubernetes (GKE, Anthos)",
    "q": "Une entreprise souhaite éviter de payer pour des nœuds GKE inactifs la nuit lorsque son trafic baisse fortement. Quelle fonctionnalité GKE ajuste automatiquement le nombre de nœuds et de pods ?",
    "options": [
      "Transfer Appliance.",
      "Horizontal Pod Autoscaler combiné au Cluster Autoscaler (ou le mode GKE Autopilot).",
      "La suppression manuelle du cluster tous les soirs à 20h.",
      "Cloud Storage Nearline."
    ],
    "answer": 1,
    "explanation": "L'autoscaling des pods et des nœuds (natif dans GKE Autopilot et configurable en GKE Standard) adapte la capacité consommée au trafic réel."
  },
  {
    "id": 435,
    "domain": "D4",
    "notion": "DevOps, CI/CD & IaC (Cloud Build, Terraform)",
    "q": "Pourquoi est-il recommandé de passer par Google Cloud Shell ou Cloud Workstations plutôt que de stocker des outils et secrets non contrôlés sur des postes personnels ?",
    "options": [
      "Parce que Cloud Shell interdit l'accès au terminal.",
      "Pour imprimer le code sur papier automatiquement.",
      "Pour désactiver l'authentification IAM.",
      "Environnements développeur managés dans le Cloud, préconfigurés, sécurisés dans le VPC, rapides à provisionner et conformes aux politiques de l'entreprise."
    ],
    "answer": 3,
    "explanation": "Cloud Workstations et Cloud Shell offrent des environnements prêts à l'emploi sécurisés dans Google Cloud sans exposer de code source ni de clés localement."
  },
  {
    "id": 436,
    "domain": "D4",
    "notion": "Réseau & Connectivité (VPC, Interconnect, VPN)",
    "q": "Une entreprise déploie un nouveau site web mondial derrière un Cloud Load Balancer HTTP(S). Quel bénéfice clé apporte son adresse IP Anycast mondiale unique ?",
    "options": [
      "Une seule adresse IP mondiale dirige automatiquement chaque utilisateur vers la région saine la plus proche de lui via la dorsale Google.",
      "Elle supprime le protocole DNS dans le monde entier.",
      "Elle ne supporte que le trafic local d'un seul bureau.",
      "Elle oblige tous les utilisateurs européens à passer par un datacenter en Australie."
    ],
    "answer": 0,
    "explanation": "Le Cloud Load Balancing externe global utilise une IP Anycast unique routant intelligemment les utilisateurs vers le backend disponible le plus proche."
  },
  {
    "id": 437,
    "domain": "D4",
    "notion": "Compute & Serverless (Cloud Run, VM, Batch)",
    "q": "Quel piège faut-il surveiller si une application héritée stocke des fichiers uploadés localement sur le disque temporaire d'un conteneur Cloud Run ?",
    "options": [
      "Le conteneur double automatiquement son tarif chaque seconde.",
      "Cloud Run refuse les requêtes HTTP POST.",
      "Les instances Cloud Run sont sans état (stateless) et éphémères : tout fichier écrit uniquement dans le conteneur est perdu lors de l'arrêt ou mise à l'échelle ; il faut écrire dans Cloud Storage ou une base externe.",
      "Les fichiers écrits localement deviennent immédiatement publics dans Google Search."
    ],
    "answer": 2,
    "explanation": "Les architectures serverless/conteneurs doivent externaliser l'état persistant vers Cloud Storage, Cloud SQL, Firestore ou Memorystore."
  },
  {
    "id": 438,
    "domain": "D4",
    "notion": "Stratégies de migration & Modernisation",
    "q": "Une PME veut migrer rapidement plusieurs serveurs Windows et Linux depuis son hébergeur actuel vers Compute Engine avec copie continue en arrière-plan avant bascule finale. Quel service Google Cloud utiliser ?",
    "options": [
      "BigQuery Omni",
      "Migrate to Virtual Machines",
      "Cloud Armor",
      "Speech-to-Text API"
    ],
    "answer": 1,
    "explanation": "Migrate to Virtual Machines réplique les disques des VM sources vers Google Cloud en continu pour limiter au maximum la coupure lors de la bascule."
  },
  {
    "id": 439,
    "domain": "D4",
    "notion": "Microservices & Gestion API (Apigee)",
    "q": "Une entreprise veut monétiser ses données de mobilité urbaine auprès d'applications tierces avec différents paliers d'abonnement (gratuit limité, mensuel pro, paiement à l'appel). Quel composant Apigee facilite ce business model ?",
    "options": [
      "La gestion des produits API, plans tarifaires (Monetization) et portail développeurs intégré d'Apigee.",
      "Une machine virtuelle Spot.",
      "Cloud Profiler.",
      "Un simple serveur NFS Filestore."
    ],
    "answer": 0,
    "explanation": "Apigee transforme des API techniques en produits numériques gérés, mesurés et monétisables via un portail libre-service pour partenaires."
  },
  {
    "id": 440,
    "domain": "D4",
    "notion": "Conteneurs & Kubernetes (GKE, Anthos)",
    "q": "Une entreprise utilise des GPU coûteux sur GKE pour servir un modèle IA interne très demandé en journée mais inutilisé la nuit. Comment optimiser la facture tout en gardant Kubernetes ?",
    "options": [
      "Laisser 10 nœuds GPU allumés à vide 24h/24.",
      "Remplacer GKE par Cloud DNS.",
      "Configurer l'autoscaling (y compris vers 0 nœud dans le node pool GPU la nuit) afin de ne consommer les GPU qu'à la demande.",
      "Déplacer les GPU sur site sans alimentation."
    ],
    "answer": 2,
    "explanation": "L'autoscaling de pools de nœuds GKE jusqu'à zéro permet d'éteindre automatiquement les coûteux nœuds GPU durant les heures creuses."
  },
  {
    "id": 441,
    "domain": "D4",
    "notion": "DevOps, CI/CD & IaC (Cloud Build, Terraform)",
    "q": "Quelle valeur apporte l'adoption de « Cloud Deploy » en complément de « Cloud Build » ?",
    "options": [
      "Cloud Deploy désactive toutes les vérifications de sécurité.",
      "Les deux outils sont des bases NoSQL.",
      "Cloud Deploy remplace BigQuery pour les requêtes SQL.",
      "Cloud Build construit/teste les artefacts (CI) ; Cloud Deploy gère les livraisons progressives (dev -> staging -> prod) avec approbations manuelles et rollbacks audités (CD)."
    ],
    "answer": 3,
    "explanation": "Cloud Deploy est le service de livraison continue managé spécialisé dans la promotion contrôlée vers GKE et Cloud Run."
  },
  {
    "id": 442,
    "domain": "D4",
    "notion": "Réseau & Connectivité (VPC, Interconnect, VPN)",
    "q": "Dans un réseau VPC Google Cloud, quelle portée possède une ressource VPC elle-même par rapport aux sous-réseaux qu'elle contient ?",
    "options": [
      "Un VPC est une ressource mondiale (globale), tandis que chaque sous-réseau (subnet) appartient à une région précise.",
      "Un VPC ne peut pas contenir plusieurs sous-réseaux.",
      "Un sous-réseau couvre obligatoirement tous les continents.",
      "Un VPC est limité à une seule zone unique."
    ],
    "answer": 0,
    "explanation": "Particularité majeure de Google Cloud : un VPC unique s'étend mondialement entre régions sans nécessiter de tunnel VPN inter-régions, avec des sous-réseaux régionaux."
  },
  {
    "id": 443,
    "domain": "D4",
    "notion": "Compute & Serverless (Cloud Run, VM, Batch)",
    "q": "Une application web événementielle doit recevoir une requête HTTP, traiter un formulaire pendant 200 ms et envoyer un e-mail. Quel modèle de calcul minimise la gestion et le coût ?",
    "options": [
      "Serverless (Cloud Run ou Cloud Run functions)",
      "Bare Metal Solution",
      "Un cluster Compute Engine de 20 VM actives 24h/24",
      "Google Cloud VMware Engine"
    ],
    "answer": 0,
    "explanation": "Pour des traitements courts et sporadiques, le serverless ne facture que les millisecondes d'exécution sans aucun coût au repos."
  },
  {
    "id": 444,
    "domain": "D4",
    "notion": "Stratégies de migration & Modernisation",
    "q": "Que signifie la stratégie « Reinvent » (ou Replace par SaaS) dans une feuille de route de modernisation ?",
    "options": [
      "Couper la connexion Internet de l'entreprise.",
      "Abandonner un logiciel maison vieillissant ou lourd (ex. messagerie interne) pour adopter une solution SaaS moderne ou reconstruire un service entièrement natif IA/Cloud.",
      "Acheter exactement le même serveur physique que 10 ans plus tôt.",
      "Copier le disque dur tel quel sans rien modifier."
    ],
    "answer": 1,
    "explanation": "Reinvent / Replace remet à plat le besoin métier pour adopter des offres SaaS ou des architectures Cloud/IA profondément transformées."
  },
  {
    "id": 445,
    "domain": "D4",
    "notion": "Microservices & Gestion API (Apigee)",
    "q": "Quel avantage apporte un « maillage de services » (Service Mesh comme Cloud Service Mesh) dans une architecture comptant 80 microservices sur GKE ?",
    "options": [
      "Remplacer le DNS externe par des fichiers papier.",
      "Supprimer la nécessité de surveiller la latence.",
      "Convertir automatiquement les conteneurs en VM Windows.",
      "Gérer de façon centralisée chiffrement mTLS, observabilité fine et routage de trafic entre microservices sans dupliquer ce code dans chaque service."
    ],
    "answer": 3,
    "explanation": "Un Service Mesh décharge le code applicatif des préoccupations réseau transverses (mTLS, retries, télémétrie, canary routing)."
  },
  {
    "id": 446,
    "domain": "D4",
    "notion": "DevOps, CI/CD & IaC (Cloud Build, Terraform)",
    "q": "Un nouveau développeur rejoint l'équipe et doit mettre 3 jours à configurer son poste localement pour reproduire la production. Comment l'Infrastructure as Code et les conteneurs améliorent-ils cette situation ?",
    "options": [
      "Il suffit de ne plus recruter de développeurs.",
      "On lui remet une copie papier du serveur.",
      "On désactive tous les environnements de test.",
      "L'environnement complet est décrit par code et conteneurs reproductibles, rendant l'onboarding opérationnel en quelques minutes."
    ],
    "answer": 3,
    "explanation": "Des environnements reproductibles par code (Terraform, Docker, Cloud Workstations) accélèrent l'intégration des équipes et suppriment les écarts entre dev et prod."
  },
  {
    "id": 447,
    "domain": "D4",
    "notion": "Compute & Serverless (Cloud Run, VM, Batch)",
    "q": "Quand une entreprise préfère-t-elle utiliser un « Persistent Disk » sur Compute Engine plutôt qu'un « Local SSD » éphémère ?",
    "options": [
      "Lorsque les données doivent survivre à l'arrêt, au redémarrage ou à la suppression de la VM et bénéficier d'instantanés (snapshots) faciles.",
      "Lorsque les données peuvent être perdues à chaque redémarrage de machine.",
      "Pour remplacer Cloud CDN.",
      "Uniquement pour les requêtes DNS."
    ],
    "answer": 0,
    "explanation": "Les Local SSD offrent une latence locale extrême pour du cache/scratch temporaire mais sont éphémères ; les Persistent Disks conservent les données indépendamment du cycle de vie de la VM."
  },
  {
    "id": 448,
    "domain": "D4",
    "notion": "Stratégies de migration & Modernisation",
    "q": "Une entreprise veut migrer ses applications sur Google Cloud mais ses développeurs ne connaissent pas encore Kubernetes ni les architectures événementielles. Quelle approche progressive est la plus réaliste ?",
    "options": [
      "Commencer par des projets pilotes à faible risque (Move/Rehost ou Replatform simple), former les équipes, puis moderniser par étapes vers Cloud Run ou GKE.",
      "Tout réécrire en microservices dès le premier jour sans formation.",
      "Rester éternellement sur site sans rien tester.",
      "Supprimer la base de production avant tout test."
    ],
    "answer": 0,
    "explanation": "Démarrer par des cas ciblés avec accompagnement et montée en compétence limite les risques opérationnels tout en prouvant rapidement la valeur du Cloud."
  },
  {
    "id": 449,
    "domain": "D4",
    "notion": "Réseau & Connectivité (VPC, Interconnect, VPN)",
    "q": "Pourquoi une grande entreprise associe-t-elle souvent deux liaisons « Cloud Interconnect » redondantes dans deux zones métropolitaines différentes ?",
    "options": [
      "Pour convertir son réseau privé en Wi-Fi public.",
      "Pour payer deux fois plus sans bénéfice de fiabilité.",
      "Pour obtenir un SLA réseau jusqu'à 99,99 % et éviter toute coupure si une fibre physique ou un équipement opérateur tombe en panne.",
      "Pour empêcher l'usage de Cloud Storage."
    ],
    "answer": 2,
    "explanation": "La redondance physique multi-sites sur Cloud Interconnect élimine le point de défaillance unique (SPOF) sur la liaison hybride."
  },
  {
    "id": 450,
    "domain": "D4",
    "notion": "Conteneurs & Kubernetes (GKE, Anthos)",
    "q": "Un éditeur SaaS exécute des tâches web en conteneurs qui demandent parfois des GPU ou une configuration système avancée impossible sur Cloud Run standard, tout en voulant un orchestrateur managé. Quel service choisir ?",
    "options": [
      "Google Kubernetes Engine (GKE)",
      "Cloud DNS",
      "Transfer Service",
      "Cloud Storage Archive"
    ],
    "answer": 0,
    "explanation": "GKE donne accès à toute la richesse de l'écosystème Kubernetes (pools spécialisés, politiques réseau fines, charges complexes avec état ou GPU)."
  },
  {
    "id": 451,
    "domain": "D4",
    "notion": "Microservices & Gestion API (Apigee)",
    "q": "Dans une transformation numérique, pourquoi dit-on que les API permettent de « décupler l'innovation sans tout reconstruire » ?",
    "options": [
      "Parce qu'elles remplacent le besoin de réseau.",
      "Parce qu'elles bloquent les partenaires externes.",
      "Parce qu'elles suppriment le code source existant.",
      "Parce qu'elles permettent de réutiliser et combiner des capacités métier existantes (paiement, stock, identité) dans de nouvelles applications mobiles, partenaires ou agents IA."
    ],
    "answer": 3,
    "explanation": "L'économie des API transforme les actifs internes de l'entreprise en briques réutilisables et composables rapidement."
  },
  {
    "id": 452,
    "domain": "D4",
    "notion": "DevOps, CI/CD & IaC (Cloud Build, Terraform)",
    "q": "Quel indicateur DevOps (DORA) mesure la rapidité avec laquelle une équipe transforme un commit validé en fonctionnalité disponible en production ?",
    "options": [
      "Lead Time for Changes (délai d'exécution des changements)",
      "Température moyenne du datacenter",
      "Nombre d'adresses IP statiques",
      "Capacité totale en pétaoctets de Cloud Storage"
    ],
    "answer": 0,
    "explanation": "Les quatre métriques DORA clés sont : Deployment Frequency, Lead Time for Changes, Change Failure Rate et Time to Restore Service."
  },
  {
    "id": 453,
    "domain": "D4",
    "notion": "Compute & Serverless (Cloud Run, VM, Batch)",
    "q": "Une entreprise utilise des instances Compute Engine avec des disques persistants. Pourquoi planifier des « Snapshots » (instantanés) réguliers dans Cloud Storage ?",
    "options": [
      "Pour remplacer les certificats SSL.",
      "Pour désactiver les pare-feux.",
      "Pour augmenter la bande passante HTTP des navigateurs.",
      "Pour sauvegarder de manière incrémentielle et multi-régionale l'état des disques afin de restaurer rapidement une VM ou un volume après incident."
    ],
    "answer": 3,
    "explanation": "Les snapshots incrémentiels offrent des sauvegardes rapides, économiques et restaurables dans d'autres zones ou régions."
  },
  {
    "id": 454,
    "domain": "D4",
    "notion": "Stratégies de migration & Modernisation",
    "q": "Une entreprise souhaite réduire le nombre de licences logicielles coûteuses liées à ses anciens serveurs Windows/SQL Server propriétaires lors de sa migration Cloud. Quelle démarche s'inscrit dans sa modernisation ?",
    "options": [
      "Doubler le nombre de licences propriétaires inutilisées.",
      "Tout copier sur des disques USB.",
      "Acheter de nouveaux mainframes physiques.",
      "Réarchitecturer ou migrer vers des bases managées/open source compatibles (ex. PostgreSQL sur Cloud SQL ou AlloyDB, conteneurs Linux) quand c'est pertinent."
    ],
    "answer": 3,
    "explanation": "La modernisation permet de réduire la dépendance aux licences propriétaires lourdes grâce à Linux, aux conteneurs et aux bases open source managées."
  },
  {
    "id": 455,
    "domain": "D4",
    "notion": "Réseau & Connectivité (VPC, Interconnect, VPN)",
    "q": "Une entreprise veut permettre à des services Google Cloud (BigQuery, Cloud Storage) de communiquer avec des VM privées sans jamais sortir sur l'Internet public. Quelle option réseau VPC répond à ce besoin ?",
    "options": [
      "Cloud CDN public",
      "Achat d'une IP publique par VM",
      "Private Google Access",
      "Ouverture totale sur Internet `0.0.0.0/0`"
    ],
    "answer": 2,
    "explanation": "Private Google Access permet aux instances sans adresse IP externe d'atteindre les API et services Google Cloud en restant sur le réseau privé Google."
  },
  {
    "id": 456,
    "domain": "D4",
    "notion": "Compute & Serverless (Cloud Run, VM, Batch)",
    "q": "Comment fonctionne l'option « Image personnalisée » (Custom Image) sur Compute Engine ?",
    "options": [
      "Générer un logo graphique d'entreprise avec Imagen.",
      "Remplacer le DNS de l'entreprise.",
      "Compresser une vidéo MP4 dans Cloud Storage.",
      "Créer un modèle de disque système déjà configuré et durci (OS, agents, logiciels) pour lancer en quelques secondes de nouvelles VM strictement conformes."
    ],
    "answer": 3,
    "explanation": "Les images personnalisées (« Golden Images ») accélèrent les déploiements, l'autoscaling et la conformité sécurité des VM."
  },
  {
    "id": 457,
    "domain": "D4",
    "notion": "Conteneurs & Kubernetes (GKE, Anthos)",
    "q": "Quel avantage concret offre l'utilisation de « Config Sync » dans GKE Enterprise lorsque l'on gère 30 clusters Kubernetes ?",
    "options": [
      "Éteindre automatiquement tous les clusters le lundi matin.",
      "Supprimer l'historique des commits Git.",
      "Remplacer les conteneurs par du stockage bande.",
      "Appliquer automatiquement par GitOps une configuration et des règles de sécurité identiques à tous les clusters depuis un dépôt Git central."
    ],
    "answer": 3,
    "explanation": "Config Sync garantit que chaque cluster (Cloud ou hybride) reste synchronisé avec la configuration déclarée et auditée dans Git."
  },
  {
    "id": 458,
    "domain": "D4",
    "notion": "Microservices & Gestion API (Apigee)",
    "q": "Lorsqu'un client moderne remplace un gros appel monolithique par 15 appels internes entre microservices, quel outil lui permet de présenter un unique point d'entrée simple et sécurisé aux applications mobiles ?",
    "options": [
      "Cloud Storage Coldline",
      "Cloud Profiler",
      "Une passerelle API (API Gateway / Apigee)",
      "Transfer Appliance"
    ],
    "answer": 2,
    "explanation": "Une API Gateway ou Apigee masque la complexité interne des microservices, gère authentification et routage et simplifie la consommation front-end."
  },
  {
    "id": 459,
    "domain": "D4",
    "notion": "DevOps, CI/CD & IaC (Cloud Build, Terraform)",
    "q": "Pourquoi est-il fortement déconseillé de modifier manuellement des règles réseau ou VM directement dans la console Web en production lorsqu'on utilise Terraform ?",
    "options": [
      "Cela crée une dérive de configuration (Configuration Drift) : l'état réel ne correspond plus au code Git, risquant d'être écrasé au prochain déploiement automatisé.",
      "Terraform supprime automatiquement le projet en cas de clic.",
      "Les règles modifiées manuellement deviennent publiques dans Google Search.",
      "La console Web est facturée à la seconde."
    ],
    "answer": 0,
    "explanation": "En Infrastructure as Code, tout changement doit passer par le dépôt versionné et la pipeline afin d'éviter toute dérive non documentée."
  },
  {
    "id": 460,
    "domain": "D4",
    "notion": "Stratégies de migration & Modernisation",
    "q": "En synthèse, quel critère principal oriente le choix entre Compute Engine (VM), GKE (Kubernetes) et Cloud Run (Serverless conteneurs) ?",
    "options": [
      "Uniquement le nom alphabétique du développeur.",
      "Le choix dépend exclusivement du fournisseur d'accès Internet du domicile.",
      "Cloud Run ne peut exécuter aucune application web HTTP.",
      "Le niveau de contrôle système requis versus le degré d'abstraction et d'automatisation souhaité (VM = contrôle total OS ; GKE = orchestration Kubernetes riche ; Cloud Run = simplicité serverless maximale)."
    ],
    "answer": 3,
    "explanation": "Google Cloud offre un continuum de calcul permettant d'équilibrer contrôle fin de l'infrastructure et vélocité serverless selon les besoins de chaque charge."
  }
];
