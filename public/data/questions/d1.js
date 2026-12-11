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
      "L'amortissement comptable linéaire de serveurs physiques dédiés sur une durée de cinq ans.",
      "Le passage d'investissements CAPEX fixes à des dépenses OPEX facturées à l'usage.",
      "La réservation anticipée de capacités annuelles maximales sur un modèle à forfait fixe.",
      "Le basculement des coûts opérationnels OPEX vers des immobilisations matérielles CAPEX."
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
      "Les remises sur engagement d'utilisation de un ou trois ans proposées dans Google Cloud.",
      "Le budget de formation initiale des utilisateurs finaux aux nouveaux outils collaboratifs.",
      "Uniquement la bande passante Internet sortante facturée par les opérateurs télécoms tiers.",
      "L'énergie, le refroidissement, l'immobilier, les licences et la maintenance opérationnelle."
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
      "Un environnement Cloud privé hébergé sur site",
      "Un modèle Software as a Service sans infrastructure",
      "Un modèle de déploiement en Cloud hybride",
      "Un déploiement exclusif en Cloud public"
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
      "Une stratégie Multicloud",
      "Un Cloud communautaire dédié",
      "Une architecture Cloud hybride",
      "Une virtualisation sur site"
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
      "Le remplacement des disques défectueux et de la mémoire dans les baies.",
      "La gestion des accès IAM et la protection des données hébergées.",
      "La maintenance matérielle du réseau dorsal et des câbles sous-marins.",
      "La sécurité physique des bâtiments et le contrôle d'accès aux salles."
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
      "SaaS avec Google Workspace",
      "PaaS / Serverless avec Cloud Run",
      "IaaS avec instances Compute Engine",
      "On-premises sur serveurs dédiés"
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
      "Google Kubernetes Engine (CaaS)",
      "Google Workspace (SaaS)"
    ],
    "answer": 3,
    "explanation": "Google Workspace (Gmail, Docs, Sheets, Drive, Meet) est une solution SaaS prête à l'emploi entièrement gérée par Google."
  },
  {
    "id": 9,
    "domain": "D1",
    "notion": "Infrastructure mondiale (Régions, Zones, CDN)",
    "q": "Une assurance française doit héberger les données de ses assurés en France pour respecter le RGPD tout en garantissant la continuité de service si un datacenter subit une coupure électrique. Quelle architecture choisir ?",
    "options": [
      "Déployer sur une seule zone isolée dans la région europe-west9 (Paris).",
      "Répartir les instances entre une région américaine et une région asiatique.",
      "Déployer sur plusieurs zones au sein de la région europe-west9 (Paris).",
      "Héberger l'application sur un serveur physique dédié au siège social."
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
      "Déploiement sur un seul cluster interne",
      "Augmentation verticale de la RAM serveur",
      "Déploiement sur une zone unique isolée",
      "Déploiement distribué multi-régional"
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
      "En désactivant le chiffrement TLS entre les datacenters afin d'accélérer le routage.",
      "En captant le trafic au PoP le plus proche pour l'acheminer sur le réseau privé Google.",
      "En répliquant l'intégralité des bases de données directement sur le navigateur client.",
      "En acheminant les requêtes via l'Internet public jusqu'à la région d'origine."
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
      "Un comité interne d'achat de licences logicielles",
      "Une cellule de maintenance matérielle dédiée",
      "Un centre d'assistance utilisateur de niveau 1",
      "Un Cloud Center of Excellence pluridisciplinaire"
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
      "Pour concentrer tout le budget dans un investissement CAPEX initial unique.",
      "Pour livrer en continu, intégrer les retours clients et réduire le Time-to-Market.",
      "Pour figer le périmètre fonctionnel sur plusieurs années sans révision.",
      "Pour séparer strictement les équipes de développement des équipes métiers."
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
      "Le fournisseur d'accès Internet assurant la liaison réseau.",
      "L'utilisateur final lorsqu'il ouvre l'application web.",
      "Google Cloud, dans le cadre de la plateforme managée.",
      "L'administrateur système interne du client chaque mois."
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
      "Google Cloud compense 100 % de son électricité en énergie renouvelable et propose des régions bas carbone.",
      "Google Cloud met automatiquement en veille toutes les instances de production pendant la nuit locale.",
      "Google Cloud limite l'exécution des charges analytiques aux seules plages horaires à tarif réduit.",
      "Google Cloud transfère le refroidissement des serveurs sur des équipements dédiés sur site client."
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
      "L'obligation de réécrire intégralement tout le code applicatif avant tout transfert.",
      "L'impossibilité technique d'exécuter d'anciens systèmes d'exploitation sur des VM.",
      "La suppression automatique des licences logicielles existantes dès le basculement.",
      "Sous-exploiter l'élasticité et les services managés, en conservant coûts et gestion OS."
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
      "L'amortissement comptable linéaire du matériel sur site.",
      "La sauvegarde programmée sur bandes magnétiques locales.",
      "La réservation manuelle de serveurs physiques sur six semaines.",
      "L'élasticité avec mise à l'échelle automatique dynamique."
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
      "Modèle SaaS pur",
      "Externalisation totale",
      "Un Cloud hybride",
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
      "Une Zone regroupe plusieurs Points de Présence Edge sans héberger de ressources Cloud.",
      "Une Région et une Zone désignent un unique datacenter physique partagé.",
      "Une Région regroupe plusieurs Zones physiquement isolées dans une aire précise.",
      "Une Zone rassemble plusieurs Régions réparties sur différents continents."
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
      "La facturation à l'usage sans engagement pluriannuel.",
      "L'achat anticipé de serveurs physiques dédiés en salle.",
      "Le paiement d'une licence perpétuelle par cœur processeur.",
      "L'immobilisation d'un budget CAPEX fixe sur cinq années."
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
      "Le développement applicatif et la gestion des comptes utilisateurs finaux.",
      "La configuration du pare-feu applicatif et le chiffrement côté client.",
      "L'administration système des machines virtuelles et des comptes de l'OS.",
      "La sécurité physique des sites, les serveurs et le réseau sous-jacent."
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
      "Les équipes IT réduisent la maintenance matérielle pour se concentrer sur la valeur métier.",
      "Les développeurs délèguent l'ensemble de l'automatisation CI/CD à des prestataires externes.",
      "Les entreprises suppriment leurs environnements de préproduction afin d'accélérer les sorties.",
      "Les équipes IT consacrent davantage de budget au renouvellement du matériel sur site."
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
      "Cloud VPN (Virtual Private Network)",
      "Cloud HSM (Hardware Security Module)",
      "Transfer Appliance (boîtier physique)",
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
      "Compute Engine Bare Metal",
      "Google Distributed Cloud",
      "App Engine Standard"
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
      "Time-to-Market (délai de mise en marché)",
      "Vendor lock-in (enfermement propriétaire)",
      "Zero Trust (confiance zéro par défaut)",
      "Disaster Recovery (reprise après sinistre)"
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
      "La conservation réglementaire immuable sur bande.",
      "La limitation volontaire de la bande passante.",
      "Le provisionnement agile en libre-service.",
      "L'isolation physique sur serveurs dédiés."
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
      "Compute Engine",
      "App Engine"
    ],
    "answer": 3,
    "explanation": "App Engine (tout comme Cloud Run) est une plateforme PaaS permettant de déployer du code applicatif sans gérer l'infrastructure sous-jacente."
  },
  {
    "id": 28,
    "domain": "D1",
    "notion": "Transformation & Adoption Cloud",
    "q": "Pourquoi une entreprise choisit-elle souvent d'abord de migrer ses environnements de développement et de test vers le Cloud avant ses systèmes de production critiques ?",
    "options": [
      "Parce que Google Cloud facture les environnements de production au double la première année.",
      "Parce que les outils de supervision et de chiffrement exigent une validation préalable en recette.",
      "Parce qu'ils ont un usage intermittent facile à arrêter hors horaires ouvrés et un faible risque.",
      "Parce que les environnements de test fonctionnent sans authentification ni segmentation réseau."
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
      "Le SLA (Service Level Agreement)",
      "Le ROI (Return on Investment)"
    ],
    "answer": 3,
    "explanation": "Le ROI (Retour sur Investissement) évalue le gain financier net obtenu par rapport au coût investi dans le projet."
  },
  {
    "id": 30,
    "domain": "D1",
    "notion": "Modèles de déploiement (Hybride, Multicloud)",
    "q": "Quelle est la principale différence entre un Cloud privé et un Cloud public comme Google Cloud ?",
    "options": [
      "Le Cloud privé dédie l'infrastructure à une organisation, alors que le Cloud public la mutualise avec isolation.",
      "Le Cloud privé impose un modèle OPEX facturé à la seconde, contrairement au Cloud public basé sur le CAPEX.",
      "Le Cloud public interdit l'usage de clés de chiffrement gérées par le client pour des raisons de mutualisation.",
      "Le Cloud privé offre une élasticité mondiale illimitée sans investissement matériel préalable ni maintenance."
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
      "Elle associe puces TPU et GPU, réseau haut débit, logiciels ouverts et consommation flexible.",
      "Elle restreint l'inférence des modèles génératifs aux seules bases relationnelles SQL managées.",
      "Elle supprime l'obligation de chiffrer et de gouverner les jeux de données d'entraînement.",
      "Elle impose l'installation physique de baies GPU propriétaires dans le datacenter du client."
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
      "La réécriture automatique des applications internes dans un langage propriétaire Google Cloud.",
      "L'obligation d'exécuter un système d'exploitation propriétaire unique sur chaque machine virtuelle.",
      "L'exclusivité contractuelle interdisant de déployer des charges chez un autre fournisseur Cloud.",
      "L'adoption de l'open source et de standards ouverts tels que Kubernetes, TensorFlow ou Ray."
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
      "L'énergie, la climatisation, l'immobilier et la maintenance matérielle des équipes.",
      "Les frais mensuels des API d'observabilité intégrées dans le Cloud public managé.",
      "La facturation horaire des licences open source gratuites sur des postes internes.",
      "Les remises sur engagement de trois ans appliquées aux ressources Cloud managées."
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
      "Externaliser l'ensemble du pilotage budgétaire et comptable de la direction IT.",
      "Réallouer budgets et équipes de la maintenance matérielle vers des projets à valeur.",
      "Accroître les immobilisations CAPEX sur cinq ans pour sécuriser les coûts fixes.",
      "Multiplier les datacenters internes afin d'internaliser chaque couche matérielle."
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
      "SaaS (Google Workspace)",
      "Storage (Cloud Storage)",
      "PaaS (App Engine)"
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
      "IaaS (Infrastructure as a Service)",
      "On-premises (hébergement sur site)",
      "PaaS (Platform as a Service)",
      "Colocation (baies en datacenter tiers)"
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
      "La sécurité physique des accès et de la vidéosurveillance des datacenters.",
      "La maintenance des routeurs dorsaux et câbles réseau sous-marins mondiaux.",
      "Le remplacement des disques défectueux et de la mémoire dans les baies.",
      "La classification, la gouvernance des accès et le contenu des données."
    ],
    "answer": 3,
    "explanation": "Dans tous les modèles Cloud, le client reste propriétaire et responsable de ses données, de leur classification et de la gestion des droits d'accès de ses utilisateurs."
  },
  {
    "id": 190,
    "domain": "D1",
    "notion": "Responsabilité partagée",
    "q": "Dans un environnement IaaS (Compute Engine), qui est responsable de l'application des correctifs de sécurité sur le système d'exploitation invité (OS) de la machine virtuelle ?",
    "options": [
      "Exclusivement Google Cloud de façon automatique.",
      "Le fournisseur d'accès Internet gérant le transit.",
      "Le client qui administre la machine virtuelle.",
      "L'autorité de régulation nationale compétente."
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
      "Elle reste strictement identique pour toutes les couches dans chaque modèle.",
      "Elle disparaît totalement en SaaS, y compris pour les comptes et les données.",
      "Elle augmente à chaque étape, car le client contrôle davantage le matériel.",
      "Elle diminue à mesure que Google Cloud prend en charge plus de couches."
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
      "Cloud CDN sur les emplacements Edge",
      "Cloud Storage Archive sans mise en cache",
      "Une zone unique dans une région centrale",
      "Un résolveur Cloud DNS privé interne"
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
      "Le débit maximal de données transférables par seconde sur le lien.",
      "Le temps aller-retour d'un paquet entre client et destination.",
      "Le volume mensuel de trafic réseau sortant facturé par région.",
      "Le nombre de sauts DNS traversés entre deux zones distinctes."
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
      "La bande passante ne s'applique qu'aux transferts internes entre bases de données.",
      "La bande passante mesure le délai d'un paquet, et la latence la capacité du disque.",
      "La latence mesure le délai de réponse, tandis que la bande passante mesure le débit.",
      "Les deux termes désignent la même métrique de débit maximal mesurée en millisecondes."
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
      "Pour supprimer la facturation du trafic réseau inter-zones interne.",
      "Pour répartir la résidence des données entre plusieurs continents.",
      "Parce qu'une zone unique ne permet pas l'équilibrage de charge HTTPS.",
      "Pour tolérer la panne électrique ou réseau d'un datacenter isolé."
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
      "Le service DHCP attribuant les adresses locales du réseau",
      "Le système DNS géré dans Google Cloud via Cloud DNS",
      "Un équilibreur de charge Cloud Load Balancing interne",
      "Un pare-feu applicatif Cloud Armor en bordure réseau"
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
      "Une multi-région réplique les données sur une vaste aire géographique pour plus de résilience.",
      "Une multi-région désigne un cluster hybride déployé directement dans les locaux d'un client.",
      "Une multi-région s'applique uniquement aux instances de calcul Compute Engine sans stockage.",
      "Une multi-région offre un niveau de disponibilité inférieur à celui d'une zone isolée."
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
      "Architecture mono-région",
      "Modèle SaaS intégral",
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
      "Edge computing exclusif",
      "Cloud privé sur site",
      "Stratégie Multicloud",
      "Serverless mono-Cloud"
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
      "Pour limiter la dépendance fournisseur, choisir le meilleur service et unifier la gestion.",
      "Pour contourner l'absence de prise en charge des conteneurs Linux dans certains Clouds.",
      "Pour répartir obligatoirement chaque requête utilisateur sur deux réseaux distincts.",
      "Pour supprimer le besoin de définir des politiques de sécurité et de contrôle IAM."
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
      "La localisation des données dans une salle unique",
      "La réplication synchrone vers bande magnétique",
      "L'élasticité et la scalabilité automatique à la demande",
      "L'achat anticipé de serveurs physiques sur cinq ans"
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
      "La phase Tactique impose une refonte complète des applications avant toute migration.",
      "Les deux phases désignent exactement le même niveau de gouvernance organisationnelle.",
      "La phase Stratégique exclut le recours aux services managés pour garder le contrôle.",
      "La phase Tactique vise des gains rapides ciblés, tandis que la Stratégique transforme l'IT."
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
      "Learn, Lead, Scale et Secure",
      "Compute, Storage, Network et IAM",
      "IaaS, PaaS, SaaS et Serverless",
      "CAPEX, OPEX, TCO et FinOps"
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
      "Le manque de régions Google Cloud disponibles en Europe",
      "Les limites techniques de capacité d'analyse dans BigQuery",
      "L'incompatibilité matérielle des anciens réseaux internes",
      "Le manque de compétences et la résistance au changement"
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
      "Il réduit artificiellement les coûts de licences sans améliorer la vélocité.",
      "Il allonge les délais, multiplie les transferts manuels et retarde les correctifs.",
      "Il interdit la segmentation des sous-réseaux VPC et l'usage d'adresses IP privées.",
      "Il impose de basculer toutes les charges existantes vers une architecture serverless."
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
      "Exécuter les traitements batch en classe de stockage Archive pour limiter les I/O.",
      "Choisir la région offrant le plus grand bloc d'adresses IPv4 publiques disponibles.",
      "Sélectionner une région à fort taux d'énergie sans carbone dans le sélecteur.",
      "Déployer les traitements sur des serveurs internes anciens refroidis à l'air libre."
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
      "Parce que les datacenters Cloud fonctionnent sans aucun système de refroidissement actif.",
      "Grâce à un PUE très optimisé, au refroidissement piloté par IA et à l'énergie décarbonée.",
      "Parce que les machines virtuelles mutualisées consomment une énergie électrique nulle.",
      "Parce que le Cloud public supprime entièrement le recours aux disques de stockage persistants."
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
      "L'externalisation complète de la relation client vers des centres d'appels sans outils numériques.",
      "La suppression des contrôles d'authentification IAM pour fluidifier l'accès au portail assuré.",
      "Le passage d'un modèle budgétaire OPEX à un investissement CAPEX fixe sur plusieurs années.",
      "L'automatisation des tâches répétitives pour améliorer la productivité et l'expérience client."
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
      "Remplacer les disques SSD persistants par une classe de stockage Archive multi-région.",
      "Rapprocher les ressources de l'Asie via une région locale ou Cloud CDN.",
      "Désactiver le chiffrement TLS entre client et serveur pour réduire la taille des paquets.",
      "Augmenter la mémoire RAM des serveurs européens sans modifier la topologie réseau."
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
      "Tous les paquets transitent systématiquement par un point d'entrée centralisé aux États-Unis.",
      "Le trafic reste sur la dorsale privée Google jusqu'au point de présence le plus proche.",
      "Les clients finaux doivent souscrire une liaison fibre dédiée auprès d'un opérateur partenaire.",
      "La dorsale globale ne transporte que le trafic HTTP non chiffré afin de réduire la latence."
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
      "La possibilité de personnaliser finement les paramètres du noyau Linux sous-jacent.",
      "L'administration manuelle des correctifs système et de la montée en charge serveur.",
      "Un déploiement quasi immédiat sans coûts d'ingénierie ni maintenance d'infrastructure.",
      "La maîtrise complète du dimensionnement matériel des machines virtuelles dédiées."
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
      "En IaaS le client gère l'OS sur des VM ; en PaaS Google gère OS et runtime.",
      "L'IaaS est facturé uniquement au stockage, alors que le PaaS est facturé à l'heure.",
      "En IaaS Google gère le code applicatif ; en PaaS le client administre l'hyperviseur.",
      "Le PaaS s'exécute uniquement sur site interne, tandis que l'IaaS exige le Cloud public."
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
      "Uniquement la valeur résiduelle de revente des anciens serveurs physiques.",
      "Le volume brut de journaux d'audit collectés chaque jour par les équipes.",
      "La réduction du Time-to-Market, la baisse des pannes et les nouveaux revenus.",
      "La durée d'amortissement fixe sur quinze ans des locaux informatiques."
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
      "Parce qu'il garantit contractuellement un retour sur investissement positif dès trois mois.",
      "Parce que les services d'infrastructure et les bases managées restent gratuits en test.",
      "Parce que Google Cloud crédite automatiquement l'ensemble des coûts en cas d'arrêt.",
      "Parce que l'entreprise paie à l'usage réel et arrête sans matériel immobilisé."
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
      "Stockage Coldline",
      "On-premises hérité",
      "Approche Cloud-native",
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
      "Une migration intégrale sur site avec déconnexion complète du Cloud public.",
      "Un déploiement hybride reliant de manière sécurisée le datacenter à Google Cloud.",
      "La suppression des sauvegardes locales au profit d'un unique bucket régional.",
      "La réplication des archives confidentielles dans une multi-région publique."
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
      "Un serveur dédié unique hébergé localement dans les bureaux de Lyon.",
      "Un compartiment Cloud Storage Archive configuré en zone unique locale.",
      "Une architecture répartie sur plusieurs zones de la région europe-west9.",
      "Une machine virtuelle isolée dans une seule zone située aux États-Unis."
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
      "Rapprocher les utilisateurs du réseau mondial Google et servir les contenus en cache.",
      "Héberger les nœuds principaux des bases relationnelles Cloud Spanner mono-région.",
      "Remplacer l'ensemble des pare-feux internes et politiques IAM sur les postes clients.",
      "Archiver à froid les journaux d'audit et factures mensuelles sur bandes magnétiques."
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
      "Google Cloud, en tant que responsable des disques physiques et de l'infrastructure.",
      "L'éditeur du navigateur web utilisé par le visiteur pour lire le bucket.",
      "L'opérateur télécom fournissant la liaison réseau jusqu'à la région Cloud.",
      "Le client, responsable de la configuration des accès IAM et de ses données."
    ],
    "answer": 3,
    "explanation": "Google sécurise l'infrastructure Cloud, mais la bonne configuration des autorisations d'accès, des politiques IAM et des données relève de la responsabilité du client."
  },
  {
    "id": 220,
    "domain": "D1",
    "notion": "Transformation & Adoption Cloud",
    "q": "Pourquoi le partage des données entre départements (ventes, logistique, finance) est-il un moteur majeur de la transformation numérique ?",
    "options": [
      "Il supprime les silos pour offrir une vue unifiée et accélérer les décisions.",
      "Il bloque l'accès direct des employés aux données pour réduire le trafic interne.",
      "Il impose de dupliquer manuellement chaque table de données dans tous les services.",
      "Il contraint chaque direction métier à financer son propre datacenter dédié local."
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
      "En compilant le code source dans un format binaire propriétaire propre à un seul Cloud.",
      "En facilitant la portabilité des applications entre site local, Google Cloud et tiers.",
      "En figeant définitivement les versions logicielles pour éviter toute maintenance future.",
      "En supprimant les phases de tests d'intégration avant la mise en production continue."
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
      "Ils exigent une recompilation complète du modèle pour chaque nouvelle question client.",
      "Ils comprennent le langage naturel, résument le contexte et agissent sur les systèmes.",
      "Ils se limitent à des arbres de décision figés sans mémoire ni intégration d'API.",
      "Ils remplacent l'ensemble des réseaux VPC et des pare-feux périmétriques de l'entreprise."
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
      "Lorsqu'elle recherche une élasticité mondiale immédiate sans aucun investissement matériel.",
      "Lorsqu'elle souhaite exploiter des services serverless managés comme BigQuery sans serveur.",
      "Lorsqu'elle veut mutualiser des serveurs physiques avec d'autres clients pour baisser les coûts.",
      "Lorsqu'une exigence réglementaire ou matérielle impose une infrastructure dédiée sur site."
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
      "Souscrire un engagement matériel sur sept ans dans un datacenter interne.",
      "Consommer des ressources Cloud en OPEX pendant trois semaines puis les libérer.",
      "Planifier sur six mois l'extension électrique et physique de la salle machine.",
      "Acheter quarante baies de serveurs physiques en budget CAPEX fixe."
    ],
    "answer": 1,
    "explanation": "Le paiement à l'usage en OPEX permet d'absorber un pic temporaire massif sans immobiliser de capital dans du matériel devenu inutile après l'événement."
  },
  {
    "id": 225,
    "domain": "D1",
    "notion": "Transformation & Adoption Cloud",
    "q": "Pourquoi dit-on souvent que la transformation numérique est autant un changement organisationnel que technologique ?",
    "options": [
      "Parce que le passage au Cloud impose de renouveler tout le parc de postes de travail.",
      "Parce que l'exploitation des plateformes Cloud est réservée aux seules directions juridiques.",
      "Parce qu'elle exige d'aligner culture, gouvernance, collaboration métier-IT et formation.",
      "Parce qu'elle nécessite de supprimer la documentation technique au profit d'échanges oraux."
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
      "Une aire multi-régionale couvrant tout un continent.",
      "Un domaine de déploiement composé d'un ou plusieurs datacenters.",
      "Un compte de facturation regroupant plusieurs projets Cloud.",
      "Un environnement de développement isolé sur un poste local."
    ],
    "answer": 1,
    "explanation": "Une région Google Cloud est composée de plusieurs zones (généralement 3 ou plus), chaque zone étant un domaine de défaillance indépendant."
  },
  {
    "id": 227,
    "domain": "D1",
    "notion": "Responsabilité partagée",
    "q": "Dans le modèle SaaS (exemple : Google Workspace), quelle tâche relève de Google et NON du client ?",
    "options": [
      "Maintenir les serveurs, le système d'exploitation et les correctifs de la plateforme.",
      "Sensibiliser et former l'ensemble des collaborateurs aux attaques par hameçonnage.",
      "Définir quels employés et groupes disposent d'un accès à chaque dossier sensible.",
      "Configurer la politique de double authentification et le cycle de vie des comptes."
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
      "Stockage séquentiel sur bande magnétique",
      "Informatique Serverless pilotée par événements",
      "Infrastructure Bare Metal hébergée sur site",
      "Serveurs physiques dédiés en colocation tiers"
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
      "Une compatibilité limitée aux navigateurs Chrome et aux terminaux mobiles Android.",
      "L'obligation d'intégrer des emplacements publicitaires YouTube dans les applications.",
      "Une infrastructure mondiale, une sécurité native, l'IA et des pratiques SRE éprouvées.",
      "Un accès illimité et gratuit aux accélérateurs GPU pour les calculs intensifs externes."
    ],
    "answer": 2,
    "explanation": "Google Cloud met à disposition des entreprises la même infrastructure mondiale, les mêmes pratiques SRE et les mêmes innovations IA/réseau qui propulsent ses services à l'échelle planétaire."
  },
  {
    "id": 230,
    "domain": "D1",
    "notion": "Transformation & Adoption Cloud",
    "q": "Une entreprise retail décide de migrer son ERP vieillissant tel quel vers des machines virtuelles Compute Engine pour respecter une date de fermeture de datacenter dans 4 mois. Pourquoi ce choix « Lift and Shift » est-il pertinent ici ?",
    "options": [
      "Il réécrit automatiquement le progiciel monolithique en microservices serverless natifs.",
      "Il migre rapidement avec peu de changements pour tenir le délai avant modernisation.",
      "Il corrige automatiquement les anomalies de code et optimise les requêtes SQL de l'ERP.",
      "Il convertit immédiatement le progiciel sur site en service SaaS mutualisé sans licence."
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
      "À remplacer les rôles IAM et les certificats TLS entre deux sous-réseaux VPC.",
      "À conserver un point d'entrée Internet fixe qui survit aux redémarrages.",
      "À chiffrer automatiquement les flux entrants vers les bases relationnelles.",
      "À mesurer l'empreinte carbone et la latence d'une région Google Cloud."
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
      "La valeur des projets innovants manqués à cause des budgets figés en maintenance.",
      "Le montant mensuel d'électricité et de refroidissement facturé au datacenter.",
      "Le surcoût de bande passante réseau lors d'une migration massive vers le Cloud.",
      "La remise obtenue en souscrivant un engagement anticipé sur trois ans."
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
      "Une isolation réseau sans aucune interconnexion externe.",
      "Une architecture hybride reliant site interne et Cloud.",
      "Une réplication périodique sur bandes magnétiques froides.",
      "Un environnement isolé exclusivement sur postes locaux."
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
      "En réduisant les budgets de formation pour limiter les coûts initiaux.",
      "En migrant d'abord les systèmes les plus critiques sans phase pilote.",
      "En confiant toutes les décisions Cloud uniquement aux équipes techniques.",
      "En combinant sponsor exécutif, objectifs métier clairs et cellule CCoE."
    ],
    "answer": 3,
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
      "Site on-premises",
      "Réseau local LAN"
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
      "La mise à jour du noyau Linux des serveurs physiques hôtes.",
      "La maintenance des routeurs et commutateurs de la zone Cloud.",
      "Le contrôle physique d'accès aux salles serveurs du datacenter.",
      "Le code applicatif, les dépendances du conteneur et les accès IAM."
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
      "L'outil Cloud Carbon Footprint détaillant les émissions par projet et région.",
      "Un relevé estimatif annuel forfaitaire calculé selon le chiffre d'affaires.",
      "Un audit physique obligatoire réalisé sur site par le client chaque trimestre.",
      "L'effacement automatique des données peu consultées pour réduire la facture."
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
      "Parce qu'il unifie les données isolées et fournit des puces TPU et GPU à la demande.",
      "Parce que le Cloud supprime les contraintes de gouvernance et de qualité des données.",
      "Parce que l'IA générative fonctionne sans données d'entreprise lorsqu'elle est sur site.",
      "Parce que les modèles Gemini s'exécutent uniquement sur des postes clients déconnectés."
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
      "Une zone unique isolée sur un seul continent éloigné.",
      "Une classe de stockage Archive répliquée hors ligne.",
      "Plusieurs régions proches avec équilibrage global.",
      "Un cluster de calcul privé non routé sur Internet."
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
      "L'achat de vingt serveurs rack dédiés en salle.",
      "Le déploiement d'un cluster Hadoop interne sur site.",
      "Le développement sur mesure d'un serveur applicatif.",
      "Une plateforme no-code managée telle qu'AppSheet."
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
      "Elle omet maintenance, licences, énergie, refroidissement et surcapacité.",
      "Elle intègre par erreur les gains d'efficacité énergétique du Cloud.",
      "Elle compare à tort deux abonnements SaaS aux périmètres identiques.",
      "Elle surestime l'amortissement comptable des postes de travail clients."
    ],
    "answer": 0,
    "explanation": "Une comparaison équitable passe par le TCO complet, intégrant électricité, climatisation, immobilier, administration système et capacité inutilisée sur site."
  },
  {
    "id": 242,
    "domain": "D1",
    "notion": "Open source & Standards ouverts",
    "q": "Un éditeur de logiciel français développe des applications conteneurisées sur Kubernetes et veut pouvoir les vendre à des clients utilisant Google Cloud, Azure ou un datacenter privé. Pourquoi est-ce possible ?",
    "options": [
      "Parce que les fournisseurs Cloud partagent automatiquement les mêmes comptes IAM.",
      "Parce que les conteneurs Kubernetes s'exécutent sans aucun système d'exploitation.",
      "Parce que Kubernetes est un standard open source portable entre plusieurs Clouds.",
      "Parce que Google Cloud recompile chaque conteneur en code natif pour chaque Cloud."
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
      "La mutualisation des postes de développement sur site.",
      "Le provisionnement en libre-service à la demande.",
      "L'archivage réglementaire immuable sur dix années.",
      "La suppression des revues de qualité avant livraison."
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
      "Google sécurise l'infrastructure matérielle et réseau ; le client protège données et accès.",
      "Le client sécurise l'accès physique des datacenters ; Google gère les comptes utilisateurs.",
      "Les deux notions couvrent uniquement l'antivirus et le chiffrement des postes de travail.",
      "La sécurité DANS le Cloud relève exclusivement des opérateurs télécoms fournissant l'accès."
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
      "Choisir explicitement une région allemande comme europe-west3 plutôt qu'une multi-région.",
      "Activer Cloud CDN sans restriction géographique pour mettre en cache les données.",
      "Laisser l'ordonnanceur répartir aléatoirement chaque ressource par région.",
      "Sélectionner la région affichant le tarif horaire minimal sans contrainte géographique."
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
      "Remplacer les liaisons VPN et Interconnect par des transferts manuels sur disques.",
      "Allonger la durée d'amortissement matériel des serveurs physiques restés sur site.",
      "Décommissionner automatiquement tous les clusters sur site dès l'activation Cloud.",
      "Unifier gestion, déploiements et sécurité des clusters sur site et multi-Clouds."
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
      "Parce que les clients administrent eux-mêmes la supervision de leurs instances Cloud.",
      "Parce que le support remplace les canaux humains par des formulaires papier statiques.",
      "Grâce à l'analyse en temps réel et l'IA, l'entreprise anticipe besoins et incidents.",
      "Parce que les historiques clients sont archivés sur bande froide tous les cinq ans."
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
      "Des remises sur engagement d'utilisation sur un ou trois ans.",
      "La migration de disques système actifs vers la classe Archive.",
      "L'arrêt automatique des serveurs toutes les cinq minutes en production.",
      "Le financement comptant d'un bâtiment datacenter interne dédié."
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
      "L'achat de stations de travail isolées sans réseau pour chaque équipe métier.",
      "La désactivation des journaux d'audit pour simplifier les accès aux modèles IA.",
      "Une gouvernance Cloud et données unifiée, avec plateforme centrale et garde-fous.",
      "La suspension définitive de tous les projets d'automatisation dans l'entreprise."
    ],
    "answer": 2,
    "explanation": "La réussite de la transformation Cloud/IA repose sur une gouvernance centralisée, des données maîtrisées et un socle de sécurité uniforme."
  },
  {
    "id": 250,
    "domain": "D1",
    "notion": "Différenciateurs Google Cloud (AI Hypercomputer)",
    "q": "Quelle combinaison résume les cinq grands différenciateurs mis en avant par Google Cloud pour l'entreprise ?",
    "options": [
      "IA avancée, données unifiées, ouverture multicloud, sécurité native et réseau durable.",
      "Facturation annuelle forfaitaire, stockage mono-zone et support uniquement anglophone.",
      "Matériel propriétaire fermé, API restreintes et exploitation réservée au modèle sur site.",
      "Engagement matériel sur dix ans, modèle VM unique et absence de standards ouverts."
    ],
    "answer": 0,
    "explanation": "Google Cloud se différencie par son avance en IA/données, son ouverture (open source/multicloud), sa sécurité dès la conception et son infrastructure mondiale performante et décarbonée."
  }
];
