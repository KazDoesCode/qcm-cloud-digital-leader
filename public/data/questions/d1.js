/**
 * Domaine 1 — La transformation numérique avec Google Cloud
 *
 * Pour ajouter ou modifier une question, éditez simplement un objet ci-dessous :
 * - id          : identifiant numérique unique
 * - domain      : "D1"
 * - notion      : thème pédagogique (utilisé dans le suivi prof)
 * - q           : énoncé de la question
 * - options     : tableau de 4 propositions [A, B, C, D]
 * - answer      : index de la bonne réponse (0 = A, 1 = B, 2 = C, 3 = D)
 * - explanation : explication affichée lors de la correction
 */
window.QUESTION_BANK_FILES.D1 = [
  {
    "id": 1,
    "domain": "D1",
    "notion": "Modèle économique (CAPEX/OPEX, TCO, ROI)",
    "q": "Une chaîne de magasins subit des pics de fréquentation quatre fois par an lors des soldes. Elle souhaite éviter d'acheter des serveurs surdimensionnés qui restent sous-utilisés le reste de l'année. Quel avantage financier du Cloud répond directement à ce besoin ?",
    "options": [
      "L'amortissement comptable sur 10 ans du matériel physique.",
      "Le passage des dépenses d'investissement (CAPEX) aux dépenses d'exploitation facturées à l'usage (OPEX).",
      "La suppression de toute facturation lors des périodes de forte charge.",
      "Le passage d'un modèle OPEX à un modèle CAPEX fixe."
    ],
    "answer": 1,
    "explanation": "Le Cloud permet de remplacer des achats matériels lourds (CAPEX) par des dépenses opérationnelles variables adaptées à la consommation réelle (OPEX / Pay-as-you-go)."
  },
  {
    "id": 2,
    "domain": "D1",
    "notion": "Modèle économique (CAPEX/OPEX, TCO, ROI)",
    "q": "Un directeur financier évalue le coût réel de maintien d'un datacenter interne par rapport à une migration vers Google Cloud. Outre le prix d'achat des serveurs, quels éléments doit-il inclure dans le calcul du TCO (Total Cost of Ownership) ?",
    "options": [
      "Le coût des postes de travail individuels des commerciaux.",
      "Les remises sur engagement d'utilisation de Google Cloud.",
      "Uniquement les frais de bande passante Internet.",
      "L'électricité, la climatisation, le foncier, les licences logicielles et la maintenance opérationnelle."
    ],
    "answer": 3,
    "explanation": "Le TCO (Coût Total de Possession) englobe l'acquisition initiale ainsi que tous les coûts cachés d'exploitation sur site : énergie, refroidissement, immobilier, licences et personnel."
  },
  {
    "id": 3,
    "domain": "D1",
    "notion": "Modèles de déploiement (Hybride, Multicloud)",
    "q": "Une banque conserve ses systèmes centraux de gestion de comptes sur ses propres serveurs internes tout en déployant son portail d'analyse marketing sur Google Cloud, relié à son datacenter. Quel modèle de déploiement utilise-t-elle ?",
    "options": [
      "Cloud privé hébergé",
      "Software as a Service (SaaS)",
      "Cloud hybride",
      "Cloud public exclusif"
    ],
    "answer": 2,
    "explanation": "Le Cloud hybride combine une infrastructure sur site (on-premises / Cloud privé) et un Cloud public (Google Cloud) interconnectés."
  },
  {
    "id": 4,
    "domain": "D1",
    "notion": "Modèles de déploiement (Hybride, Multicloud)",
    "q": "Une entreprise internationale déploie ses charges de travail analytiques sur Google Cloud et ses applications ERP sur AWS afin de ne pas dépendre d'un fournisseur unique. Quel est le nom de cette approche ?",
    "options": [
      "Multicloud",
      "Cloud communautaire",
      "Cloud hybride",
      "Virtualisation locale"
    ],
    "answer": 0,
    "explanation": "Le Multicloud consiste à utiliser plusieurs fournisseurs de Cloud public simultanément pour éviter l'enfermement propriétaire (vendor lock-in) et tirer parti des forces de chaque plateforme."
  },
  {
    "id": 5,
    "domain": "D1",
    "notion": "Responsabilité partagée",
    "q": "Dans le modèle de responsabilité partagée de Google Cloud, quel élément reste toujours sous la responsabilité du client, qu'il utilise un service IaaS, PaaS ou SaaS ?",
    "options": [
      "Le remplacement des disques durs défectueux dans les baies serveurs.",
      "La gestion des identités et des accès (IAM) ainsi que la protection de ses propres données.",
      "La mise à jour matérielle du réseau de fibre optique.",
      "La sécurité physique et le contrôle d'accès aux datacenters."
    ],
    "answer": 1,
    "explanation": "Google gère toujours la sécurité DU Cloud (physique, matériel, réseau). Le client reste toujours responsable de la sécurité DANS le Cloud : ses données et les droits d'accès IAM."
  },
  {
    "id": 6,
    "domain": "D1",
    "notion": "Modèles de services (IaaS, PaaS, SaaS)",
    "q": "Une société souhaite migrer une application métier ancienne nécessitant des modifications spécifiques au niveau du noyau Linux. Quel modèle de service et quel produit Google Cloud doit-elle privilégier ?",
    "options": [
      "PaaS avec App Engine",
      "Analytique avec BigQuery",
      "IaaS avec Compute Engine",
      "SaaS avec Google Workspace"
    ],
    "answer": 2,
    "explanation": "Le modèle IaaS (Compute Engine) fournit des machines virtuelles offrant un contrôle complet sur le système d'exploitation (OS)."
  },
  {
    "id": 7,
    "domain": "D1",
    "notion": "Modèles de services (IaaS, PaaS, SaaS)",
    "q": "Une équipe de développeurs veut déployer une API web conteneurisée sans gérer ni serveurs virtuels, ni système d'exploitation, ni mise à l'échelle manuelle. Quel modèle et quel service conviennent le mieux ?",
    "options": [
      "SaaS avec Google Drive",
      "PaaS / Serverless avec Cloud Run",
      "IaaS avec Compute Engine",
      "On-premises sur serveur dédié"
    ],
    "answer": 1,
    "explanation": "Cloud Run est une plateforme sans serveur (PaaS / Serverless) qui exécute des conteneurs directement à partir du code sans administration d'infrastructure."
  },
  {
    "id": 8,
    "domain": "D1",
    "notion": "Modèles de services (IaaS, PaaS, SaaS)",
    "q": "Une entreprise de 800 collaborateurs souhaite remplacer sa messagerie interne et ses outils bureautiques par une suite collaborative accessible depuis un simple navigateur, sans maintenance technique. Que doit-elle choisir ?",
    "options": [
      "Compute Engine (IaaS)",
      "Cloud SQL (DBaaS)",
      "Google Workspace (SaaS)",
      "Google Kubernetes Engine (CaaS)"
    ],
    "answer": 2,
    "explanation": "Google Workspace (Gmail, Docs, Sheets, Drive, Meet) est une solution SaaS prête à l'emploi entièrement gérée par Google."
  },
  {
    "id": 9,
    "domain": "D1",
    "notion": "Infrastructure mondiale (Régions, Zones, CDN)",
    "q": "Une assurance française doit héberger les données de ses assurés en France pour respecter le RGPD tout en garantissant la continuité de service si un datacenter subit une coupure électrique. Quelle architecture choisir ?",
    "options": [
      "Déployer sur une seule zone de la région europe-west9 (Paris).",
      "Déployer sur une zone aux États-Unis et une en Asie.",
      "Déployer sur plusieurs zones au sein de la région europe-west9 (Paris).",
      "Héberger l'application sur un serveur unique au siège social."
    ],
    "answer": 2,
    "explanation": "Une région Google Cloud (comme europe-west9 à Paris) comprend au moins 3 zones isolées. Le déploiement multi-zones assure la haute disponibilité locale tout en respectant la localisation en France."
  },
  {
    "id": 10,
    "domain": "D1",
    "notion": "Infrastructure mondiale (Régions, Zones, CDN)",
    "q": "Une plateforme mondiale de réservation veut s'assurer que ses services restent disponibles même en cas de catastrophe naturelle paralysant l'ensemble d'une région géographique. Quelle stratégie de déploiement est requise ?",
    "options": [
      "Déploiement sur un seul cluster local",
      "Augmentation de la mémoire RAM des serveurs",
      "Déploiement zonal unique",
      "Déploiement multi-régional"
    ],
    "answer": 3,
    "explanation": "Le déploiement multi-régional réplique les services sur plusieurs régions distantes afin de garantir la continuité d'activité en cas de sinistre régional majeur."
  },
  {
    "id": 11,
    "domain": "D1",
    "notion": "Infrastructure mondiale (Régions, Zones, CDN)",
    "q": "Comment l'infrastructure réseau mondiale de Google améliore-t-elle les performances pour des utilisateurs situés sur un autre continent ?",
    "options": [
      "En désactivant le chiffrement des paquets réseau.",
      "En captant le trafic dès le Point de Présence (PoP) le plus proche pour le transporter sur le réseau privé en fibre optique de Google.",
      "En stockant toutes les données sur les appareils des utilisateurs.",
      "En faisant transiter tout le trafic par l'Internet public standard."
    ],
    "answer": 1,
    "explanation": "Les Points de Présence (PoP / Edge) de Google connectent les utilisateurs au plus près au réseau privé mondial de Google, réduisant la latence et la gigue."
  },
  {
    "id": 12,
    "domain": "D1",
    "notion": "Transformation & Adoption Cloud",
    "q": "Une grande entreprise entame sa transformation Cloud et crée une équipe interne réunissant architectes, sécurité, finance et métiers pour définir les standards et accompagner les projets. Comment appelle-t-on cette équipe ?",
    "options": [
      "Un comité d'achat de licences sur site",
      "Un groupe de maintenance matérielle",
      "Un centre d'assistance téléphonique de niveau 1",
      "Un Cloud Center of Excellence (CCoE)"
    ],
    "answer": 3,
    "explanation": "Le Cloud Center of Excellence (CCoE) est la cellule pluridisciplinaire chargée de diffuser les bonnes pratiques, la gouvernance et l'acculturation Cloud dans l'organisation."
  },
  {
    "id": 13,
    "domain": "D1",
    "notion": "Transformation & Adoption Cloud",
    "q": "Pourquoi la transformation numérique encourage-t-elle les organisations à passer d'une gestion en mode « Projet » à une gestion en mode « Produit » ?",
    "options": [
      "Pour augmenter les coûts d'investissement initial.",
      "Pour livrer des évolutions en continu, intégrer rapidement les retours clients et réduire le Time-to-Market.",
      "Pour figer le cahier des charges sur plusieurs années sans changement.",
      "Pour réduire la collaboration entre développeurs et équipes métiers."
    ],
    "answer": 1,
    "explanation": "L'approche produit favorise l'amélioration continue et des cycles de livraison courts, permettant d'innover plus vite et de réduire le délai de mise sur le marché (Time-to-Market)."
  },
  {
    "id": 14,
    "domain": "D1",
    "notion": "Responsabilité partagée",
    "q": "Dans un service PaaS comme App Engine, qui est responsable de l'application des correctifs de sécurité du système d'exploitation sous-jacent ?",
    "options": [
      "Le fournisseur d'accès Internet local.",
      "L'utilisateur final via son navigateur.",
      "Google Cloud, automatiquement dans le cadre du service managé.",
      "L'administrateur système du client chaque mois."
    ],
    "answer": 2,
    "explanation": "En PaaS, Google gère l'infrastructure physique, la virtualisation et le système d'exploitation (y compris les correctifs de sécurité), permettant au client de se concentrer sur son code."
  },
  {
    "id": 15,
    "domain": "D1",
    "notion": "Développement durable & Sobriété",
    "q": "Une entreprise souhaite réduire son empreinte carbone numérique en hébergeant ses traitements informatiques sur une infrastructure alimentée par des énergies décarbonées. Quel avantage de Google Cloud répond à cet enjeu ?",
    "options": [
      "Google Cloud associe 100 % de sa consommation électrique annuelle à des achats d'énergie renouvelable et permet de choisir des régions à faible intensité carbone.",
      "Google Cloud éteint automatiquement tous ses serveurs chaque nuit.",
      "Google Cloud limite l'accès aux services aux heures creuses.",
      "Google Cloud impose l'utilisation de serveurs sur site non climatisés."
    ],
    "answer": 0,
    "explanation": "Google Cloud exploite des datacenters parmi les plus efficaces énergétiquement au monde, compense sa consommation électrique en énergie renouvelable et indique les régions bas carbone (Low CO2)."
  },
  {
    "id": 16,
    "domain": "D1",
    "notion": "Transformation & Adoption Cloud",
    "q": "Quel est le principal risque d'une approche « Lift and Shift » (migration à l'identique vers des VM) sans optimisation ultérieure dans le Cloud ?",
    "options": [
      "L'obligation de réécrire tout le code applicatif avant la migration.",
      "L'impossibilité totale de démarrer les machines virtuelles.",
      "La perte immédiate de toutes les données existantes.",
      "Ne pas tirer pleinement parti de l'élasticité et des services managés pour réduire les coûts et la charge opérationnelle."
    ],
    "answer": 3,
    "explanation": "Le Lift and Shift permet de migrer vite, mais sans modernisation progressive vers des services managés ou l'autoscaling, les coûts et l'administration OS restent proches d'un datacenter classique."
  },
  {
    "id": 17,
    "domain": "D1",
    "notion": "Transformation & Adoption Cloud",
    "q": "Une startup lance une application mobile grand public dont le nombre d'utilisateurs peut passer de 1 000 à 500 000 en quelques heures après une campagne médiatique. Quelle propriété fondamentale du Cloud est indispensable ?",
    "options": [
      "L'amortissement comptable linéaire.",
      "Le stockage sur bande magnétique locale.",
      "La réservation manuelle de serveurs physiques avec délai de 6 semaines.",
      "L'élasticité (mise à l'échelle automatique à la hausse et à la baisse)."
    ],
    "answer": 3,
    "explanation": "L'élasticité permet d'ajuster dynamiquement la capacité de calcul en fonction de la demande réelle, puis de réduire les ressources lorsque le pic retombe."
  },
  {
    "id": 18,
    "domain": "D1",
    "notion": "Modèles de déploiement (Hybride, Multicloud)",
    "q": "Une entreprise utilise Google Cloud pour héberger son site e-commerce et conserve son système de gestion de production industriel dans son usine pour des raisons de latence machine locale. Quel modèle illustre cette organisation ?",
    "options": [
      "SaaS pur",
      "Externalisation complète",
      "Cloud hybride",
      "Multicloud public"
    ],
    "answer": 2,
    "explanation": "La coexistence d'équipements locaux sur site (dans l'usine) et de services Cloud publics constitue un environnement Cloud hybride."
  },
  {
    "id": 19,
    "domain": "D1",
    "notion": "Infrastructure mondiale (Régions, Zones, CDN)",
    "q": "Dans une architecture Google Cloud, quelle est la relation hiérarchique exacte entre une Région et une Zone ?",
    "options": [
      "Une Zone contient plusieurs Points de Présence mais aucun serveur.",
      "Une Région et une Zone désignent exactement le même bâtiment.",
      "Une Région est une zone géographique précise composée de plusieurs Zones (généralement 3 ou plus) physiquement isolées.",
      "Une Zone regroupe plusieurs Régions réparties sur plusieurs continents."
    ],
    "answer": 2,
    "explanation": "Chaque Région Google Cloud est divisée en plusieurs Zones (centres de données indépendants en alimentation et réseau) pour garantir la tolérance aux pannes locales."
  },
  {
    "id": 20,
    "domain": "D1",
    "notion": "Modèle économique (CAPEX/OPEX, TCO, ROI)",
    "q": "Une société souhaite éviter de signer des contrats pluriannuels rigides pour tester un nouveau service numérique pendant trois mois. Quel principe économique de Google Cloud facilite cette expérimentation ?",
    "options": [
      "La facturation à l'usage (Pay-as-you-go) sans engagement initial.",
      "L'achat obligatoire de matériel dédié.",
      "Le paiement d'une licence perpétuelle par processeur.",
      "L'immobilisation d'un budget CAPEX sur 5 ans."
    ],
    "answer": 0,
    "explanation": "Le modèle Pay-as-you-go permet de lancer un projet pilote à moindre coût et de l'arrêter à tout moment sans coût irrécupérable."
  },
  {
    "id": 21,
    "domain": "D1",
    "notion": "Responsabilité partagée",
    "q": "Lorsqu'une entreprise passe du modèle sur site (On-premises) au modèle IaaS (Compute Engine), quelles responsabilités sont transférées à Google ?",
    "options": [
      "Le développement du code métier et la gestion des utilisateurs.",
      "La configuration du pare-feu applicatif et le chiffrement des fichiers clients.",
      "La gestion des mots de passe administrateurs de l'OS invité.",
      "La sécurité physique du datacenter, le matériel serveur, le stockage physique et le réseau sous-jacent."
    ],
    "answer": 3,
    "explanation": "En IaaS, Google prend en charge toute la couche physique et la virtualisation, tandis que le client conserve la gestion de l'OS, des applications et des données."
  },
  {
    "id": 22,
    "domain": "D1",
    "notion": "Transformation & Adoption Cloud",
    "q": "Quelle affirmation décrit le mieux le passage d'une informatique « orientée infrastructure » à une informatique « orientée innovation » grâce au Cloud ?",
    "options": [
      "Les équipes IT consacrent moins de temps à la maintenance matérielle (MCO) et davantage à la création de valeur métier.",
      "Les développeurs n'ont plus accès aux outils d'automatisation.",
      "Les entreprises suppriment tous leurs environnements de test.",
      "Les équipes IT doivent assembler elles-mêmes leurs serveurs avant chaque déploiement."
    ],
    "answer": 0,
    "explanation": "En déléguant la gestion des infrastructures à Google Cloud, les équipes internes libèrent du temps et du budget pour innover sur les produits et services clients."
  },
  {
    "id": 23,
    "domain": "D1",
    "notion": "Infrastructure mondiale (Régions, Zones, CDN)",
    "q": "Une entreprise veut déployer un site vitrine statique à l'échelle mondiale avec un temps de chargement minimal pour les visiteurs en Europe, en Amérique et en Asie. Quel service compléterait idéalement son hébergement ?",
    "options": [
      "Cloud VPN",
      "Cloud HSM",
      "Transfer Appliance",
      "Cloud CDN (Content Delivery Network)"
    ],
    "answer": 3,
    "explanation": "Cloud CDN met en cache les contenus statiques (images, CSS, vidéos) dans les Points de Présence (PoP) au plus près des utilisateurs finaux."
  },
  {
    "id": 24,
    "domain": "D1",
    "notion": "Modèles de déploiement (Hybride, Multicloud)",
    "q": "Une organisation publique souhaite conserver le contrôle total de son infrastructure interne tout en adoptant les technologies de conteneurs et la gestion unifiée de Google Cloud dans son propre datacenter. Quelle solution répond à ce cas ?",
    "options": [
      "Cloud Storage Archive",
      "Looker Studio",
      "Google Distributed Cloud",
      "Google Workspace"
    ],
    "answer": 2,
    "explanation": "Google Distributed Cloud étend l'infrastructure et les services managés de Google Cloud directement dans les datacenters du client ou en périphérie (Edge)."
  },
  {
    "id": 25,
    "domain": "D1",
    "notion": "Modèles de déploiement (Hybride, Multicloud)",
    "q": "Quel terme désigne le risque de dépendance technique et commerciale d'une entreprise envers un seul fournisseur de Cloud public ?",
    "options": [
      "Time-to-Market",
      "Vendor lock-in (enfermement propriétaire)",
      "Zero Trust",
      "Disaster Recovery"
    ],
    "answer": 1,
    "explanation": "Le vendor lock-in désigne la difficulté à migrer d'un fournisseur Cloud à un autre. L'utilisation de standards ouverts (Kubernetes, conteneurs) et du Multicloud permet de le limiter."
  },
  {
    "id": 26,
    "domain": "D1",
    "notion": "Transformation & Adoption Cloud",
    "q": "Une entreprise souhaite que ses développeurs puissent créer et supprimer des environnements de test en quelques minutes sans attendre la validation d'une commande de matériel. Quel bénéfice du Cloud est mis en avant ?",
    "options": [
      "La conservation légale WORM.",
      "La réduction de la bande passante réseau.",
      "L'agilité et le provisionnement en libre-service à la demande.",
      "L'isolation physique sur site."
    ],
    "answer": 2,
    "explanation": "Le libre-service à la demande permet d'allouer des ressources en quelques secondes via console, CLI ou API, accélérant fortement les cycles de développement."
  },
  {
    "id": 27,
    "domain": "D1",
    "notion": "Modèles de services (IaaS, PaaS, SaaS)",
    "q": "Parmi ces trois services Google Cloud, lequel correspond au modèle PaaS (Platform as a Service) ?",
    "options": [
      "Persistent Disk",
      "Google Meet",
      "App Engine",
      "Compute Engine"
    ],
    "answer": 2,
    "explanation": "App Engine (tout comme Cloud Run) est une plateforme PaaS permettant de déployer du code applicatif sans gérer l'infrastructure sous-jacente."
  },
  {
    "id": 28,
    "domain": "D1",
    "notion": "Transformation & Adoption Cloud",
    "q": "Pourquoi une entreprise choisit-elle souvent d'abord de migrer ses environnements de développement et de test vers le Cloud avant ses systèmes de production critiques ?",
    "options": [
      "Parce que Google Cloud interdit l'hébergement d'applications de production.",
      "Parce que le chiffrement n'est disponible qu'en environnement de test.",
      "Parce que ces environnements ont des besoins intermittents faciles à arrêter la nuit et présentent un faible risque opérationnel.",
      "Parce que les environnements de test n'utilisent pas de réseau."
    ],
    "answer": 2,
    "explanation": "Migrer d'abord les environnements de dev/test permet de réaliser des économies rapides (arrêt hors heures ouvrées) tout en formant les équipes aux pratiques Cloud."
  },
  {
    "id": 29,
    "domain": "D1",
    "notion": "Modèle économique (CAPEX/OPEX, TCO, ROI)",
    "q": "Un directeur informatique souhaite mesurer la rentabilité financière d'un projet de migration vers Google Cloud par rapport aux bénéfices générés. Quel indicateur utilise-t-il ?",
    "options": [
      "Le DNS (Domain Name System)",
      "Le RPO (Recovery Point Objective)",
      "Le ROI (Return on Investment)",
      "Le SLA (Service Level Agreement)"
    ],
    "answer": 2,
    "explanation": "Le ROI (Retour sur Investissement) évalue le gain financier net obtenu par rapport au coût investi dans le projet."
  },
  {
    "id": 30,
    "domain": "D1",
    "notion": "Modèles de déploiement (Hybride, Multicloud)",
    "q": "Quelle est la principale différence entre un Cloud privé et un Cloud public comme Google Cloud ?",
    "options": [
      "Le Cloud privé est dédié exclusivement à une seule organisation, tandis que le Cloud public mutualise une infrastructure à très grande échelle entre plusieurs clients avec isolation logique stricte.",
      "Le Cloud privé est toujours gratuit, contrairement au Cloud public.",
      "Le Cloud public ne permet pas de chiffrer les données.",
      "Le Cloud privé fonctionne sans aucun serveur physique."
    ],
    "answer": 0,
    "explanation": "Dans le Cloud public, Google exploite des datacenters mutualisés à grande échelle offrant élasticité et économies d'échelle, tout en garantissant une isolation stricte entre clients."
  }
];
