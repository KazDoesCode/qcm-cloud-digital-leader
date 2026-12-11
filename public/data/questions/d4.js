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
      "Retain (maintien provisoire sur site)",
      "Rehost (Lift and Shift sans modification)",
      "Retire (mise au rebut de l'application)",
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
      "Compute Engine avec réplication VM",
      "GKE Enterprise pour charges hybrides",
      "Cloud Run pour services sans serveur",
      "Google Cloud VMware Engine managé"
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
      "La VM exécute uniquement des charges Windows, tandis que le conteneur sert exclusivement aux microservices Linux sans disque.",
      "La VM partage le noyau du serveur physique, tandis que le conteneur embarque un hyperviseur dédié et son propre noyau isolé.",
      "La VM virtualise le matériel avec un OS complet, tandis que le conteneur isole l'application en partageant le noyau hôte.",
      "La VM ne fonctionne qu'en mode mono-locataire, tandis que le conteneur impose un réseau privé virtuel distinct par processus."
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
      "GKE Autopilot à gestion automatisée des nœuds",
      "GKE Standard avec pools de nœuds configurables",
      "Compute Engine avec orchestration manuelle",
      "Cloud Run avec gestion explicite des serveurs"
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
      "GKE Standard avec contrôle des pools de nœuds",
      "GKE Autopilot à provisionnement automatique",
      "Cloud Run avec conteneurs sans serveur",
      "App Engine Standard à environnement géré"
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
      "Compute Engine avec instances allouées en continu",
      "Cloud Run avec mise à l'échelle jusqu'à zéro",
      "GKE Standard avec nœuds GPU réservés à l'année",
      "Google Cloud VMware Engine en cluster dédié"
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
      "Compute Engine avec script cron local",
      "Cloud Batch pour calculs HPC planifiés",
      "App Engine Flexible avec VM persistantes",
      "Cloud Run functions déclenchées par événement"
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
      "Cloud Load Balancing avec routage HTTP",
      "Cloud Endpoints pour proxy interne simple",
      "Apigee pour la gestion complète des API",
      "API Gateway pour backends sans serveur"
    ],
    "answer": 2,
    "explanation": "Apigee est la plateforme complète de gestion du cycle de vie des API (API Management) de Google Cloud : sécurité, quotas, analyse et portail développeurs."
  },
  {
    "id": 99,
    "domain": "D4",
    "notion": "Conteneurs & Kubernetes (GKE, Anthos)",
    "q": "Une entreprise exécute des applications conteneurisées à la fois sur Google Cloud, dans son datacenter sur site et sur AWS. Elle souhaite les gérer, les sécuriser et appliquer des politiques communes depuis une console unique. Quelle solution choisir ?",
    "options": [
      "Cloud Run déployé séparément par fournisseur",
      "Compute Engine avec scripts Terraform locaux",
      "GKE Enterprise pour flottes multi-cloud",
      "Cloud Load Balancing avec routage Anycast"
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
      "Pour regrouper l'ensemble des modules métier dans un unique binaire déployé d'un bloc.",
      "Pour éliminer tout échange réseau entre composants et supprimer l'usage des API.",
      "Pour imposer un langage de programmation et une base de données uniques à chaque équipe.",
      "Pour développer, déployer et faire évoluer chaque fonctionnalité de façon indépendante."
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
      "Cloud VPN haute disponibilité sur Internet",
      "Cloud NAT avec passerelle réseau sortante",
      "Cloud Interconnect dédié hors Internet",
      "Cloud CDN avec points de présence périphériques"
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
      "Dedicated Interconnect par fibre privée",
      "Cloud VPN avec tunnel chiffré IPsec",
      "Cloud NAT pour accès sortant privé",
      "Cloud Armor pour filtrage applicatif"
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
      "Cloud Armor pour protection anti-DDoS",
      "Cloud NAT pour connexions sortantes",
      "Cloud DNS pour résolution de domaines",
      "Cloud CDN pour mise en cache globale"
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
      "Chiffrer les disques persistants des machines virtuelles avec des clés gérées.",
      "Répartir le trafic entrant entre instances saines et contourner celles en panne.",
      "Allouer automatiquement des adresses IP publiques statiques à chaque conteneur.",
      "Traduire les noms de domaine internes en enregistrements DNS privés multi-zones."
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
      "Artifact Registry pour stockage d'images",
      "Cloud Deploy pour livraison progressive",
      "Cloud Scheduler pour tâches périodiques",
      "Cloud Build pour pipelines CI sans serveur"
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
      "Cloud Source Repositories pour code Git",
      "Artifact Registry pour images et paquets",
      "Cloud Build pour compilation automatisée",
      "Cloud Storage pour objets non structurés"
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
      "Configurer manuellement chaque ressource réseau via l'interface console Google Cloud.",
      "Compiler le code métier de l'application directement dans le noyau du système hôte.",
      "Décrire et provisionner l'infrastructure via des fichiers déclaratifs versionnés.",
      "Exécuter uniquement des conteneurs éphémères sans aucun paramétrage de réseau VPC."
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
      "Cloud Batch pour calculs par lots",
      "Cloud Scheduler pour appels planifiés",
      "App Engine Standard pour API durables",
      "Cloud Run functions pour micro-scripts"
    ],
    "answer": 0,
    "explanation": "Cloud Batch est un service entièrement géré qui planifie, met en file d'attente et exécute des tâches de calcul par lots (HPC) à grande échelle."
  },
  {
    "id": 109,
    "domain": "D4",
    "notion": "Réseau & Connectivité (VPC, Interconnect, VPN)",
    "q": "Quelle est une caractéristique unique du réseau VPC (Virtual Private Cloud) de Google Cloud par rapport aux fournisseurs traditionnels ?",
    "options": [
      "Un VPC est strictement isolé à une seule zone et exige un tunnel VPN entre régions.",
      "Un VPC impose l'attribution d'adresses IP publiques externes à toutes les instances.",
      "Un VPC délègue la gestion physique des routeurs et câbles optiques au client final.",
      "Un VPC est global et permet aux sous-réseaux de différentes régions de communiquer en privé."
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
      "Local SSD éphémères attachés aux instances",
      "Sole-Tenant Nodes dédiés sur hôte physique",
      "Managed Instance Groups avec autohealing",
      "Cloud Interconnect avec bascule multi-site"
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
      "Cloud DNS pour les zones de domaines",
      "Cloud NAT pour la traduction IP sortante",
      "Cloud Router pour le routage dynamique BGP",
      "Cloud Armor pour la protection applicative"
    ],
    "answer": 0,
    "explanation": "Cloud DNS est le service de système de noms de domaine (DNS) évolutif, fiable et géré de Google Cloud."
  },
  {
    "id": 112,
    "domain": "D4",
    "notion": "Stratégies de migration & Modernisation",
    "q": "Une entreprise veut moderniser une application historique en plusieurs étapes sans tout réécrire d'un coup, en remplaçant progressivement certains modules par des microservices Cloud Run derrière un répartiteur de charge. Quel avantage offre cette approche ?",
    "options": [
      "Supprimer l'ensemble des environnements de test avant mise en production.",
      "Réduire les risques de bascule tout en livrant vite de la valeur métier.",
      "Maintenir l'intégralité du code monolithique sur site sans changement.",
      "Imposer une interruption complète du service durant toute la refonte."
    ],
    "answer": 1,
    "explanation": "La modernisation incrémentale (pattern Strangler Fig) permet de migrer et moderniser module par module sans interrompre le service existant."
  },
  {
    "id": 113,
    "domain": "D4",
    "notion": "Compute & Serverless (Cloud Run, VM, Batch)",
    "q": "Quelle est l'utilité principale d'un « Persistent Disk » attaché à une machine virtuelle Compute Engine ?",
    "options": [
      "Conserver les données durablement même après l'arrêt ou le redémarrage de la VM.",
      "Servir uniquement de cache mémoire volatile effacé à chaque extinction de la VM.",
      "Filtrer le trafic réseau entrant à la place des règles de pare-feu du VPC.",
      "Synchroniser les comptes utilisateurs et groupes entre Cloud Identity et IAM."
    ],
    "answer": 0,
    "explanation": "Les Persistent Disks sont des volumes de stockage réseau durables et redondants découplés des VM Compute Engine."
  },
  {
    "id": 114,
    "domain": "D4",
    "notion": "Compute & Serverless (Cloud Run, VM, Batch)",
    "q": "Une startup développe une application mobile et souhaite une plateforme complète prête à l'emploi incluant authentification, base temps réel, hébergement web et notifications push. Quelle plateforme de Google est dédiée à ce besoin ?",
    "options": [
      "Compute Engine avec serveurs Linux nus",
      "GKE Standard avec contrôle complet du cluster",
      "Cloud Batch pour traitements parallèles",
      "Firebase pour applications mobiles et web"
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
      "Décommissionner définitivement une application devenue obsolète avant migration.",
      "Déplacer des machines virtuelles à l'identique sans modifier leur architecture.",
      "Conserver l'application sur site en raison de contraintes matérielles locales.",
      "Réécrire l'application pour exploiter les microservices et services cloud-natifs."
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
      "Cloud Shell dans la console navigateur",
      "Cloud Build pour compilation automatisée",
      "Cloud Deploy pour livraison continue",
      "Cloud Trace pour analyse de latence"
    ],
    "answer": 0,
    "explanation": "Cloud Shell fournit un environnement en ligne de commande Linux persistant et préconfiguré accessible directement depuis le navigateur."
  },
  {
    "id": 117,
    "domain": "D4",
    "notion": "DevOps, CI/CD & IaC (Cloud Build, Terraform)",
    "q": "Quelle différence existe-t-il entre Cloud Build et Cloud Deploy ?",
    "options": [
      "Cloud Build stocke les images Docker, tandis que Cloud Deploy fournit un terminal shell.",
      "Cloud Deploy compile le code source Git, tandis que Cloud Build archive les logs système.",
      "Cloud Build compile et teste les images, tandis que Cloud Deploy orchestre leur livraison.",
      "Cloud Build gère les secrets IAM, tandis que Cloud Deploy administre les règles pare-feu."
    ],
    "answer": 2,
    "explanation": "Cloud Build assure l'intégration continue (CI) et Cloud Deploy automatise les pipelines de livraison continue (CD) vers GKE ou Cloud Run."
  },
  {
    "id": 118,
    "domain": "D4",
    "notion": "Conteneurs & Kubernetes (GKE, Anthos)",
    "q": "Pourquoi Google Cloud recommande-t-il l'utilisation de conteneurs standardisés (OCI / Docker) pour la portabilité des applications ?",
    "options": [
      "Parce qu'un conteneur impose l'exécution exclusive sur des nœuds dédiés Bare Metal.",
      "Parce qu'un conteneur inclut un hyperviseur complet et un OS invité indépendant.",
      "Parce qu'un conteneur élimine toute gestion de dépendances au sein d'un VPC privé.",
      "Parce qu'un conteneur s'exécute à l'identique en local, sur Cloud Run ou sur GKE."
    ],
    "answer": 3,
    "explanation": "La standardisation des conteneurs garantit que l'application et ses dépendances s'exécutent de façon cohérente quel que soit l'environnement d'hébergement."
  },
  {
    "id": 119,
    "domain": "D4",
    "notion": "Compute & Serverless (Cloud Run, VM, Batch)",
    "q": "Quel service Google Cloud permet de déclencher automatiquement des tâches planifiées (ex: lancer un script de nettoyage tous les dimanches à 2h00 du matin, équivalent managé de cron) ?",
    "options": [
      "Cloud Scheduler pour tâches cron gérées",
      "Cloud Tasks pour files asynchrones",
      "Cloud Run functions pour webhooks HTTP",
      "Cloud Build pour intégration continue"
    ],
    "answer": 0,
    "explanation": "Cloud Scheduler est un planificateur de tâches cron entièrement géré permettant de déclencher des appels HTTP, Pub/Sub ou Cloud Run à heures fixes."
  },
  {
    "id": 120,
    "domain": "D4",
    "notion": "Microservices & Gestion API (Apigee)",
    "q": "Une entreprise souhaite exposer plusieurs microservices internes via un point d'entrée unique sécurisé gérant le routage, les clés API et le contrôle de débit léger. Quel service sans serveur choisir ?",
    "options": [
      "Cloud DNS pour résolution interne",
      "Cloud NAT pour trafic sortant privé",
      "API Gateway pour backends serverless",
      "Cloud Armor pour filtrage anti-DDoS"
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
      "Reinvent en reconstruisant sur Kubernetes",
      "Retire en décommissionnant l'application",
      "Retain en maintenant les serveurs sur site",
      "Rehost à l'identique sur Compute Engine"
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
      "Retain en conservant le composant sur site",
      "Retire avec arrêt définitif en production",
      "Replatform vers des conteneurs Cloud Run",
      "Refactor en fonctions événementielles"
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
      "Rehost migre les VM à l'identique, tandis que Replatform adopte quelques briques managées.",
      "Rehost réécrit tout le code applicatif, tandis que Replatform coupe les serveurs existants.",
      "Replatform migre sur bande magnétique, tandis que Rehost impose une refonte en microservices.",
      "Rehost supprime la base de données locale, tandis que Replatform la laisse hors ligne."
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
      "Lift and Shift à l'identique sur VM",
      "Retain temporaire sur matériel local",
      "Refactor ou réarchitecture native",
      "Retire avec suppression de l'outil"
    ],
    "answer": 2,
    "explanation": "Refactorer/réarchitecturer consiste à transformer le code et l'architecture pour tirer pleinement parti des services Cloud-native (conteneurs, serverless, microservices)."
  },
  {
    "id": 395,
    "domain": "D4",
    "notion": "Compute & Serverless (Cloud Run, VM, Batch)",
    "q": "Une équipe possède déjà des conteneurs Docker stateless pour une API REST et souhaite les déployer sans gérer de nœuds Kubernetes, avec mise à l'échelle automatique jusqu'à zéro lorsqu'il n'y a aucun visiteur. Quel service choisir ?",
    "options": [
      "Google Cloud VMware Engine dédié",
      "Compute Engine sur nœuds Bare Metal",
      "Cloud Run avec conteneurs sans serveur",
      "GKE Standard avec pools personnalisés"
    ],
    "answer": 2,
    "explanation": "Cloud Run est la plateforme serverless pour exécuter des conteneurs à la demande, facturée à l'usage avec scale-to-zero automatique."
  },
  {
    "id": 396,
    "domain": "D4",
    "notion": "Compute & Serverless (Cloud Run, VM, Batch)",
    "q": "Une entreprise souhaite exécuter de petites fonctions événementielles (Node.js/Python) à chaque dépôt de fichier dans Cloud Storage ou message Pub/Sub, en bénéficiant de la tarification et du runtime unifiés Cloud Run. Quel service choisir ?",
    "options": [
      "Compute Engine Sole-Tenant dédié",
      "Cloud Run functions événementielles",
      "Cloud Batch pour tâches planifiées",
      "GKE Standard avec contrôle des nœuds"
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
      "Autopilot donne accès au matériel physique dédié sans virtualisation de cluster.",
      "Autopilot impose la configuration manuelle de chaque pool de nœuds et OS hôte.",
      "Google gère les nœuds sous-jacents et le client paie uniquement les ressources de pods.",
      "Autopilot exécute les conteneurs hors réseau VPC sans règles de sécurité IAM."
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
      "Des Spot VMs préemptibles à tarif réduit",
      "Des instances Cloud Run sans serveur",
      "Des machines virtuelles partagées E2",
      "Des Sole-Tenant Nodes mono-locataires"
    ],
    "answer": 3,
    "explanation": "Les Sole-Tenant Nodes réservent un serveur hôte physique dédié exclusivement à un client sur Compute Engine, facilitant conformité réglementaire et licences BYOL."
  },
  {
    "id": 399,
    "domain": "D4",
    "notion": "Stratégies de migration & Modernisation",
    "q": "Une entreprise industrielle exploite une base Oracle critique très lourde sur matériel spécialisé sur site et souhaite la rapprocher de ses applications Google Cloud à très faible latence sans la réécrire. Quelle offre dédiée propose Google Cloud ?",
    "options": [
      "Cloud Run avec conteneurs sans état",
      "Memorystore pour cache Redis managé",
      "App Engine Standard à mise à l'échelle",
      "Bare Metal Solution sur matériel dédié"
    ],
    "answer": 3,
    "explanation": "Bare Metal Solution et les offres dédiées permettent d'exécuter des workloads spécialisés comme Oracle sur matériel dédié connecté à très faible latence au réseau Google Cloud."
  },
  {
    "id": 400,
    "domain": "D4",
    "notion": "Conteneurs & Kubernetes (GKE, Anthos)",
    "q": "Pourquoi les conteneurs résolvent-ils le classique problème « ça marche sur mon PC mais pas en production » ?",
    "options": [
      "Parce qu'un conteneur supprime tout système d'exploitation sur le serveur hôte.",
      "Parce qu'il empaquette code et dépendances dans une image portable identique.",
      "Parce qu'il recompile automatiquement le code source selon l'OS du datacenter.",
      "Parce qu'il désactive les contrôles réseau et pare-feu entre environnements."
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
      "API Gateway pour proxy léger HTTP",
      "Cloud Armor pour protection WAF",
      "Apigee pour monétisation et portail API",
      "Cloud Load Balancing pour trafic global"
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
      "Chaque équipe déploie et fait évoluer son service indépendamment sans tout bloquer.",
      "Tous les développeurs utilisent un unique binaire partagé déployé à l'année.",
      "Toute modification d'un module impose le redémarrage complet du système entier.",
      "Les échanges internes suppriment les API au profit d'accès directs aux disques."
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
      "Des Sole-Tenant Nodes sur hôte dédié",
      "Des Spot VMs tolérantes aux interruptions",
      "Des instances N2 avec engagement 3 ans",
      "Des serveurs Bare Metal sans hyperviseur"
    ],
    "answer": 1,
    "explanation": "Les Spot VMs offrent jusqu'à 60-91 % de réduction par rapport aux VM standard en échange d'une possible préemption par Google si la capacité est requise."
  },
  {
    "id": 404,
    "domain": "D4",
    "notion": "Compute & Serverless (Cloud Run, VM, Batch)",
    "q": "Une entreprise doit lancer des milliers de tâches de calcul parallèle (batch) avec gestion automatique des files d'attente, réessais et provisionnement de VM/GPU qui s'éteignent dès la fin du travail. Quel service orchestrateur utiliser ?",
    "options": [
      "Cloud Scheduler pour tâches périodiques",
      "Cloud Run functions pour appels courts",
      "App Engine Standard pour API durables",
      "Cloud Batch pour calculs parallèles"
    ],
    "answer": 3,
    "explanation": "Cloud Batch est un service entièrement géré qui planifie, met en file d'attente et exécute des charges de travail batch sur Google Cloud sans gérer manuellement les VM."
  },
  {
    "id": 405,
    "domain": "D4",
    "notion": "Réseau & Connectivité (VPC, Interconnect, VPN)",
    "q": "Une entreprise transfère en continu plusieurs gigabits par seconde de flux financiers et vidéos entre son datacenter parisien et son VPC Google Cloud avec exigence de latence stable sans passer par l'Internet public. Quelle connectivité choisir ?",
    "options": [
      "Cloud Interconnect par liaison privée",
      "Cloud VPN par tunnel IPsec sur Internet",
      "Cloud NAT avec passerelle IP sortante",
      "Cloud CDN avec cache périphérique global"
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
      "Pour disposer d'une fibre physique dédiée de 100 Gbit/s totalement hors Internet.",
      "Pour mettre en cache des contenus vidéo statiques en périphérie mondiale.",
      "Pour répartir le trafic HTTP entrant sur plusieurs régions avec IP Anycast.",
      "Pour relier vite et à bas coût un bureau via Internet par tunnel chiffré IPsec."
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
      "Cloud Armor et Cloud DNS avec politiques de routage privé",
      "Cloud VPN haute disponibilité et Cloud Router dynamique",
      "Managed Instance Groups avec autoscaling et Load Balancing",
      "Sole-Tenant Nodes dédiés et disques persistants zonaux"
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
      "Provisionner chaque environnement à la main dans la console pour plus de contrôle.",
      "Recréer des environnements identiques de façon automatisée, versionnée et fiable.",
      "Supprimer les contrôles IAM pour accélérer le déploiement des équipes dev.",
      "Remplacer la gestion des conteneurs par des copies manuelles de disques locaux."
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
      "Cloud Deploy et Cloud Scheduler",
      "Cloud Build et Artifact Registry",
      "Cloud Workstations et Cloud Shell",
      "Cloud Armor et Cloud Load Balancing"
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
      "Migrate to Virtual Machines pour VM",
      "Storage Transfer Service pour objets",
      "Google Cloud VMware Engine dédié",
      "Migrate to Containers pour GKE"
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
      "GKE Enterprise pour multi-cloud",
      "Compute Engine en mode mono-zone",
      "App Engine Standard multi-région",
      "Cloud Run avec services isolés"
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
      "Cloud Run en mode serverless sans cluster",
      "Bare Metal Solution sur serveur dédié",
      "Google Cloud VMware Engine sur cluster",
      "GKE Standard avec gestion manuelle des nœuds"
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
      "Une famille de machines optimisées mémoire",
      "Une famille de machines optimisées calcul pur",
      "Une instance partagée E2 à faible empreinte",
      "Un environnement Cloud Run functions sans état"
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
      "Elle expose directement toutes les tables de la base historique sur Internet public.",
      "Elle expose des API sécurisées et limite les pics sans surcharger le cœur bancaire.",
      "Elle impose à chaque utilisateur mobile d'ouvrir un tunnel VPN IPsec vers l'agence.",
      "Elle migre automatiquement les données bancaires vers des fichiers statiques en cache."
    ],
    "answer": 1,
    "explanation": "Apigee joue le rôle de façade moderne et protectrice (pattern Strangler / API facade) devant les systèmes historiques tout en gérant sécurité, quotas et mise en cache."
  },
  {
    "id": 415,
    "domain": "D4",
    "notion": "Stratégies de migration & Modernisation",
    "q": "Quel outil Google Cloud analyse gratuitement l'inventaire sur site (CPU, RAM, dépendances réseau, licences) pour recommander les bonnes tailles de VM et estimer le coût sur Google Cloud avant migration ?",
    "options": [
      "Cloud Profiler pour analyse de code",
      "Cloud Monitoring pour alertes d'état",
      "Cloud Asset Inventory pour droits IAM",
      "Migration Center pour évaluation TCO"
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
      "En arrêtant l'ancienne version pendant quatre heures avant chaque bascule.",
      "En basculant immédiatement 100 % du trafic sans aucune phase d'observation.",
      "En routant d'abord une faible part du trafic vers la nouvelle version testée.",
      "En supprimant les journaux de logs pour accélérer la mise en production."
    ],
    "answer": 2,
    "explanation": "Le déploiement Canary (supporté nativement par Cloud Deploy / Cloud Run) limite l'impact d'un éventuel bug à une infime fraction du trafic et facilite le rollback immédiat."
  },
  {
    "id": 417,
    "domain": "D4",
    "notion": "DevOps, CI/CD & IaC (Cloud Build, Terraform)",
    "q": "Quelle est la caractéristique d'un déploiement « Blue/Green » ?",
    "options": [
      "Mettre à jour les instances de production en place sans environnement parallèle.",
      "Désactiver les règles de pare-feu VPC durant la fenêtre de livraison applicative.",
      "Migrer les données sans sauvegarde préalable afin de raccourcir la maintenance.",
      "Tester un environnement parallèle puis basculer le trafic instantanément."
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
      "Un sous-réseau public par équipe sur Internet",
      "Des tunnels Cloud VPN entre chaque ressource",
      "Shared VPC centralisé depuis un projet hôte",
      "Des adresses IP externes attribuées à chaque VM"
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
      "Pour ajuster vCPU et RAM aux besoins réels sans payer de gabarit surdimensionné.",
      "Pour contourner la limite de quotas GPU imposée sur les projets standards.",
      "Pour supprimer l'usage d'un système d'exploitation sur la machine virtuelle.",
      "Pour obtenir automatiquement une redondance multi-régionale sans Load Balancer."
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
      "Cloud Run functions événementielles",
      "Google Cloud VMware Engine managé",
      "App Engine Flexible avec conteneurs",
      "GKE Autopilot pour clusters managés"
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
      "Remplacer les bases de données analytiques BigQuery par du stockage local sur nœuds.",
      "Éliminer le réseau privé VPC en connectant les conteneurs directement sur Internet.",
      "Compiler manuellement chaque image Docker sur le poste développeur avant livraison.",
      "Planifier les conteneurs, redémarrer ceux en panne et ajuster les réplicas à la charge."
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
      "Compute Engine donne accès à l'OS, alors que Cloud Run et App Engine gèrent les serveurs.",
      "Compute Engine exclut Linux, alors que Cloud Run et App Engine exigent des hôtes dédiés.",
      "Cloud Run et App Engine exigent de patcher l'OS, alors que Compute Engine est sans serveur.",
      "App Engine et Cloud Run servent uniquement au stockage objet froid sans calcul dynamique."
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
      "L'ouverture directe des ports SQL sur Internet public",
      "Des API standardisées publiées et gouvernées par Apigee",
      "Le partage d'accès SSH administrateur aux serveurs web",
      "La réplication manuelle quotidienne de fichiers CSV bruts"
    ],
    "answer": 1,
    "explanation": "Les API fournissent un contrat standardisé, contrôlé et sécurisé permettant à des applications partenaires d'échanger données et services sans exposer les systèmes internes."
  },
  {
    "id": 424,
    "domain": "D4",
    "notion": "DevOps, CI/CD & IaC (Cloud Build, Terraform)",
    "q": "Quelle différence existe-t-il entre « Intégration Continue (CI) » et « Déploiement Continu (CD) » ?",
    "options": [
      "CI provisionne le matériel réseau physique ; CD gère uniquement la facturation Cloud.",
      "CD interdit les tests unitaires ; CI bloque la mise en production automatisée des apps.",
      "CI sauvegarde les disques persistants ; CD restaure les bases relationnelles en panne.",
      "CI compile et teste chaque commit ; CD automatise la livraison des artefacts validés."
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
      "Parce que Google Cloud interdit aux VM privées d'utiliser un disque persistant.",
      "Pour réduire l'exposition sur Internet tout en sortant via Cloud NAT.",
      "Pour augmenter volontairement la latence réseau entre les services applicatifs.",
      "Parce que les adresses privées suppriment le besoin de règles de pare-feu VPC."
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
      "Le client doit arrêter manuellement la VM et la recréer dans une autre région.",
      "La VM est supprimée temporairement et ses disques locaux sont réinitialisés.",
      "Google déplace à chaud la VM active vers un autre hôte sain sans redémarrage.",
      "Les requêtes réseau basculent vers une file d'attente Cloud Storage Archive."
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
      "Parce que Google Cloud ne permet pas d'exécuter de machines virtuelles migrées.",
      "Pour sortir vite du datacenter, limiter les risques et prioriser les gains.",
      "Pour conserver indéfiniment l'ensemble des investissements matériels CAPEX locaux.",
      "Parce que réécrire toutes les applications en un week-end garantit zéro régression."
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
      "GKE Enterprise en mode hybride et Edge",
      "Cloud DNS avec routage public uniquement",
      "Cloud Run functions déclenchées en ligne",
      "BigQuery Omni pour requêtes analytiques"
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
      "Exécution directe de requêtes analytiques SQL sur les images stockées.",
      "Suppression automatique de toutes les images de conteneurs après chaque semaine.",
      "Stockage centralisé avec droits IAM, chiffrement et scan des vulnérabilités.",
      "Déploiement automatique sans pipeline vers des serveurs physiques non chiffrés."
    ],
    "answer": 2,
    "explanation": "Artifact Registry sécurise la chaîne d'approvisionnement logicielle (supply chain) en centralisant artefacts, permissions IAM et scan de vulnérabilités."
  },
  {
    "id": 430,
    "domain": "D4",
    "notion": "Réseau & Connectivité (VPC, Interconnect, VPN)",
    "q": "Une entreprise utilise des instances Compute Engine uniquement accessibles depuis un réseau privé mais devant télécharger occasionnellement des correctifs logiciels sécurisés sur Internet. Quel service managé permet cette sortie sans IP publique sur les VM ?",
    "options": [
      "Cloud NAT pour trafic sortant privé",
      "Cloud Armor pour filtrage applicatif",
      "Cloud CDN pour mise en cache globale",
      "Cloud DNS pour résolution de domaines"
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
      "Cloud Storage Archive pour stockage froid",
      "Disque local éphémère non persistant",
      "Filestore Standard pour partage NFS",
      "Hyperdisk Extreme ou SSD Persistent Disk"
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
      "La réplication synchrone manuelle des bases clients",
      "Les règles Spike Arrest et quotas de débit Apigee",
      "La suppression des certificats TLS sur la passerelle",
      "Le basculement des appels vers Cloud Storage Coldline"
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
      "Uniquement le poids matériel et la consommation électrique d'un serveur.",
      "La liste des contrats de licences logiciels souscrits hors Cloud public.",
      "Le débit maximal mesuré sur une liaison physique Dedicated Interconnect.",
      "Un ensemble cohérent d'applications, services et données à objectif métier."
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
      "La suppression manuelle du cluster chaque soir ouvré",
      "L'autoscaling combiné des pods et des nœuds GKE",
      "L'archivage nocturne des images vers Cloud Nearline",
      "Le basculement manuel des données sur Transfer Appliance"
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
      "Parce que Cloud Shell interdit l'exécution de commandes gcloud en ligne.",
      "Pour supprimer l'authentification IAM lors de l'accès aux dépôts sources.",
      "Pour exécuter le code applicatif en production sur le navigateur client.",
      "Pour fournir des environnements Cloud managés, sécurisés et conformes."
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
      "Elle dirige chaque utilisateur vers la région saine la plus proche via Google.",
      "Elle supprime le protocole DNS sur l'ensemble des navigateurs du réseau.",
      "Elle limite le trafic entrant aux seuls utilisateurs d'un sous-réseau local.",
      "Elle force tous les appels européens à transiter par une région américaine."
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
      "Le conteneur double automatiquement son coût horaire à chaque fichier écrit.",
      "Cloud Run bloque par défaut toutes les requêtes HTTP POST contenant des médias.",
      "Les instances étant éphémères, ces fichiers disparaissent ; il faut externaliser.",
      "Les fichiers locaux sont indexés publiquement dans le moteur Google Search."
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
      "Migrate to Containers pour clusters",
      "Migrate to Virtual Machines pour VM",
      "Cloud VPN pour réplication manuelle",
      "Storage Transfer Service pour objets"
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
      "Les produits API, plans tarifaires et portail Apigee",
      "Les règles de pare-feu VPC sur sous-réseau privé",
      "Les groupes d'instances gérés avec autoscaling",
      "Les journaux Cloud Logging exportés vers BigQuery"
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
      "Maintenir dix nœuds GPU allumés en continu pour éviter tout démarrage.",
      "Remplacer GKE par Cloud DNS pour répartir l'inférence sans GPU.",
      "Activer l'autoscaling vers zéro nœud GPU durant les heures creuses.",
      "Déplacer les GPU sur site sans redondance ni alimentation secours."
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
      "Cloud Deploy désactive les contrôles IAM afin d'accélérer la mise en prod.",
      "Cloud Deploy remplace BigQuery pour exécuter des requêtes SQL analytiques.",
      "Les deux outils servent uniquement au stockage froid d'images conteneurs.",
      "Cloud Deploy gère les livraisons progressives avec approbations et rollbacks."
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
      "Le VPC est une ressource mondiale, alors que chaque sous-réseau est régional.",
      "Le VPC est limité à une zone unique, alors que les sous-réseaux sont mondiaux.",
      "Le VPC ne peut contenir qu'un seul sous-réseau isolé par projet Google Cloud.",
      "Chaque sous-réseau couvre tous les continents sans configuration de routage."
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
      "Modèle serverless Cloud Run ou functions",
      "Bare Metal Solution sur serveur physique",
      "Cluster Compute Engine actif en continu",
      "Google Cloud VMware Engine dédié sur site"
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
      "Couper l'accès réseau externe d'un progiciel obsolète maintenu sur site.",
      "Remplacer un outil maison lourd par un SaaS moderne ou un service natif.",
      "Conserver le logiciel à l'identique sur site sans changement d'architecture.",
      "Copier les disques virtuels à l'identique vers Compute Engine sans refonte."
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
      "Remplacer le protocole DNS interne par des adresses IP publiques statiques.",
      "Supprimer toute supervision de latence entre les conteneurs de production.",
      "Centraliser mTLS, métriques et routage sans dupliquer ce code métier.",
      "Convertir automatiquement chaque microservice sans état en VM Windows dédiée."
    ],
    "answer": 2,
    "explanation": "Un Service Mesh décharge le code applicatif des préoccupations réseau transverses (mTLS, retries, télémétrie, canary routing)."
  },
  {
    "id": 446,
    "domain": "D4",
    "notion": "DevOps, CI/CD & IaC (Cloud Build, Terraform)",
    "q": "Un nouveau développeur rejoint l'équipe et doit mettre 3 jours à configurer son poste localement pour reproduire la production. Comment l'Infrastructure as Code et les conteneurs améliorent-ils cette situation ?",
    "options": [
      "En supprimant les environnements de test pour livrer directement en prod.",
      "En distribuant des clones physiques de serveurs par support amovible.",
      "En désactivant le contrôle de version Git sur les fichiers d'architecture.",
      "L'environnement est décrit par code et conteneurs, prêt en quelques minutes."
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
      "Quand les données doivent survivre à l'arrêt de la VM et être sauvegardées.",
      "Quand les données peuvent être effacées sans risque à chaque redémarrage.",
      "Pour servir uniquement de cache temporaire à très faible durée de vie.",
      "Pour remplacer le répartiteur de charge HTTP devant les serveurs web."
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
      "Réécrire d'emblée chaque application en microservices sans formation.",
      "Maintenir tout le système sur site sans tester de projets pilotes.",
      "Lancer des pilotes simples, former l'équipe puis moderniser.",
      "Supprimer la base de production locale avant la phase d'évaluation."
    ],
    "answer": 2,
    "explanation": "Démarrer par des cas ciblés avec accompagnement et montée en compétence limite les risques opérationnels tout en prouvant rapidement la valeur du Cloud."
  },
  {
    "id": 449,
    "domain": "D4",
    "notion": "Réseau & Connectivité (VPC, Interconnect, VPN)",
    "q": "Pourquoi une grande entreprise associe-t-elle souvent deux liaisons « Cloud Interconnect » redondantes dans deux zones métropolitaines différentes ?",
    "options": [
      "Pour convertir automatiquement son réseau privé VPC en accès Wi-Fi public.",
      "Pour doubler le coût mensuel sans améliorer la tolérance aux pannes réseau.",
      "Pour atteindre un SLA jusqu'à 99,99 % et éviter toute coupure sur panne fibre.",
      "Pour bloquer la réplication des données entre les buckets Cloud Storage."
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
      "Cloud DNS pour routage interne",
      "Google Kubernetes Engine managé",
      "Storage Transfer Service managé",
      "Cloud Storage Archive multi-zone"
    ],
    "answer": 1,
    "explanation": "GKE donne accès à toute la richesse de l'écosystème Kubernetes (pools spécialisés, politiques réseau fines, charges complexes avec état ou GPU)."
  },
  {
    "id": 451,
    "domain": "D4",
    "notion": "Microservices & Gestion API (Apigee)",
    "q": "Dans une transformation numérique, pourquoi dit-on que les API permettent de « décupler l'innovation sans tout reconstruire » ?",
    "options": [
      "Parce qu'elles remplacent l'infrastructure réseau VPC et les bases Cloud.",
      "Parce qu'elles empêchent les partenaires tiers d'accéder aux données.",
      "Parce qu'elles suppriment automatiquement tout le code source historique existant.",
      "Parce qu'elles réutilisent des capacités métier dans de nouvelles applications."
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
      "Lead Time for Changes ou délai de mise en prod",
      "Deployment Frequency ou fréquence de livraison",
      "Change Failure Rate ou taux d'échec des changements",
      "Time to Restore Service ou délai de rétablissement"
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
      "Pour remplacer les certificats TLS et règles de routage du Load Balancer.",
      "Pour désactiver les sauvegardes incrémentielles sur l'ensemble des régions.",
      "Pour augmenter la bande passante HTTP entre les navigateurs et Compute Engine.",
      "Pour sauvegarder l'état des disques de manière incrémentielle et restaurable."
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
      "Reconduire toutes les licences propriétaires sur des nœuds physiques isolés.",
      "Déplacer les serveurs Windows vers des disques amovibles sans virtualisation.",
      "Migrer vers des bases open source managées et des conteneurs Linux.",
      "Acquérir de nouveaux mainframes matériels pour centraliser les charges."
    ],
    "answer": 2,
    "explanation": "La modernisation permet de réduire la dépendance aux licences propriétaires lourdes grâce à Linux, aux conteneurs et aux bases open source managées."
  },
  {
    "id": 455,
    "domain": "D4",
    "notion": "Réseau & Connectivité (VPC, Interconnect, VPN)",
    "q": "Une entreprise veut permettre à des services Google Cloud (BigQuery, Cloud Storage) de communiquer avec des VM privées sans jamais sortir sur l'Internet public. Quelle option réseau VPC répond à ce besoin ?",
    "options": [
      "Cloud CDN avec cache périphérique",
      "Attribution d'IP publiques aux VM",
      "Private Google Access interne au VPC",
      "Ouverture pare-feu sur Internet public"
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
      "Elle génère un visuel d'entreprise stocké dans Cloud Storage Standard.",
      "Elle fournit un modèle de disque configuré pour lancer vite des VM conformes.",
      "Elle compresse les flux vidéo archivés avant transfert sur Cloud Storage.",
      "Elle remplace automatiquement les règles Cloud DNS par des adresses IP publiques."
    ],
    "answer": 1,
    "explanation": "Les images personnalisées (« Golden Images ») accélèrent les déploiements, l'autoscaling et la conformité sécurité des VM."
  },
  {
    "id": 457,
    "domain": "D4",
    "notion": "Conteneurs & Kubernetes (GKE, Anthos)",
    "q": "Quel avantage concret offre l'utilisation de « Config Sync » dans GKE Enterprise lorsque l'on gère 30 clusters Kubernetes ?",
    "options": [
      "Éteindre automatiquement l'ensemble des clusters Kubernetes chaque soir.",
      "Purger automatiquement l'historique des commits Git après chaque livraison.",
      "Convertir les conteneurs applicatifs en stockage objet sur Cloud Archive.",
      "Appliquer par GitOps une configuration identique à tous les clusters depuis Git."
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
      "Cloud Storage Coldline pour archives",
      "Cloud Profiler pour suivi latence",
      "Une passerelle API Gateway ou Apigee",
      "Cloud Scheduler pour tâches planifiées"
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
      "Cela crée une dérive entre l'état réel et Git, risquant d'être écrasée.",
      "Terraform verrouille définitivement le projet Google Cloud au premier clic.",
      "Les règles modifiées en console deviennent publiques sur l'Internet entier.",
      "Chaque action dans la console Web déclenche une facturation à la seconde."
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
      "Uniquement l'ancienneté du projet et le langage de programmation utilisé.",
      "L'équilibre entre contrôle système OS et niveau d'automatisation souhaité.",
      "Exclusivement la localisation géographique du poste de travail développeur.",
      "L'exigence pour Cloud Run d'administrer manuellement les serveurs hôtes."
    ],
    "answer": 1,
    "explanation": "Google Cloud offre un continuum de calcul permettant d'équilibrer contrôle fin de l'infrastructure et vélocité serverless selon les besoins de chaque charge."
  }
];
