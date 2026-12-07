/**
 * Domaine 1 - La transformation numérique avec Google Cloud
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
  },
  {
    "id": 181,
    "domain": "D1",
    "notion": "IA agentique & Transformation numérique",
    "q": "Une entreprise de logistique souhaite aller au-delà d'un simple chatbot qui répond à des questions et veut déployer un système capable de planifier plusieurs étapes, consulter son ERP et déclencher automatiquement une réexpédition. Quel concept décrit cette capacité ?",
    "options": [
      "L'IA agentique (Agentic AI)",
      "Le stockage froid (Cold Storage)",
      "La migration Lift and Shift",
      "La virtualisation matérielle sur site"
    ],
    "answer": 0,
    "explanation": "L'IA agentique désigne des systèmes capables de raisonner, planifier et exécuter de façon autonome des workflows multi-étapes en interagissant avec des outils et API d'entreprise."
  },
  {
    "id": 182,
    "domain": "D1",
    "notion": "Différenciateurs Google Cloud (AI Hypercomputer)",
    "q": "Pourquoi Google Cloud met-il en avant son architecture « AI Hypercomputer » auprès des entreprises qui développent ou déploient des modèles d'IA à grande échelle ?",
    "options": [
      "Elle combine calcul spécialisé (TPU/GPU), réseau ultra-rapide, logiciels ouverts et facturation flexible.",
      "Elle limite l'exécution des modèles uniquement aux bases relationnelles SQL.",
      "Elle supprime le besoin de sécuriser les données d'entraînement.",
      "Elle impose l'achat physique de serveurs GPU dans les locaux du client."
    ],
    "answer": 0,
    "explanation": "L'AI Hypercomputer de Google Cloud intègre matériel optimisé (TPU et GPU), réseau haute performance, standards logiciels ouverts et modèles de consommation flexibles."
  },
  {
    "id": 183,
    "domain": "D1",
    "notion": "Open source & Standards ouverts",
    "q": "Un DSI craint de rester bloqué chez un unique fournisseur Cloud s'il adopte des technologies propriétaires fermées. Quelle orientation de Google Cloud répond à cette préoccupation ?",
    "options": [
      "La conversion automatique de tout code Java en langage propriétaire.",
      "L'obligation d'utiliser un système d'exploitation propriétaire Google sur chaque serveur.",
      "L'interdiction d'héberger des charges de travail chez un autre fournisseur Cloud.",
      "L'engagement envers l'open source et les standards ouverts comme Kubernetes, TensorFlow ou Ray."
    ],
    "answer": 3,
    "explanation": "Google Cloud s'appuie fortement sur l'open source et les standards ouverts (Kubernetes, TensorFlow, Apache Beam, etc.) pour favoriser la portabilité et réduire le verrouillage fournisseur (vendor lock-in)."
  },
  {
    "id": 184,
    "domain": "D1",
    "notion": "Modèle économique (CAPEX/OPEX, TCO, ROI)",
    "q": "Lors du calcul du coût total de possession (TCO) d'un datacenter interne par rapport au Cloud, quel coût caché sur site est souvent sous-estimé ?",
    "options": [
      "L'électricité, le refroidissement, l'immobilier et le temps passé par les équipes à maintenir le matériel.",
      "Le tarif horaire public des API Cloud gratuites.",
      "La gratuité des licences réseau sur site.",
      "Les remises sur engagement de 3 ans offertes par le Cloud public."
    ],
    "answer": 0,
    "explanation": "Le TCO sur site inclut non seulement le prix d'achat des serveurs, mais aussi l'espace immobilier, l'énergie, la climatisation, le remplacement matériel et la maintenance opérationnelle."
  },
  {
    "id": 185,
    "domain": "D1",
    "notion": "Modèle économique (CAPEX/OPEX, TCO, ROI)",
    "q": "Une entreprise industrielle constate que 65 % de son budget IT est absorbé par l'entretien d'anciens serveurs plutôt que par l'innovation produit. Quel impact financier majeur la migration Cloud vise-t-elle ?",
    "options": [
      "Supprimer totalement la fonction financière de l'entreprise.",
      "Réallouer les ressources humaines et budgétaires de la maintenance matérielle vers des projets créateurs de valeur.",
      "Augmenter les dépenses CAPEX immobilisées sur 5 ans.",
      "Multiplier le nombre de datacenters physiques internes."
    ],
    "answer": 1,
    "explanation": "En confiant l'infrastructure physique au fournisseur Cloud, les équipes consacrent moins de temps à la maintenance et davantage à l'innovation et à la différentiation métier."
  },
  {
    "id": 186,
    "domain": "D1",
    "notion": "Modèles de services (IaaS, PaaS, SaaS)",
    "q": "Une entreprise de 400 employés déploie Google Workspace (Gmail, Docs, Drive, Meet) sans vouloir gérer ni serveurs, ni mises à jour applicatives, ni correctifs système. De quel modèle s'agit-il ?",
    "options": [
      "IaaS (Infrastructure as a Service)",
      "SaaS (Software as a Service)",
      "On-premises (sur site)",
      "PaaS (Platform as a Service)"
    ],
    "answer": 1,
    "explanation": "Le SaaS fournit un logiciel clé en main via Internet, où le fournisseur gère l'infrastructure, le runtime, les données applicatives et les mises à jour."
  },
  {
    "id": 187,
    "domain": "D1",
    "notion": "Modèles de services (IaaS, PaaS, SaaS)",
    "q": "Une équipe veut exécuter un logiciel progiciel ancien qui exige un noyau Linux précis et un contrôle complet du système d'exploitation, tout en évitant d'acheter du matériel physique. Quel modèle Cloud convient le mieux ?",
    "options": [
      "IaaS (Compute Engine)",
      "SaaS",
      "Stockage objet uniquement",
      "PaaS sans état"
    ],
    "answer": 0,
    "explanation": "Le modèle IaaS (Infrastructure as a Service), comme Compute Engine, donne le contrôle total sur le système d'exploitation et les logiciels installés sur des machines virtuelles."
  },
  {
    "id": 188,
    "domain": "D1",
    "notion": "Modèles de services (IaaS, PaaS, SaaS)",
    "q": "Une startup veut lancer son application web rapidement en ne fournissant que son code source, en laissant Google Cloud gérer le dimensionnement des serveurs, le système d'exploitation et les correctifs d'exécution. Quel modèle choisit-elle ?",
    "options": [
      "IaaS brut",
      "Cloud privé hébergé sur site",
      "PaaS (Platform as a Service)",
      "Colocation en datacenter tiers"
    ],
    "answer": 2,
    "explanation": "Le PaaS abstrait l'infrastructure sous-jacente et le système d'exploitation afin que les développeurs se concentrent uniquement sur leur code et leurs données."
  },
  {
    "id": 189,
    "domain": "D1",
    "notion": "Responsabilité partagée",
    "q": "Selon le modèle de responsabilité partagée de Google Cloud, quel élément demeure TOUJOURS sous la responsabilité du client, quel que soit le modèle (IaaS, PaaS ou SaaS) ?",
    "options": [
      "La sécurité physique des badges d'accès aux datacenters Google.",
      "La maintenance des câbles réseau sous-marins entre régions.",
      "La classification des données, la gouvernance des accès utilisateurs et le contenu des données.",
      "Le remplacement des disques durs défectueux dans les baies Google."
    ],
    "answer": 2,
    "explanation": "Dans tous les modèles Cloud, le client reste propriétaire et responsable de ses données, de leur classification et de la gestion des droits d'accès de ses utilisateurs."
  },
  {
    "id": 190,
    "domain": "D1",
    "notion": "Responsabilité partagée",
    "q": "Dans un environnement IaaS (Compute Engine), qui est responsable de l'application des correctifs de sécurité sur le système d'exploitation invité (OS) de la machine virtuelle ?",
    "options": [
      "Exclusivement Google Cloud de façon automatique.",
      "Le fournisseur d'accès Internet du client.",
      "Le client.",
      "Uniquement l'autorité de régulation locale."
    ],
    "answer": 2,
    "explanation": "En IaaS, Google gère la sécurité de l'infrastructure physique et de l'hyperviseur, mais le client gère le système d'exploitation invité, ses correctifs et ses applications."
  },
  {
    "id": 191,
    "domain": "D1",
    "notion": "Responsabilité partagée",
    "q": "Comment évolue la part de responsabilité opérationnelle du client lorsqu'il passe d'une infrastructure sur site au IaaS, puis au PaaS, puis au SaaS ?",
    "options": [
      "Elle reste strictement identique dans tous les modèles.",
      "Elle disparaît complètement en SaaS, y compris pour les mots de passe des employés.",
      "Elle augmente progressivement à chaque étape.",
      "Elle diminue progressivement à mesure que Google Cloud prend en charge davantage de couches techniques."
    ],
    "answer": 3,
    "explanation": "Plus on monte vers des services managés (IaaS -> PaaS -> SaaS), plus Google prend en charge de couches (matériel, OS, runtime, application), tout en laissant au client la gestion de ses données et accès."
  },
  {
    "id": 192,
    "domain": "D1",
    "notion": "Infrastructure mondiale (Régions, Zones, CDN)",
    "q": "Une plateforme de streaming vidéo veut réduire le temps de chargement des fichiers statiques (images, extraits vidéo) pour des utilisateurs situés sur tous les continents. Quel service Google Cloud utiliser en priorité ?",
    "options": [
      "Cloud CDN via les emplacements Edge (POP)",
      "Cloud Storage Archive sans cache",
      "Une seule zone dans une région centrale",
      "Un serveur DNS interne non routable"
    ],
    "answer": 0,
    "explanation": "Cloud CDN met en cache les contenus statiques dans les points de présence Edge proches des utilisateurs finaux afin de réduire la latence et la charge d'origine."
  },
  {
    "id": 193,
    "domain": "D1",
    "notion": "Infrastructure mondiale (Régions, Zones, CDN)",
    "q": "Dans le vocabulaire réseau, que mesure précisément la « latence » pour une application web ?",
    "options": [
      "Le volume maximal de données transférables par seconde.",
      "Le délai nécessaire pour qu'un paquet de données atteigne sa destination et revienne.",
      "Le coût mensuel d'une adresse IP publique.",
      "Le nombre de zones contenues dans une région."
    ],
    "answer": 1,
    "explanation": "La latence correspond au temps de trajet aller-retour d'un signal réseau (mesuré en millisecondes), tandis que la bande passante mesure la capacité de débit."
  },
  {
    "id": 194,
    "domain": "D1",
    "notion": "Infrastructure mondiale (Régions, Zones, CDN)",
    "q": "Quelle différence existe-t-il entre la « latence » et la « bande passante » ?",
    "options": [
      "La bande passante ne concerne que les bases de données relationnelles.",
      "La bande passante mesure le délai d'un paquet, la latence mesure la taille du disque.",
      "La latence est le temps de réponse réseau ; la bande passante est la quantité de données pouvant circuler par unité de temps.",
      "Les deux termes désignent exactement la même métrique."
    ],
    "answer": 2,
    "explanation": "La latence mesure la vitesse de transmission d'un paquet (délai), alors que la bande passante mesure le débit maximal disponible (capacité)."
  },
  {
    "id": 195,
    "domain": "D1",
    "notion": "Infrastructure mondiale (Régions, Zones, CDN)",
    "q": "Pourquoi Google Cloud recommande-t-il de répartir les instances d'une application critique sur plusieurs « zones » au sein d'une même « région » ?",
    "options": [
      "Pour éviter de payer la bande passante réseau interne.",
      "Pour changer automatiquement de fuseau horaire chaque heure.",
      "Parce qu'une seule zone ne supporte pas le protocole HTTPS.",
      "Pour résister à une panne matérielle, électrique ou réseau affectant un datacenter isolé."
    ],
    "answer": 3,
    "explanation": "Chaque zone dans une région dispose d'une alimentation, d'un refroidissement et d'un réseau indépendants, ce qui protège contre la défaillance d'un site unique."
  },
  {
    "id": 196,
    "domain": "D1",
    "notion": "Infrastructure mondiale (Régions, Zones, CDN)",
    "q": "Quel service internet traduit un nom de domaine lisible comme `app.exemple.fr` en adresse IP compréhensible par les routeurs réseau ?",
    "options": [
      "Le protocole DHCP local de bureau",
      "Le système DNS (Domain Name System), géré côté Google Cloud par Cloud DNS",
      "Un compartiment Cloud Storage Archive",
      "Un pare-feu applicatif WAF"
    ],
    "answer": 1,
    "explanation": "Le DNS assure la résolution des noms de domaine vers les adresses IP ; Cloud DNS est le service DNS global à haute disponibilité et faible latence de Google Cloud."
  },
  {
    "id": 197,
    "domain": "D1",
    "notion": "Infrastructure mondiale (Régions, Zones, CDN)",
    "q": "Quelle caractéristique différencie une « multi-région » Google Cloud d'une « région » unique ?",
    "options": [
      "Une multi-région regroupe plusieurs régions d'une grande zone géographique (ex. Europe ou États-Unis) pour une redondance étendue.",
      "Une multi-région désigne un serveur installé chez le client.",
      "Une multi-région ne fonctionne que pour Compute Engine.",
      "Une multi-région est toujours moins disponible qu'une zone unique."
    ],
    "answer": 0,
    "explanation": "Une localisation multi-régionale (ex. `EU`, `US`, `ASIA`) réplique automatiquement les données (comme dans Cloud Storage ou BigQuery) sur de vastes zones géographiques."
  },
  {
    "id": 198,
    "domain": "D1",
    "notion": "Modèles de déploiement (Hybride, Multicloud)",
    "q": "Une entreprise de média monte ses vidéos en haute définition sur des postes locaux reliés à son NAS interne, mais utilise le rendu GPU et le stockage d'archives sur Google Cloud. Quel modèle d'architecture emploie-t-elle ?",
    "options": [
      "Cloud privé exclusif",
      "Architecture mono-région sans connexion",
      "SaaS pur",
      "Architecture hybride"
    ],
    "answer": 3,
    "explanation": "Une architecture hybride combine une infrastructure sur site (on-premises ou Cloud privé) et au moins un Cloud public comme Google Cloud."
  },
  {
    "id": 199,
    "domain": "D1",
    "notion": "Modèles de déploiement (Hybride, Multicloud)",
    "q": "Une compagnie aérienne déploie son site de réservation sur Google Cloud tout en conservant sa plateforme de fidélité sur AWS pour des raisons historiques et de résilience. Quel modèle décrit cette stratégie ?",
    "options": [
      "Edge computing uniquement",
      "Cloud privé interne",
      "Multicloud",
      "Serverless mono-fournisseur"
    ],
    "answer": 2,
    "explanation": "Le multicloud consiste à utiliser simultanément des services de deux fournisseurs de Cloud public ou plus."
  },
  {
    "id": 200,
    "domain": "D1",
    "notion": "Modèles de déploiement (Hybride, Multicloud)",
    "q": "Pourquoi une entreprise adopte-t-elle une stratégie multicloud avec des outils comme GKE Enterprise ?",
    "options": [
      "Pour éviter la dépendance à un fournisseur unique, exploiter les meilleurs services de chaque Cloud et uniformiser l'exploitation.",
      "Parce que Google Cloud n'accepte pas les conteneurs Linux.",
      "Pour doubler artificiellement sa consommation électrique.",
      "Pour supprimer le besoin d'authentification IAM."
    ],
    "answer": 0,
    "explanation": "Le multicloud permet d'optimiser la portabilité, de bénéficier des meilleurs services de chaque plateforme et d'unifier la gouvernance via des plans de contrôle comme GKE Enterprise."
  },
  {
    "id": 201,
    "domain": "D1",
    "notion": "Transformation & Adoption Cloud",
    "q": "Une enseigne de prêt-à-porter veut faire face à des pics multipliés par 10 lors du Black Friday sans surprovisionner ses serveurs toute l'année. Quel avantage Cloud répond à ce besoin ?",
    "options": [
      "La localisation des données dans une seule salle serveur",
      "La réplication synchrone vers bande magnétique",
      "L'élasticité et la scalabilité automatique à la demande",
      "L'achat anticipé de matériel sur 5 ans"
    ],
    "answer": 2,
    "explanation": "L'élasticité permet d'augmenter automatiquement la capacité lors des pics de charge puis de la réduire une fois le pic passé, en ne payant que ce qui est consommé."
  },
  {
    "id": 202,
    "domain": "D1",
    "notion": "Transformation & Adoption Cloud",
    "q": "Dans le Google Cloud Adoption Framework, que caractérise la phase « Tactique » par rapport à la phase « Stratégique » ?",
    "options": [
      "La phase Tactique nécessite de réécrire toutes les applications en assembleur.",
      "Les deux termes désignent le même niveau d'automatisation.",
      "La phase Stratégique interdit toute utilisation de services managés.",
      "La phase Tactique vise des résultats rapides et ciblés (optimisation des coûts ou migration simple), tandis que la phase Stratégique transforme durablement l'organisation et l'innovation."
    ],
    "answer": 3,
    "explanation": "Le framework Google distingue les niveaux Tactique (gains rapides, réduction de coûts), Stratégique (alignement métier/IT, scalabilité) et Transformationnel (innovation continue pilotée par les données et l'IA)."
  },
  {
    "id": 203,
    "domain": "D1",
    "notion": "Transformation & Adoption Cloud",
    "q": "Quels sont les quatre thèmes clés évalués par le Cloud Adoption Framework de Google Cloud pour mesurer la maturité d'une entreprise ?",
    "options": [
      "Learn (Apprendre), Lead (Diriger), Scale (Passer à l'échelle), Secure (Sécuriser)",
      "SQL, NoSQL, HTML, CSS",
      "Réseau, Disques, Imprimantes, Routeurs",
      "CAPEX, OPEX, TCO, ROI uniquement"
    ],
    "answer": 0,
    "explanation": "Le Google Cloud Adoption Framework évalue la maturité selon quatre thèmes : Learn (compétences), Lead (gouvernance/leadership), Scale (exploitation Cloud) et Secure (sécurité)."
  },
  {
    "id": 204,
    "domain": "D1",
    "notion": "Transformation & Adoption Cloud",
    "q": "Une entreprise souhaite former rapidement ses équipes non techniques (marketing, finance, chefs de projet) aux concepts Cloud afin d'accélérer ses projets numériques. Quel frein majeur lève-t-elle ?",
    "options": [
      "L'absence de régions Cloud en Europe",
      "La limitation du nombre de tables dans BigQuery",
      "L'obsolescence des câbles Ethernet",
      "Le déficit de compétences et la résistance culturelle au changement (thème Learn/Lead)"
    ],
    "answer": 3,
    "explanation": "La transformation Cloud échoue souvent sans accompagnement humain : développer les compétences Cloud transverses et la culture collaborative est un pilier de l'adoption."
  },
  {
    "id": 205,
    "domain": "D1",
    "notion": "Transformation & Adoption Cloud",
    "q": "Pourquoi le modèle « silos techniques traditionnels » (équipes dev, sécu et ops totalement isolées) freine-t-il l'agilité d'une entreprise ?",
    "options": [
      "Il réduit les coûts de licences logicielles.",
      "Il rallonge les délais de livraison, multiplie les transferts manuels et ralentit la détection des anomalies.",
      "Il empêche l'utilisation d'adresses IP privées.",
      "Il oblige à utiliser le mode serverless."
    ],
    "answer": 1,
    "explanation": "Les silos génèrent des frictions et des délais entre développement, sécurité et exploitation ; le Cloud favorise des équipes pluridisciplinaires DevOps et SecOps."
  },
  {
    "id": 206,
    "domain": "D1",
    "notion": "Développement durable & Sobriété",
    "q": "Une entreprise engagée dans la neutralité carbone doit choisir une région Google Cloud pour un gros calcul batch non urgent. Quel critère l'aide à minimiser son impact environnemental ?",
    "options": [
      "Exécuter les calculs uniquement en classe de stockage Archive.",
      "Choisir la région avec le plus grand nombre d'adresses IPv4 disponibles.",
      "Sélectionner une région affichant un fort taux d'énergie décarbonée (CFE %) dans le sélecteur de régions Google Cloud.",
      "Déployer sur site sur des serveurs anciens refroidis manuellement."
    ],
    "answer": 2,
    "explanation": "Google Cloud publie l'indicateur Carbon Free Energy (CFE %) par région et propose un sélecteur de régions bas carbone ainsi que l'outil Carbon Footprint."
  },
  {
    "id": 207,
    "domain": "D1",
    "notion": "Développement durable & Sobriété",
    "q": "Pourquoi l'hébergement de charges de travail dans les datacenters hyperscale de Google Cloud réduit-il généralement l'empreinte énergétique par rapport à un datacenter d'entreprise classique ?",
    "options": [
      "Parce que Google Cloud n'utilise aucun système de refroidissement.",
      "Grâce à une efficacité énergétique (PUE) très optimisée, au refroidissement piloté par IA et à l'achat massif d'énergie sans carbone.",
      "Parce que les machines virtuelles Cloud ne consomment pas d'électricité.",
      "Parce que le Cloud public supprime le besoin de stockage persistant."
    ],
    "answer": 1,
    "explanation": "Les datacenters Google affichent un PUE parmi les plus bas du secteur, optimisent leur refroidissement via l'IA et mutualisent les ressources pour éviter les serveurs oisifs."
  },
  {
    "id": 208,
    "domain": "D1",
    "notion": "Transformation & Adoption Cloud",
    "q": "Une mutuelle santé reçoit beaucoup de demandes répétitives et veut libérer ses conseillers humains pour les dossiers complexes grâce au numérique. Quel bénéfice business illustre ce projet ?",
    "options": [
      "L'augmentation volontaire du temps d'attente client.",
      "La suppression de la sécurité réseau.",
      "Le passage du format OPEX au CAPEX.",
      "L'automatisation des tâches à faible valeur ajoutée pour améliorer l'expérience client et la productivité."
    ],
    "answer": 3,
    "explanation": "La transformation numérique vise à automatiser les tâches répétitives (via Cloud et IA) afin que les collaborateurs se concentrent sur des interactions humaines à forte valeur."
  },
  {
    "id": 209,
    "domain": "D1",
    "notion": "Infrastructure mondiale (Régions, Zones, CDN)",
    "q": "Un cabinet de conseil international ouvre une filiale à Tokyo et constate des lenteurs pour les utilisateurs japonais qui accèdent à un serveur situé en Europe. Quelle première amélioration architecturelle envisager ?",
    "options": [
      "Passer de disques SSD à des bandes magnétiques.",
      "Déployer des ressources ou des points de présence plus proches de l'Asie (région Tokyo/Osaka ou Cloud CDN).",
      "Désactiver le chiffrement TLS pour accélérer les paquets.",
      "Remplacer les noms de domaine DNS par des fichiers papier."
    ],
    "answer": 1,
    "explanation": "La distance physique augmente la latence réseau ; rapprocher le calcul ou la mise en cache (régions locales, Cloud CDN) améliore nettement le temps de réponse."
  },
  {
    "id": 210,
    "domain": "D1",
    "notion": "Infrastructure mondiale (Régions, Zones, CDN)",
    "q": "Quelle particularité du réseau mondial de fibre optique de Google Cloud profite directement aux utilisateurs finaux ?",
    "options": [
      "Tous les paquets transitent obligatoirement par un unique routeur central en Californie.",
      "Le trafic reste sur le réseau privé mondial de Google le plus longtemps possible jusqu'au point de présence le plus proche de l'utilisateur (Premium Tier).",
      "Les utilisateurs doivent installer un câble dédié chez eux.",
      "Le réseau ne supporte que les requêtes HTTP non chiffrées."
    ],
    "answer": 1,
    "explanation": "Avec le réseau mondial privé Google (et le niveau Premium Tier), le trafic voyage sur la dorsale Google à faible latence et entre/sort au point Edge le plus proche de l'utilisateur."
  },
  {
    "id": 211,
    "domain": "D1",
    "notion": "Modèles de services (IaaS, PaaS, SaaS)",
    "q": "Une entreprise hésite entre développer elle-même un outil de visioconférence sur Compute Engine ou souscrire à un outil SaaS existant. Quel argument penche en faveur du SaaS ?",
    "options": [
      "La volonté d'augmenter le nombre d'administrateurs système requis.",
      "L'obligation de gérer manuellement les correctifs du système d'exploitation.",
      "Un déploiement quasi immédiat (Time-to-Market) sans coûts d'ingénierie ni maintenance d'infrastructure.",
      "Le besoin d'écrire soi-même les pilotes audio matériels."
    ],
    "answer": 2,
    "explanation": "Pour des besoins standards non différenciants (messagerie, visioconférence, bureautique), le SaaS offre le meilleur délai de mise en œuvre et le plus faible effort d'exploitation."
  },
  {
    "id": 212,
    "domain": "D1",
    "notion": "Modèles de services (IaaS, PaaS, SaaS)",
    "q": "Quelle affirmation résume le mieux la différence entre IaaS et PaaS ?",
    "options": [
      "En IaaS le client gère l'OS et le runtime sur des VM ; en PaaS le fournisseur gère l'OS et le runtime pour exécuter le code du client.",
      "L'IaaS est toujours gratuit contrairement au PaaS.",
      "En IaaS le fournisseur gère le code applicatif ; en PaaS le client achète les disques physiques.",
      "Le PaaS ne fonctionne que sur site sans Internet."
    ],
    "answer": 0,
    "explanation": "L'IaaS fournit des briques d'infrastructure (VM, réseau, stockage) à administrer ; le PaaS fournit une plateforme prête à exécuter du code sans gérer l'OS."
  },
  {
    "id": 213,
    "domain": "D1",
    "notion": "Modèle économique (CAPEX/OPEX, TCO, ROI)",
    "q": "Une direction générale veut évaluer le retour sur investissement (ROI) d'une migration vers Google Cloud. Quel facteur positif entre dans le calcul du ROI au-delà de la simple facture IT ?",
    "options": [
      "Uniquement le poids en kilogrammes des anciens serveurs.",
      "Le nombre de lignes de logs générées par jour.",
      "L'accélération de la mise sur le marché de nouveaux services, la réduction des pannes et la hausse du chiffre d'affaires numérique.",
      "La durée d'amortissement fixe sur 15 ans d'un bâtiment."
    ],
    "answer": 2,
    "explanation": "Le ROI Cloud combine les économies d'exploitation et les gains business : mise sur le marché plus rapide, meilleure disponibilité et nouvelles sources de revenus."
  },
  {
    "id": 214,
    "domain": "D1",
    "notion": "Modèle économique (CAPEX/OPEX, TCO, ROI)",
    "q": "Pourquoi le modèle « paiement à l'usage » (Pay-as-you-go) réduit-il le risque financier lors du lancement d'un nouveau produit numérique ?",
    "options": [
      "Parce qu'il garantit le succès commercial du produit.",
      "Parce que toutes les bases de données sont illimitées gratuitement.",
      "Parce que Google Cloud rembourse les salaires de l'équipe marketing en cas d'échec.",
      "Parce que l'entreprise ne paie que pour les ressources consommées et peut arrêter l'expérience sans matériel invendu sur les bras."
    ],
    "answer": 3,
    "explanation": "Expérimenter dans le Cloud n'exige aucun achat matériel irréversible : si un prototype échoue, on supprime les ressources et la facturation s'arrête."
  },
  {
    "id": 215,
    "domain": "D1",
    "notion": "Transformation & Adoption Cloud",
    "q": "Quel terme décrit une entreprise qui conçoit et exploite ses applications spécifiquement pour tirer parti de l'élasticité, des conteneurs, du serverless et de l'automatisation du Cloud ?",
    "options": [
      "Coldline",
      "On-premises hérité",
      "Cloud-native",
      "Mainframe monolithique"
    ],
    "answer": 2,
    "explanation": "Une architecture Cloud-native est conçue dès l'origine pour exploiter la résilience, les microservices, l'automatisation et l'élasticité du Cloud."
  },
  {
    "id": 216,
    "domain": "D1",
    "notion": "Modèles de déploiement (Hybride, Multicloud)",
    "q": "Une administration publique soumise à une réglementation stricte doit conserver certaines archives ultra-confidentielles dans son propre datacenter tout en utilisant Google Cloud pour des portails citoyens. Quel choix répond à cette contrainte ?",
    "options": [
      "Le remplacement complet du Cloud par des clés USB.",
      "Un déploiement hybride reliant de façon sécurisée le site interne et Google Cloud.",
      "La suppression de toutes les sauvegardes locales.",
      "La publication des archives en accès public sur Internet."
    ],
    "answer": 1,
    "explanation": "Le modèle hybride permet de garder les données sensibles sur site selon la réglementation tout en bénéficiant de la scalabilité du Cloud public pour les autres services."
  },
  {
    "id": 217,
    "domain": "D1",
    "notion": "Infrastructure mondiale (Régions, Zones, CDN)",
    "q": "Un e-commerçant français veut offrir une excellente réactivité en France tout en se prémunissant contre la panne complète d'un datacenter. Quelle configuration déployer ?",
    "options": [
      "Un serveur physique unique sous un bureau à Lyon.",
      "Un bucket Archive sans réplication.",
      "Une architecture déployée sur au moins deux zones distinctes de la région `europe-west9` (Paris).",
      "Une seule VM dans une zone unique aux États-Unis."
    ],
    "answer": 2,
    "explanation": "Déployer sur plusieurs zones dans `europe-west9` garantit à la fois une très faible latence pour les utilisateurs en France et la haute disponibilité en cas de panne d'une zone."
  },
  {
    "id": 218,
    "domain": "D1",
    "notion": "Infrastructure mondiale (Régions, Zones, CDN)",
    "q": "Quelle est la fonction d'un emplacement Edge (Point of Presence / POP) dans l'infrastructure Google Cloud ?",
    "options": [
      "Connecter les utilisateurs finaux au réseau mondial Google au plus près de chez eux et diffuser les contenus mis en cache.",
      "Héberger les bases Cloud Spanner mono-zone.",
      "Remplacer le pare-feu de l'entreprise sur poste client.",
      "Stocker exclusivement les factures mensuelles PDF."
    ],
    "answer": 0,
    "explanation": "Les emplacements Edge (POP) assurent l'interconnexion rapide avec les utilisateurs finaux et servent le trafic mis en cache via Cloud CDN et Cloud Armor."
  },
  {
    "id": 219,
    "domain": "D1",
    "notion": "Responsabilité partagée",
    "q": "Lorsqu'un client configure volontairement un bucket Cloud Storage en accès public alors qu'il contient des données clients privées, qui est responsable de la fuite dans le modèle de responsabilité partagée ?",
    "options": [
      "Le client, car la configuration des permissions d'accès (IAM) et de ses données lui incombe.",
      "Le navigateur web de l'utilisateur.",
      "Le fournisseur d'énergie du datacenter.",
      "Google Cloud, car il gère le disque physique."
    ],
    "answer": 0,
    "explanation": "Google sécurise l'infrastructure Cloud, mais la bonne configuration des autorisations d'accès, des politiques IAM et des données relève de la responsabilité du client."
  },
  {
    "id": 220,
    "domain": "D1",
    "notion": "Transformation & Adoption Cloud",
    "q": "Pourquoi le partage des données entre départements (ventes, logistique, finance) est-il un moteur majeur de la transformation numérique ?",
    "options": [
      "Il brise les silos d'information pour fournir une vision client unifiée et accélérer la prise de décision.",
      "Il empêche les employés de consulter leurs e-mails.",
      "Il oblige à imprimer tous les rapports quotidiens.",
      "Il force chaque service à acheter son propre datacenter."
    ],
    "answer": 0,
    "explanation": "Décloisonner les données permet à toute l'entreprise de travailler sur une source fiable et partagée, base indispensable de l'analytique et de l'IA."
  },
  {
    "id": 221,
    "domain": "D1",
    "notion": "Open source & Standards ouverts",
    "q": "Comment l'utilisation de standards ouverts (conteneurs OCI, Kubernetes, SQL standard) réduit-elle le risque technologique d'une entreprise ?",
    "options": [
      "En rendant le code source illisible pour les développeurs internes.",
      "En permettant de déplacer plus facilement les applications entre environnement sur site, Google Cloud et d'autres Clouds.",
      "En empêchant toute mise à jour logicielle.",
      "En supprimant le besoin de tests."
    ],
    "answer": 1,
    "explanation": "Les standards ouverts évitent de réécrire intégralement les applications si l'entreprise souhaite changer d'environnement ou combiner plusieurs Clouds."
  },
  {
    "id": 222,
    "domain": "D1",
    "notion": "IA agentique & Transformation numérique",
    "q": "Comment l'IA générative et les agents IA transforment-ils le travail des équipes support client par rapport aux automates à règles fixes d'ancienne génération ?",
    "options": [
      "Ils nécessitent une recompilation manuelle pour chaque question utilisateur.",
      "Ils comprennent le langage naturel, synthétisent les historiques et exécutent des actions vérifiées dans les systèmes métier.",
      "Ils se limitent à des boutons oui/non figés sans compréhension de contexte.",
      "Ils remplacent le réseau VPC."
    ],
    "answer": 1,
    "explanation": "Les agents modernes propulsés par l'IA générative comprennent l'intention, puisent dans les bases documentaires d'entreprise et appellent des API métier pour résoudre des demandes complexes."
  },
  {
    "id": 223,
    "domain": "D1",
    "notion": "Modèles de déploiement (Hybride, Multicloud)",
    "q": "Dans quel scénario une entreprise choisit-elle un « Cloud privé » sur site plutôt qu'un Cloud public ?",
    "options": [
      "Lorsqu'elle veut bénéficier de capacités mondiales illimitées sans aucun investissement initial.",
      "Lorsqu'elle veut utiliser BigQuery sans gérer de serveur.",
      "Lorsqu'elle veut partager des serveurs physiques avec d'autres entreprises pour réduire ses coûts.",
      "Lorsqu'une contrainte réglementaire stricte, de souveraineté physique ou de matériel spécifique impose que l'infrastructure reste dédiée dans ses locaux."
    ],
    "answer": 3,
    "explanation": "Un Cloud privé offre les principes du Cloud sur une infrastructure dédiée à une seule organisation, souvent justifiée par des exigences légales ou matérielles spécifiques, au prix d'un CAPEX plus élevé."
  },
  {
    "id": 224,
    "domain": "D1",
    "notion": "Modèle économique (CAPEX/OPEX, TCO, ROI)",
    "q": "Une société média prévoit de traiter 500 To de données pendant seulement 3 semaines pour un événement sportif international. Quel modèle de coût Cloud est le plus adapté ?",
    "options": [
      "Souscrire un engagement matériel de 7 ans sur site.",
      "Attendre 6 mois pour agrandir la salle machine interne.",
      "Consommer des ressources Cloud à la demande (OPEX) pendant 3 semaines puis les libérer.",
      "Acheter 40 baies de serveurs physiques en CAPEX."
    ],
    "answer": 2,
    "explanation": "Le paiement à l'usage en OPEX permet d'absorber un pic temporaire massif sans immobiliser de capital dans du matériel devenu inutile après l'événement."
  },
  {
    "id": 225,
    "domain": "D1",
    "notion": "Transformation & Adoption Cloud",
    "q": "Pourquoi dit-on souvent que la transformation numérique est autant un changement organisationnel que technologique ?",
    "options": [
      "Parce que le Cloud impose de changer tous les ordinateurs portables des salariés.",
      "Parce que seuls les juristes utilisent Kubernetes.",
      "Parce qu'elle demande d'adapter la culture, les processus décisionnels, la collaboration métier/IT et la formation continue.",
      "Parce qu'il faut supprimer toute documentation interne."
    ],
    "answer": 2,
    "explanation": "Adopter de nouveaux outils sans faire évoluer la culture, la gouvernance et les compétences limite fortement les gains attendus du Cloud."
  },
  {
    "id": 226,
    "domain": "D1",
    "notion": "Infrastructure mondiale (Régions, Zones, CDN)",
    "q": "Qu'est-ce qu'une « zone » dans la topologie Google Cloud ?",
    "options": [
      "Un continent entier regroupant 15 pays.",
      "Un compte de facturation Google Cloud.",
      "Le poste de travail d'un développeur.",
      "Une zone de déploiement correspondant à un ou plusieurs datacenters isolés au sein d'une région."
    ],
    "answer": 3,
    "explanation": "Une région Google Cloud est composée de plusieurs zones (généralement 3 ou plus), chaque zone étant un domaine de défaillance indépendant."
  },
  {
    "id": 227,
    "domain": "D1",
    "notion": "Responsabilité partagée",
    "q": "Dans le modèle SaaS (exemple : Google Workspace), quelle tâche relève de Google et NON du client ?",
    "options": [
      "Maintenir les serveurs, le système d'exploitation, le code applicatif et les correctifs de la plateforme.",
      "Former les employés aux bonnes pratiques anti-phishing.",
      "Décider quels employés ont accès à un dossier sensible.",
      "Configurer la double authentification pour les collaborateurs."
    ],
    "answer": 0,
    "explanation": "En SaaS, le fournisseur gère toute la pile technique (matériel, OS, logiciel applicatif), tandis que le client reste responsable de ses utilisateurs, droits et données."
  },
  {
    "id": 228,
    "domain": "D1",
    "notion": "Modèles de services (IaaS, PaaS, SaaS)",
    "q": "Une équipe veut automatiser l'envoi de notifications chaque fois qu'une image est déposée dans Cloud Storage, sans provisionner aucun serveur ni conteneur. Quel paradigme Cloud utilise-t-elle ?",
    "options": [
      "Stockage sur bande magnétique",
      "Serverless (FaaS / PaaS managé comme Cloud Run functions)",
      "Bare Metal sur site",
      "Serveur physique dédié en colocation"
    ],
    "answer": 1,
    "explanation": "L'informatique sans serveur (serverless) déclenche du code à la demande sur événement, avec mise à l'échelle automatique jusqu'à zéro et facturation à l'exécution."
  },
  {
    "id": 229,
    "domain": "D1",
    "notion": "Différenciateurs Google Cloud (AI Hypercomputer)",
    "q": "Quel avantage différenciant Google Cloud apporte-t-il grâce à l'expérience acquise sur ses propres services grand public (Search, YouTube, Maps, Gmail) ?",
    "options": [
      "Une restriction aux seuls navigateurs mobiles.",
      "Des capacités d'échelle mondiale, d'IA avancée, de sécurité intégrée dès la conception et d'exploitation SRE éprouvées sur des milliards d'utilisateurs.",
      "L'obligation pour chaque client d'afficher des publicités YouTube.",
      "Un accès gratuit illimité aux GPU pour le minage de cryptomonnaies."
    ],
    "answer": 1,
    "explanation": "Google Cloud met à disposition des entreprises la même infrastructure mondiale, les mêmes pratiques SRE et les mêmes innovations IA/réseau qui propulsent ses services à l'échelle planétaire."
  },
  {
    "id": 230,
    "domain": "D1",
    "notion": "Transformation & Adoption Cloud",
    "q": "Une entreprise retail décide de migrer son ERP vieillissant tel quel vers des machines virtuelles Compute Engine pour respecter une date de fermeture de datacenter dans 4 mois. Pourquoi ce choix « Lift and Shift » est-il pertinent ici ?",
    "options": [
      "Il réécrit toute l'application en microservices serverless en 2 jours.",
      "Il permet une migration rapide avec un minimum de modifications applicatives afin de respecter l'échéance, quitte à moderniser ensuite.",
      "Il supprime automatiquement tous les bugs de l'ERP.",
      "Il transforme l'ERP en application SaaS gratuite."
    ],
    "answer": 1,
    "explanation": "Le Lift and Shift (Rehost) est idéal lorsqu'une contrainte de temps forte (fin de bail datacenter) impose de quitter l'infrastructure physique rapidement avant une modernisation ultérieure."
  },
  {
    "id": 231,
    "domain": "D1",
    "notion": "Infrastructure mondiale (Régions, Zones, CDN)",
    "q": "À quoi sert une adresse IP publique statique sur une charge de travail Google Cloud ?",
    "options": [
      "À remplacer les rôles IAM.",
      "À identifier de façon constante un point d'entrée exposé sur Internet afin qu'il ne change pas après redémarrage.",
      "À chiffrer automatiquement le contenu des bases SQL.",
      "À mesurer l'empreinte carbone d'une région."
    ],
    "answer": 1,
    "explanation": "Une adresse IP externe statique reste associée à une ressource ou un équilibreur de charge dans le temps, facilitant les enregistrements DNS stables et les listes d'autorisation partenaires."
  },
  {
    "id": 232,
    "domain": "D1",
    "notion": "Modèle économique (CAPEX/OPEX, TCO, ROI)",
    "q": "Qu'est-ce que le « coût d'opportunité » lors du maintien d'une infrastructure obsolète sur site ?",
    "options": [
      "La valeur des projets innovants non réalisés parce que le budget et les équipes sont immobilisés sur la maintenance de l'existant.",
      "Le montant exact de la facture d'électricité mensuelle.",
      "Le coût d'un câble réseau Ethernet.",
      "La remise obtenue en payant 3 ans d'avance."
    ],
    "answer": 0,
    "explanation": "Le coût d'opportunité représente les bénéfices business manqués lorsque les talents et budgets restent absorbés par le maintien technique plutôt que l'innovation."
  },
  {
    "id": 233,
    "domain": "D1",
    "notion": "Modèles de déploiement (Hybride, Multicloud)",
    "q": "Une banque utilise des API métier internes situées dans son datacenter mais souhaite y exposer des partenaires externes de façon sécurisée via Google Cloud. Quelle topologie met-elle en place ?",
    "options": [
      "Une déconnexion totale d'Internet.",
      "Une architecture hybride connectant son datacenter et Google Cloud.",
      "Une migration sur bandes magnétiques.",
      "Un environnement exclusivement sur poste local."
    ],
    "answer": 1,
    "explanation": "Relier des systèmes conservés sur site à des services Cloud exposant des API (par exemple avec Apigee) constitue une architecture hybride."
  },
  {
    "id": 234,
    "domain": "D1",
    "notion": "Transformation & Adoption Cloud",
    "q": "Comment une entreprise peut-elle éviter l'échec d'une migration Cloud liée au « choc culturel » entre équipes métier et techniques ?",
    "options": [
      "En supprimant les budgets de formation.",
      "En nommant un sponsor exécutif, en définissant des objectifs métier mesurables et en créant un Cloud Center of Excellence (CCoE).",
      "En interdisant au métier de participer aux décisions Cloud.",
      "En migrant d'abord les applications les plus critiques sans aucun test."
    ],
    "answer": 1,
    "explanation": "Un sponsoring de direction fort, un CCoE transverse et des KPI business alignés garantissent une adoption fluide et partagée."
  },
  {
    "id": 235,
    "domain": "D1",
    "notion": "Modèles de services (IaaS, PaaS, SaaS)",
    "q": "Quel terme désigne la possibilité d'utiliser un service Cloud pour la quasi-totalité des besoins d'une organisation sans posséder son propre matériel informatique ?",
    "options": [
      "Serveur tour local",
      "Cloud public",
      "Infrastructure sur site (On-premises)",
      "Réseau local isolé (LAN)"
    ],
    "answer": 1,
    "explanation": "Dans un Cloud public, les ressources informatiques sont détenues et gérées par un fournisseur tiers (comme Google Cloud) et accessibles à la demande via réseau."
  },
  {
    "id": 236,
    "domain": "D1",
    "notion": "Responsabilité partagée",
    "q": "Lorsqu'une entreprise utilise Cloud Run (plateforme sans serveur pour conteneurs), quelle couche reste sous la responsabilité du client ?",
    "options": [
      "La mise à jour du noyau matériel hôte.",
      "La maintenance du routeur de la zone Cloud.",
      "La sécurité physique du datacenter.",
      "Le code applicatif, les dépendances embarquées dans le conteneur et les permissions IAM configurées."
    ],
    "answer": 3,
    "explanation": "Avec Cloud Run, Google gère l'infrastructure et l'exécution serverless, mais le client reste responsable de son code, des librairies de son image conteneur et des accès IAM."
  },
  {
    "id": 237,
    "domain": "D1",
    "notion": "Développement durable & Sobriété",
    "q": "Un grand groupe doit fournir à ses actionnaires un rapport vérifiable sur les émissions carbone liées à son informatique Cloud. Quel avantage concret offre Google Cloud ?",
    "options": [
      "Un suivi intégré via Cloud Carbon Footprint mesurant les émissions estimées par projet, service et région.",
      "Aucune donnée n'est disponible dans le Cloud public.",
      "Un compteur papier envoyé par courrier postal.",
      "L'effacement automatique des données pour consommer moins."
    ],
    "answer": 0,
    "explanation": "Google Cloud propose Carbon Footprint, un outil intégré fournissant les émissions carbone brutes et basées sur le marché liées à la consommation Cloud, exportables vers BigQuery."
  },
  {
    "id": 238,
    "domain": "D1",
    "notion": "IA agentique & Transformation numérique",
    "q": "Dans une transformation guidée par la donnée et l'IA, pourquoi Google Cloud insiste-t-il sur le lien entre Cloud moderne et réussite des projets IA ?",
    "options": [
      "Parce que le Cloud unifie des données auparavant isolées et fournit à la demande la puissance TPU/GPU nécessaire à l'IA.",
      "Parce que le Cloud supprime toute exigence de gouvernance.",
      "Parce que l'IA n'a besoin d'aucune donnée si elle est hébergée sur site.",
      "Parce que les modèles Gemini ne fonctionnent que sans connexion réseau."
    ],
    "answer": 0,
    "explanation": "Pas d'IA performante sans données fiables et unifiées : le Cloud rassemble données, capacité de calcul élastique (AI Hypercomputer) et plateformes IA managées."
  },
  {
    "id": 239,
    "domain": "D1",
    "notion": "Infrastructure mondiale (Régions, Zones, CDN)",
    "q": "Une entreprise de jeux en ligne veut déployer des serveurs de jeu proches de ses joueurs en Europe et en Amérique du Nord afin de garantir un ping inférieur à 30 ms. Quelle dimension géographique de Google Cloud doit-elle exploiter ?",
    "options": [
      "Une seule zone en Australie.",
      "Uniquement le stockage Archive.",
      "Les régions multiples réparties mondialement, combinées à un équilibrage de charge global.",
      "Un disque dur local non connecté."
    ],
    "answer": 2,
    "explanation": "Déployer des backends dans plusieurs régions proches des joueurs avec un load balancer global dirige automatiquement chaque joueur vers la région la plus proche."
  },
  {
    "id": 240,
    "domain": "D1",
    "notion": "Modèles de services (IaaS, PaaS, SaaS)",
    "q": "Une PME utilise déjà Google Workspace (SaaS) et souhaite créer une petite application interne connectée à ses feuilles de calcul sans écrire de code serveur. Quel type d'offre complète bien sa démarche ?",
    "options": [
      "L'achat de 20 serveurs rack dans une baie dédiée.",
      "L'installation d'un cluster Hadoop sur site.",
      "La réécriture d'un système d'exploitation maison.",
      "Une plateforme no-code/low-code managée dans l'écosystème Cloud (comme AppSheet)."
    ],
    "answer": 3,
    "explanation": "Des solutions managées no-code comme AppSheet prolongent l'usage SaaS en permettant aux métiers de créer rapidement des applications sans gérer d'infrastructure."
  },
  {
    "id": 241,
    "domain": "D1",
    "notion": "Modèle économique (CAPEX/OPEX, TCO, ROI)",
    "q": "Quelle erreur fréquente commet une organisation qui compare uniquement le prix mensuel d'une VM Cloud au prix d'achat d'un serveur amorti sur 5 ans ?",
    "options": [
      "Elle compare deux offres SaaS identiques.",
      "Elle inclut à tort les économies d'énergie.",
      "Elle oublie les coûts sur site de maintenance, licences, refroidissement, réseau et sous-utilisation matérielle.",
      "Elle surestime le coût du Wi-Fi domestique."
    ],
    "answer": 2,
    "explanation": "Une comparaison équitable passe par le TCO complet, intégrant électricité, climatisation, immobilier, administration système et capacité inutilisée sur site."
  },
  {
    "id": 242,
    "domain": "D1",
    "notion": "Open source & Standards ouverts",
    "q": "Un éditeur de logiciel français développe des applications conteneurisées sur Kubernetes et veut pouvoir les vendre à des clients utilisant Google Cloud, Azure ou un datacenter privé. Pourquoi est-ce possible ?",
    "options": [
      "Parce que tous les fournisseurs partagent un seul mot de passe administrateur.",
      "Parce que Kubernetes ne nécessite aucun système d'exploitation.",
      "Parce que Kubernetes est un standard open source portable supporté de manière cohérente sur Google Cloud et d'autres environnements.",
      "Parce que Google Cloud convertit automatiquement les conteneurs en macros Excel."
    ],
    "answer": 2,
    "explanation": "S'appuyer sur des standards open source comme Kubernetes offre une portabilité entre Cloud publics et infrastructures sur site."
  },
  {
    "id": 243,
    "domain": "D1",
    "notion": "Transformation & Adoption Cloud",
    "q": "Une banque traditionnelle met 6 mois à lancer une nouvelle fonctionnalité mobile car chaque environnement de test demande 4 semaines de commande serveur. Quel bénéfice Cloud résout directement ce blocage ?",
    "options": [
      "La réduction du nombre d'écrans dans les bureaux.",
      "L'approvisionnement en libre-service à la demande en quelques secondes.",
      "L'archivage réglementaire sur 10 ans.",
      "La suppression de tous les tests de qualité."
    ],
    "answer": 1,
    "explanation": "Le libre-service automatisé (On-demand self-service) permet aux développeurs de créer et détruire des environnements de test en quelques secondes, accélérant le Time-to-Market."
  },
  {
    "id": 244,
    "domain": "D1",
    "notion": "Responsabilité partagée",
    "q": "Dans le modèle de responsabilité partagée, qu'appelle-t-on souvent la « sécurité DU Cloud » par opposition à la « sécurité DANS le Cloud » ?",
    "options": [
      "Google gère la sécurité DU Cloud (infrastructure physique, matériel, réseau mondial) ; le client gère la sécurité DANS le Cloud (données, IAM, configurations).",
      "Le client gère la sécurité physique des datacenters Google ; Google gère les mots de passe des clients.",
      "Les deux expressions désignent exclusivement l'antivirus du poste de travail.",
      "La sécurité DANS le Cloud est prise en charge par les opérateurs télécoms locaux."
    ],
    "answer": 0,
    "explanation": "Google protège l'infrastructure sous-jacente (sécurité DU Cloud), tandis que le client sécurise ce qu'il déploie et configure (sécurité DANS le Cloud)."
  },
  {
    "id": 245,
    "domain": "D1",
    "notion": "Infrastructure mondiale (Régions, Zones, CDN)",
    "q": "Une entreprise doit respecter une loi exigeant que les données médicales restent physiquement stockées sur le territoire allemand. Que doit-elle vérifier lors de la création de ses ressources Google Cloud ?",
    "options": [
      "Sélectionner précisément une région située en Allemagne (par ex. `europe-west3` Francfort) plutôt qu'une multi-région globale.",
      "Activer Cloud CDN sans restriction géographique.",
      "Laisser le choix de région aléatoire à chaque déploiement.",
      "Choisir la région la moins chère quel que soit le continent."
    ],
    "answer": 0,
    "explanation": "La souveraineté et la résidence des données nécessitent de déployer les ressources dans une région précise répondant aux exigences légales locales."
  },
  {
    "id": 246,
    "domain": "D1",
    "notion": "Modèles de déploiement (Hybride, Multicloud)",
    "q": "Quel avantage stratégique offre GKE Enterprise (anciennement Anthos) pour une entreprise qui exploite à la fois des serveurs sur site et Google Cloud ?",
    "options": [
      "Remplacer le protocole TCP/IP par des disques durs externes.",
      "Réduire la durée de garantie matérielle des serveurs locaux.",
      "Supprimer automatiquement tous les clusters sur site dès le premier jour.",
      "Gérer et appliquer de façon homogène les politiques, déploiements et sécurité des clusters Kubernetes sur site et dans plusieurs Clouds."
    ],
    "answer": 3,
    "explanation": "GKE Enterprise fournit un plan de gestion unifié pour exécuter et sécuriser des applications conteneurisées sur site, sur Google Cloud et sur d'autres Clouds."
  },
  {
    "id": 247,
    "domain": "D1",
    "notion": "Transformation & Adoption Cloud",
    "q": "Pourquoi dit-on que la transformation numérique transforme la relation client de « réactive » en « proactive » ?",
    "options": [
      "Parce que les clients doivent administrer eux-mêmes les serveurs Cloud.",
      "Parce que le support ferme ses lignes téléphoniques.",
      "Grâce à l'analyse en temps réel des usages et à l'IA, l'entreprise anticipe les besoins ou pannes avant même que le client ne se plaigne.",
      "Parce que les données sont archivées sur bande tous les 5 ans."
    ],
    "answer": 2,
    "explanation": "L'exploitation des données en temps réel et des modèles prédictifs/IA permet de proposer des recommandations personnalisées et d'alerter avant qu'un incident ne survienne."
  },
  {
    "id": 248,
    "domain": "D1",
    "notion": "Modèle économique (CAPEX/OPEX, TCO, ROI)",
    "q": "Une entreprise veut lisser et réduire ses dépenses Cloud récurrentes pour des serveurs qui tournent 24h/24 toute l'année. Quel principe économique du Cloud public peut-elle activer ?",
    "options": [
      "Des remises sur engagement d'utilisation (Committed Use Discounts - CUDs) sur 1 ou 3 ans.",
      "Le passage en classe Archive pour des disques système actifs.",
      "L'arrêt manuel des serveurs toutes les 5 minutes en production.",
      "Le paiement comptant d'un bâtiment datacenter neuf."
    ],
    "answer": 0,
    "explanation": "Pour des charges stables et prévisibles, les engagements (CUDs) réduisent fortement le coût OPEX par rapport au tarif à la demande."
  },
  {
    "id": 249,
    "domain": "D1",
    "notion": "IA agentique & Transformation numérique",
    "q": "Une entreprise déploie plusieurs outils d'IA générative sans gouvernance et s'aperçoit que chaque service duplique des abonnements et utilise des données non vérifiées. Que doit-elle instaurer en priorité ?",
    "options": [
      "Une stratégie unifiée de gouvernance Cloud et données, avec une plateforme centralisée et des garde-fous de sécurité.",
      "La suppression des journaux d'audit.",
      "L'achat de serveurs locaux non connectés pour chaque employé.",
      "L'interdiction définitive de toute innovation numérique."
    ],
    "answer": 0,
    "explanation": "La réussite de la transformation Cloud/IA repose sur une gouvernance centralisée, des données maîtrisées et un socle de sécurité uniforme."
  },
  {
    "id": 250,
    "domain": "D1",
    "notion": "Différenciateurs Google Cloud (AI Hypercomputer)",
    "q": "Quelle combinaison résume les cinq grands différenciateurs mis en avant par Google Cloud pour l'entreprise ?",
    "options": [
      "IA leader et AI Hypercomputer, plateforme de données unifiée, ouverture (open source/multicloud), sécurité intégrée et réseau mondial durable.",
      "Facturation exclusivement annuelle sur papier, zéro chiffrement par défaut et support mono-langue.",
      "Serveurs propriétaires fermés, absence d'API, stockage sur disquettes, monoposte et réseau local unique.",
      "Obligation d'utiliser un seul modèle de machine virtuelle."
    ],
    "answer": 0,
    "explanation": "Google Cloud se différencie par son avance en IA/données, son ouverture (open source/multicloud), sa sécurité dès la conception et son infrastructure mondiale performante et décarbonée."
  }
];
