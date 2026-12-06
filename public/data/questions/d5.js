/**
 * Domaine 5 — Confiance et sécurité avec Google Cloud
 *
 * Pour ajouter ou modifier une question, éditez simplement un objet ci-dessous :
 * - id          : identifiant numérique unique
 * - domain      : "D5"
 * - notion      : thème pédagogique (utilisé dans le suivi prof)
 * - q           : énoncé de la question
 * - options     : tableau de 4 propositions [A, B, C, D]
 * - answer      : index de la bonne réponse (0 = A, 1 = B, 2 = C, 3 = D)
 * - explanation : explication affichée lors de la correction
 */
window.QUESTION_BANK_FILES.D5 = [
  {
    "id": 121,
    "domain": "D5",
    "notion": "IAM, Identités & Hiérarchie",
    "q": "Quel principe fondamental de cybersécurité consiste à n'accorder à chaque utilisateur ou compte de service que les autorisations strictement nécessaires à l'accomplissement de sa tâche ?",
    "options": [
      "L'attribution systématique du rôle Propriétaire (Owner) à tous les développeurs.",
      "Le principe du moindre privilège (Principle of Least Privilege).",
      "La désactivation de l'authentification multifacteur.",
      "Le partage d'un compte administrateur unique pour toute l'équipe."
    ],
    "answer": 1,
    "explanation": "Le principe du moindre privilège limite la surface d'attaque et l'impact d'une compromission de compte en restreignant les droits IAM au strict minimum."
  },
  {
    "id": 122,
    "domain": "D5",
    "notion": "IAM, Identités & Hiérarchie",
    "q": "Dans la hiérarchie des ressources Google Cloud (Organisation → Dossiers → Projets → Ressources), comment s'appliquent les stratégies IAM ?",
    "options": [
      "Les autorisations accordées à un niveau supérieur sont héritées par tous les niveaux inférieurs.",
      "La hiérarchie ne s'applique qu'aux fichiers Google Docs.",
      "Les règles d'un projet écrasent toutes les restrictions de l'Organisation.",
      "Chaque ressource est totalement isolée et n'hérite d'aucune règle."
    ],
    "answer": 0,
    "explanation": "Les politiques IAM descendent par héritage de l'Organisation vers les Dossiers, les Projets et les Ressources individuelles."
  },
  {
    "id": 123,
    "domain": "D5",
    "notion": "IAM, Identités & Hiérarchie",
    "q": "Une entreprise européenne veut s'assurer qu'aucun employé ne puisse créer de machines virtuelles ou de buckets en dehors des régions situées dans l'Union européenne. Quel mécanisme Google Cloud utiliser ?",
    "options": [
      "Un simple message de rappel par e-mail chaque lundi.",
      "Une contrainte de stratégie d'administration (Organization Policy Service) limitant les emplacements de ressources.",
      "Cloud CDN",
      "Memorystore"
    ],
    "answer": 1,
    "explanation": "Organization Policy Service permet d'imposer des garde-fous techniques globaux à l'échelle de l'entreprise, comme la restriction géographique des régions autorisées."
  },
  {
    "id": 124,
    "domain": "D5",
    "notion": "Sécurité réseau & Zero Trust (Cloud Armor, IAP)",
    "q": "Une application web publique hébergée sur Google Cloud subit des attaques par déni de service distribué (DDoS) et des tentatives d'injection SQL (SQLi). Quel service de sécurité agit comme pare-feu applicatif (WAF) en périphérie ?",
    "options": [
      "Cloud VPN",
      "Filestore",
      "Cloud Armor",
      "Cloud Scheduler"
    ],
    "answer": 2,
    "explanation": "Cloud Armor protège les applications et sites web contre les attaques DDoS et les menaces applicatives OWASP (SQLi, XSS) dès la périphérie du réseau mondial Google."
  },
  {
    "id": 125,
    "domain": "D5",
    "notion": "Chiffrement & Secrets (KMS, CMEK, Secret Manager)",
    "q": "Une banque souhaite utiliser ses propres clés de chiffrement sur Google Cloud tout en gardant le contrôle total sur leur création, leur rotation et leur révocation dans un service managé. Quelle option choisir ?",
    "options": [
      "L'envoi des clés en clair par e-mail.",
      "Le chiffrement par défaut sans accès aux clés.",
      "CMEK (Customer-Managed Encryption Keys) via Cloud KMS.",
      "La désactivation du chiffrement au repos."
    ],
    "answer": 2,
    "explanation": "Avec CMEK dans Cloud KMS (Key Management Service), le client crée et administre ses propres clés cryptographiques utilisées par les services Google Cloud."
  },
  {
    "id": 126,
    "domain": "D5",
    "notion": "Chiffrement & Secrets (KMS, CMEK, Secret Manager)",
    "q": "Une entreprise de défense exige que ses clés de chiffrement soient générées dans son propre datacenter et fournies à chaque requête API sans jamais être stockées sur les disques de Google. Quelle option correspond à ce besoin ?",
    "options": [
      "Cloud CDN",
      "Public Access Prevention",
      "CSEK (Customer-Supplied Encryption Keys)",
      "Google-managed encryption keys"
    ],
    "answer": 2,
    "explanation": "Avec CSEK, le client gère ses clés hors de Google Cloud et les transmet à chaque opération ; Google les utilise uniquement en mémoire volatile sans jamais les conserver."
  },
  {
    "id": 127,
    "domain": "D5",
    "notion": "Chiffrement & Secrets (KMS, CMEK, Secret Manager)",
    "q": "Où un développeur doit-il stocker en toute sécurité des mots de passe de base de données, des clés d'API tierces et des certificats afin d'éviter de les écrire en dur dans son code source ?",
    "options": [
      "Cloud DNS",
      "Secret Manager",
      "Un fichier texte public sur Cloud Storage",
      "Un commentaire dans le code GitHub"
    ],
    "answer": 1,
    "explanation": "Secret Manager offre un coffre-fort centralisé, chiffré et audité pour stocker, versionner et contrôler l'accès aux secrets applicatifs via IAM."
  },
  {
    "id": 128,
    "domain": "D5",
    "notion": "Sécurité réseau & Zero Trust (Cloud Armor, IAP)",
    "q": "Une entreprise veut permettre à ses télétravailleurs d'accéder en toute sécurité à des applications web internes hébergées sur Google Cloud sans installer de client VPN traditionnel, en vérifiant l'identité et l'état de sécurité de leur appareil. Quelle solution Zero Trust utiliser ?",
    "options": [
      "Transfer Appliance",
      "Cloud NAT",
      "Identity-Aware Proxy (IAP) / Chrome Enterprise Premium (BeyondCorp)",
      "Ouvrir le port SSH 22 à tout Internet (0.0.0.0/0)"
    ],
    "answer": 2,
    "explanation": "Identity-Aware Proxy (IAP) implémente le modèle Zero Trust (BeyondCorp) en contrôlant l'accès aux applications selon l'identité et le contexte plutôt que l'appartenance au réseau interne."
  },
  {
    "id": 129,
    "domain": "D5",
    "notion": "Détection, Audit & Protection (SCC, DLP, Audit Logs)",
    "q": "Un responsable sécurité souhaite disposer d'un tableau de bord centralisé détectant automatiquement les mauvaises configurations (ex: bucket Cloud Storage rendu public par erreur), les vulnérabilités et les menaces actives. Quel service utiliser ?",
    "options": [
      "Security Command Center (SCC)",
      "Cloud Build",
      "Looker Studio",
      "Cloud Filestore"
    ],
    "answer": 0,
    "explanation": "Security Command Center (SCC) est la plateforme centralisée de gestion de la posture de sécurité (CSPM) et de détection des menaces sur Google Cloud."
  },
  {
    "id": 130,
    "domain": "D5",
    "notion": "Détection, Audit & Protection (SCC, DLP, Audit Logs)",
    "q": "Avant de partager un jeu de données clients avec une équipe d'analystes, une entreprise doit détecter et masquer automatiquement les numéros de cartes bancaires et numéros de sécurité sociale (PII). Quel service Google Cloud utiliser ?",
    "options": [
      "Cloud Spanner",
      "Cloud Interconnect",
      "Cloud Armor",
      "Sensitive Data Protection (Cloud DLP)"
    ],
    "answer": 3,
    "explanation": "Sensitive Data Protection (anciennement Cloud DLP) découvre, classifie et anonymise/masque automatiquement les données sensibles et personnelles (PII)."
  },
  {
    "id": 131,
    "domain": "D5",
    "notion": "Chiffrement & Secrets (KMS, CMEK, Secret Manager)",
    "q": "Une institution financière traite des données ultra-sensibles et exige qu'elles restent chiffrées non seulement au repos et en transit, mais également pendant leur traitement actif dans la mémoire vive (RAM) du processeur. Quelle technologie Google Cloud répond à ce besoin ?",
    "options": [
      "Confidential Computing",
      "Cloud Storage Nearline",
      "Cloud CDN",
      "Cloud Scheduler"
    ],
    "answer": 0,
    "explanation": "Confidential Computing chiffre les données en cours d'utilisation directement au sein d'enclaves matérielles sécurisées du processeur."
  },
  {
    "id": 132,
    "domain": "D5",
    "notion": "Chiffrement & Secrets (KMS, CMEK, Secret Manager)",
    "q": "Comment Google Cloud protège-t-il les données clients par défaut sans configuration manuelle de la part de l'utilisateur ?",
    "options": [
      "Seuls les fichiers de moins de 1 Mo sont chiffrés.",
      "Les données sont stockées en clair jusqu'à ce que le client achète une option payante.",
      "Le chiffrement n'est activé que pendant les heures ouvrées.",
      "Toutes les données clients sont chiffrées par défaut au repos (AES-256) et en transit (TLS)."
    ],
    "answer": 3,
    "explanation": "Google Cloud chiffre systématiquement et automatiquement toutes les données au repos et en transit par défaut."
  },
  {
    "id": 133,
    "domain": "D5",
    "notion": "IAM, Identités & Hiérarchie",
    "q": "Une entreprise utilise déjà Microsoft Entra ID (Active Directory) pour gérer les comptes de ses collaborateurs et souhaite qu'ils se connectent à Google Cloud avec leurs identifiants existants (SSO). Quel service permet cette fédération d'identité ?",
    "options": [
      "Cloud Identity (avec fédération SSO)",
      "BigQuery Omni",
      "Cloud NAT",
      "Cloud Armor"
    ],
    "answer": 0,
    "explanation": "Cloud Identity gère les identités utilisateurs et permet de fédérer un fournisseur d'identité (IdP) externe pour offrir l'authentification unique (SSO)."
  },
  {
    "id": 134,
    "domain": "D5",
    "notion": "Conformité, Souveraineté & Gouvernance",
    "q": "Où un auditeur de conformité peut-il télécharger les rapports d'audit indépendants de Google Cloud (ISO 27001, SOC 2, PCI-DSS) pour prouver la conformité de l'infrastructure sous-jacente ?",
    "options": [
      "Artifact Registry",
      "Cloud Shell",
      "Cloud DNS",
      "Compliance Reports Manager"
    ],
    "answer": 3,
    "explanation": "Compliance Reports Manager donne accès à la demande aux certifications, rapports d'audit tiers et attestations de conformité de Google Cloud."
  },
  {
    "id": 135,
    "domain": "D5",
    "notion": "Conformité, Souveraineté & Gouvernance",
    "q": "Quels sont les trois piliers classiques de la sécurité de l'information désignés par l'acronyme CIA ?",
    "options": [
      "Confidentialité, Intégrité, Disponibilité (Confidentiality, Integrity, Availability).",
      "Coût, Innovation, Agilité.",
      "Conteneurs, Instances, API.",
      "Calcul, Infrastructure, Automatisation."
    ],
    "answer": 0,
    "explanation": "La triade CIA (Confidentialité, Intégrité, Disponibilité) constitue le socle de toute politique de sécurité des systèmes d'information."
  },
  {
    "id": 136,
    "domain": "D5",
    "notion": "Détection, Audit & Protection (SCC, DLP, Audit Logs)",
    "q": "Une entreprise veut enregistrer de manière infalsifiable qui a modifié les permissions IAM ou accédé à des données sensibles dans ses projets Google Cloud. Quelle fonctionnalité doit-elle consulter ?",
    "options": [
      "Cloud CDN",
      "Cloud Audit Logs",
      "Google Meet",
      "Cloud Scheduler"
    ],
    "answer": 1,
    "explanation": "Cloud Audit Logs conserve les journaux d'activité d'administration et d'accès aux données afin d'assurer la traçabilité et l'auditabilité."
  },
  {
    "id": 137,
    "domain": "D5",
    "notion": "IAM, Identités & Hiérarchie",
    "q": "Quelle est la meilleure pratique pour qu'une application exécutée sur Compute Engine accède de manière sécurisée à un bucket Cloud Storage ?",
    "options": [
      "Intégrer le mot de passe d'un administrateur humain dans le code de l'application.",
      "Attribuer un compte de service (Service Account) dédié à la VM avec uniquement le rôle IAM nécessaire, sans télécharger de clé JSON statique.",
      "Rendre le bucket Cloud Storage public sur Internet.",
      "Partager une clé API par messagerie instantanée."
    ],
    "answer": 1,
    "explanation": "Les comptes de service attachés aux ressources permettent une authentification automatique et sécurisée sans gestion de clés statiques exposées."
  },
  {
    "id": 138,
    "domain": "D5",
    "notion": "IAM, Identités & Hiérarchie",
    "q": "Quelle mesure simple et efficace réduit drastiquement le risque de piratage des comptes administrateurs Google Cloud ?",
    "options": [
      "Autoriser les connexions sans mot de passe.",
      "Utiliser le même mot de passe court pour tous les administrateurs.",
      "Rendre obligatoire l'authentification multifacteur (MFA / validation en deux étapes).",
      "Désactiver les journaux d'audit."
    ],
    "answer": 2,
    "explanation": "L'authentification multifacteur (MFA / 2SV), notamment via clé de sécurité physique, bloque la quasi-totalité des attaques par vol de mot de passe ou hameçonnage."
  },
  {
    "id": 139,
    "domain": "D5",
    "notion": "Sécurité réseau & Zero Trust (Cloud Armor, IAP)",
    "q": "Dans le modèle Zero Trust de Google, sur quel principe repose chaque demande d'accès à une ressource ?",
    "options": [
      "Faire confiance automatiquement à tout appareil connecté au réseau Wi-Fi du bureau.",
      "Bloquer définitivement tout accès depuis l'extérieur.",
      "Autoriser tous les accès internes sans authentification.",
      "« Ne jamais faire confiance, toujours vérifier » : l'accès dépend de l'identité vérifiée, du contexte et de l'état de l'appareil, jamais de la seule localisation réseau."
    ],
    "answer": 3,
    "explanation": "L'architecture Zero Trust élimine le périmètre de confiance implicite : chaque requête est authentifiée, autorisée et chiffrée."
  },
  {
    "id": 140,
    "domain": "D5",
    "notion": "Conformité, Souveraineté & Gouvernance",
    "q": "Une entreprise européenne soumise à des exigences strictes de souveraineté numérique veut contrôler précisément l'emplacement de ses données, limiter l'accès du personnel support de Google et gérer ses clés hors de Google Cloud. Quelle offre répond à ce besoin ?",
    "options": [
      "Cloud Build",
      "Assured Workloads / Sovereign Controls",
      "Cloud Storage Standard public",
      "Looker Studio"
    ],
    "answer": 1,
    "explanation": "Assured Workloads permet d'appliquer des contrôles techniques de résidence des données, de souveraineté et de conformité réglementaire."
  },
  {
    "id": 141,
    "domain": "D5",
    "notion": "Conformité, Souveraineté & Gouvernance",
    "q": "Quel service permet à un administrateur Google Cloud de visualiser et d'approuver ou refuser explicitement toute demande d'accès exceptionnel d'un ingénieur support Google aux données du client ?",
    "options": [
      "Access Approval (avec Access Transparency)",
      "Cloud Armor",
      "Cloud CDN",
      "Cloud NAT"
    ],
    "answer": 0,
    "explanation": "Access Transparency journalise les actions du support Google, et Access Approval exige l'approbation cryptographique explicite du client avant tout accès."
  },
  {
    "id": 142,
    "domain": "D5",
    "notion": "IAM, Identités & Hiérarchie",
    "q": "Pourquoi est-il déconseillé d'utiliser les rôles IAM « Primitifs » (Owner, Editor, Viewer) en environnement de production ?",
    "options": [
      "Parce qu'ils expirent automatiquement au bout de 5 minutes.",
      "Parce qu'ils ne permettent jamais d'accéder à la console Google Cloud.",
      "Parce qu'ils sont payants à la minute.",
      "Parce qu'ils accordent des permissions très larges sur l'ensemble du projet, violant le principe du moindre privilège ; il faut préférer les rôles prédéfinis ou personnalisés."
    ],
    "answer": 3,
    "explanation": "Les rôles prédéfinis (ex: Storage Object Viewer) offrent une granularité fine par service, contrairement aux rôles primitifs trop permissifs."
  },
  {
    "id": 143,
    "domain": "D5",
    "notion": "Sécurité réseau & Zero Trust (Cloud Armor, IAP)",
    "q": "Une entreprise veut bloquer automatiquement toute tentative de rendre publics des buckets Cloud Storage dans l'ensemble de ses projets. Quelle fonctionnalité activer ?",
    "options": [
      "Public Access Prevention (prévention de l'accès public)",
      "Cloud VPN",
      "BigQuery Omni",
      "Cloud Scheduler"
    ],
    "answer": 0,
    "explanation": "Public Access Prevention empêche toute attribution d'accès anonyme (`allUsers` ou `allAuthenticatedUsers`) sur les buckets Cloud Storage."
  },
  {
    "id": 144,
    "domain": "D5",
    "notion": "Chiffrement & Secrets (KMS, CMEK, Secret Manager)",
    "q": "Quel service matériel de Google Cloud permet de stocker et manipuler des clés cryptographiques dans un module matériel dédié certifié FIPS 140-2 niveau 3 ?",
    "options": [
      "Cloud HSM",
      "Cloud Router",
      "Persistent Disk HDD",
      "Transfer Appliance"
    ],
    "answer": 0,
    "explanation": "Cloud HSM est le service de module de sécurité matériel hébergé intégré à Cloud KMS pour les exigences cryptographiques les plus strictes."
  },
  {
    "id": 145,
    "domain": "D5",
    "notion": "Sécurité réseau & Zero Trust (Cloud Armor, IAP)",
    "q": "Comment un pare-feu VPC (VPC Firewall) protège-t-il les machines virtuelles Google Cloud ?",
    "options": [
      "En traduisant les requêtes SQL en Python.",
      "En sauvegardant les disques durs chaque nuit.",
      "En filtrant le trafic réseau entrant et sortant selon les adresses IP, les ports, les protocoles et les tags réseau.",
      "En chiffrant les fichiers PDF sur Google Drive."
    ],
    "answer": 2,
    "explanation": "Les règles de pare-feu VPC contrôlent finement quels flux réseau sont autorisés ou bloqués vers et depuis les instances."
  },
  {
    "id": 146,
    "domain": "D5",
    "notion": "Détection, Audit & Protection (SCC, DLP, Audit Logs)",
    "q": "Une application doit analyser les images téléversées par les utilisateurs et flouter automatiquement les visages et plaques d'immatriculation avant archivage. Quel service combine détection et masquage de données sensibles ?",
    "options": [
      "Cloud DNS",
      "Sensitive Data Protection (Cloud DLP)",
      "Cloud Spanner",
      "Cloud Build"
    ],
    "answer": 1,
    "explanation": "Sensitive Data Protection peut inspecter et masquer des informations sensibles aussi bien dans du texte structuré que dans des images."
  },
  {
    "id": 147,
    "domain": "D5",
    "notion": "Conformité, Souveraineté & Gouvernance",
    "q": "Quelle norme internationale s'applique obligatoirement à toute entreprise qui stocke, traite ou transmet des données de titulaires de cartes bancaires ?",
    "options": [
      "JSON",
      "PCI-DSS (Payment Card Industry Data Security Standard)",
      "HTML5",
      "POSIX"
    ],
    "answer": 1,
    "explanation": "PCI-DSS est le standard mondial de sécurité régissant la protection des données de cartes de paiement."
  },
  {
    "id": 148,
    "domain": "D5",
    "notion": "Détection, Audit & Protection (SCC, DLP, Audit Logs)",
    "q": "En cas de découverte d'une vulnérabilité critique dans une image de conteneur avant sa mise en production, quel service intégré à Artifact Registry alerte l'équipe ?",
    "options": [
      "Looker",
      "Artifact Analysis (analyse des vulnérabilités)",
      "Cloud CDN",
      "Cloud NAT"
    ],
    "answer": 1,
    "explanation": "Artifact Analysis scanne automatiquement les images de conteneurs dans Artifact Registry pour détecter les failles connues (CVE)."
  },
  {
    "id": 149,
    "domain": "D5",
    "notion": "Détection, Audit & Protection (SCC, DLP, Audit Logs)",
    "q": "Une entreprise veut empêcher le déploiement sur son cluster GKE de toute image de conteneur qui n'a pas été signée cryptographiquement par sa chaîne CI/CD de confiance. Quel service utiliser ?",
    "options": [
      "Binary Authorization",
      "Cloud Translation API",
      "Memorystore",
      "Cloud Scheduler"
    ],
    "answer": 0,
    "explanation": "Binary Authorization impose une vérification cryptographique au moment du déploiement afin que seules des images approuvées s'exécutent sur GKE ou Cloud Run."
  },
  {
    "id": 150,
    "domain": "D5",
    "notion": "Conformité, Souveraineté & Gouvernance",
    "q": "Quel est l'engagement fondamental de Google Cloud concernant la propriété des données clients ?",
    "options": [
      "Le client reste l'unique propriétaire de ses données ; Google ne les vend pas et ne les utilise pas à des fins publicitaires.",
      "Les données deviennent publiques après 12 mois.",
      "Google devient copropriétaire des bases de données hébergées.",
      "Seules les données chiffrées par CSEK appartiennent au client."
    ],
    "answer": 0,
    "explanation": "Dans les engagements de confidentialité Google Cloud, le client conserve l'entière propriété intellectuelle et juridique de ses données."
  }
];
