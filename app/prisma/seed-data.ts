import { Role, MilestoneStatus } from "@prisma/client";

/**
 * Projet singleton de référence pour l'année universitaire IMT 2026-2027.
 */
export const SEED_PROJECT = {
  id: "00000000-0000-0000-0000-000000000001",
  name: "Projet Ouvert IMT 2026-2027",
  description: "Projet d'ingénierie d'ouverture IMT Nord Europe - Promotion CI1 2026-2027",
  totalBudget: 3183.0, // Cumul initial des enveloppes (APICIL 2997€ + BDE 116€ + Fablab 70€)
  startDate: new Date("2026-09-14T08:00:00.000Z"),
  endDate: new Date("2027-05-11T18:00:00.000Z"),
};

/**
 * Liste des 6 utilisateurs officiels du projet avec leurs rôles respectifs.
 */
export const SEED_USERS = [
  { name: "Etienne PICARD", email: "etienne.picard@etu.imt-nord-europe.fr", role: Role.ADMIN },
  { name: "Liam BEAN", email: "liam.bean@etu.imt-nord-europe.fr", role: Role.ADMIN },
  { name: "Hugo RAMPAZZO", email: "hugo.rampazzo@etu.imt-nord-europe.fr", role: Role.MEMBER },
  { name: "Milane FARGUES", email: "milane.fargues@etu.imt-nord-europe.fr", role: Role.MEMBER },
  { name: "Solal BENQADI", email: "solal.benqadi@etu.imt-nord-europe.fr", role: Role.MEMBER },
  { name: "Peter BATLLO", email: "peter.batllo@etu.imt-nord-europe.fr", role: Role.MEMBER },
];

/**
 * Planning détaillé du projet issu du Gantt Excel.
 */
export const SEED_MILESTONES = [
  { name:"JALONS ET LIVRABLES", category:"JALONS ET LIVRABLES", description:"Jalons et livrables du projet", startDate:new Date("2026-11-16T00:00:00Z"), endDate:new Date("2027-05-11T00:00:00Z"), progress:0.1333333333, color:"#475569", status:MilestoneStatus.IN_PROGRESS, isPreloaded:true, isGroup:true, sortOrder:0 },
  { name:"Cahier des charges", category:"JALONS ET LIVRABLES", description:"Cahier des charges", startDate:new Date("2026-11-16T00:00:00Z"), endDate:new Date("2026-11-27T00:00:00Z"), progress:1, color:"#10b981", status:MilestoneStatus.ACHIEVED, isPreloaded:true, isGroup:false, sortOrder:1 },
  { name:"Petcha kutcha", category:"JALONS ET LIVRABLES", description:"Présentation Petcha kutcha", startDate:new Date("2026-11-24T00:00:00Z"), endDate:new Date("2026-12-04T00:00:00Z"), progress:0, color:"#6366f1", status:MilestoneStatus.UPCOMING, isPreloaded:true, isGroup:false, sortOrder:2 },
  { name:"Audit (oral intervenant extérieur) – réalisation présentation", category:"JALONS ET LIVRABLES", assignee:"Équipe projet", description:"Réalisation de la présentation pour l'audit", startDate:new Date("2027-01-01T00:00:00Z"), endDate:new Date("2027-01-10T00:00:00Z"), progress:0, color:"#ef4444", status:MilestoneStatus.UPCOMING, isPreloaded:true, isGroup:false, sortOrder:3 },
  { name:"Audit (oral intervenant extérieur) – passage", category:"JALONS ET LIVRABLES", description:"Passage de l'audit oral", startDate:new Date("2027-01-11T00:00:00Z"), endDate:new Date("2027-01-11T00:00:00Z"), progress:0, color:"#ef4444", status:MilestoneStatus.UPCOMING, isPreloaded:true, isGroup:false, sortOrder:4 },
  { name:"Rapport final", category:"JALONS ET LIVRABLES", description:"Rapport final du projet", startDate:new Date("2027-04-09T00:00:00Z"), endDate:new Date("2027-04-20T00:00:00Z"), progress:0, color:"#ec4899", status:MilestoneStatus.UPCOMING, isPreloaded:true, isGroup:false, sortOrder:5 },
  { name:"Poster projet ouvert", category:"JALONS ET LIVRABLES", description:"Réalisation du poster", startDate:new Date("2027-04-09T00:00:00Z"), endDate:new Date("2027-04-20T00:00:00Z"), progress:0, color:"#ec4899", status:MilestoneStatus.UPCOMING, isPreloaded:true, isGroup:false, sortOrder:6 },
  { name:"Soutenance – réalisation présentation", category:"JALONS ET LIVRABLES", description:"Réalisation de la présentation de soutenance", startDate:new Date("2027-04-16T00:00:00Z"), endDate:new Date("2027-04-27T00:00:00Z"), progress:0, color:"#10b981", status:MilestoneStatus.UPCOMING, isPreloaded:true, isGroup:false, sortOrder:7 },
  { name:"Soutenance – passage", category:"JALONS ET LIVRABLES", description:"Passage de la soutenance", startDate:new Date("2027-05-04T00:00:00Z"), endDate:new Date("2027-05-04T00:00:00Z"), progress:0, color:"#10b981", status:MilestoneStatus.UPCOMING, isPreloaded:true, isGroup:false, sortOrder:8 },
  { name:"Vidéo trophée inter-projet", category:"JALONS ET LIVRABLES", description:"Réalisation de la vidéo pour le trophée inter-projet", startDate:new Date("2027-04-23T00:00:00Z"), endDate:new Date("2027-05-11T00:00:00Z"), progress:0, color:"#f59e0b", status:MilestoneStatus.UPCOMING, isPreloaded:true, isGroup:false, sortOrder:9 },

  { name:"ASSEMBLAGE", category:"ASSEMBLAGE", description:"Assemblage du voilier", startDate:new Date("2026-11-27T00:00:00Z"), endDate:new Date("2027-03-16T00:00:00Z"), progress:0, color:"#475569", status:MilestoneStatus.UPCOMING, isPreloaded:true, isGroup:true, sortOrder:10 },
  { name:"Foils", category:"ASSEMBLAGE", assignee:"Etienne + Hugo", description:"Fabrication et montage des foils", startDate:new Date("2026-11-27T00:00:00Z"), endDate:new Date("2026-12-08T00:00:00Z"), progress:0, color:"#3b82f6", status:MilestoneStatus.UPCOMING, isPreloaded:true, isGroup:false, sortOrder:11 },
  { name:"Système de safrans", category:"ASSEMBLAGE", assignee:"Solal + Peter", description:"Conception et assemblage du système de safrans", startDate:new Date("2027-01-08T00:00:00Z"), endDate:new Date("2027-01-26T00:00:00Z"), progress:0, color:"#3b82f6", status:MilestoneStatus.UPCOMING, isPreloaded:true, isGroup:false, sortOrder:12 },
  { name:"Partie centrale et quille", category:"ASSEMBLAGE", assignee:"Etienne + Hugo", description:"Montage de la partie centrale et de la quille", startDate:new Date("2026-12-11T00:00:00Z"), endDate:new Date("2027-01-05T00:00:00Z"), progress:0, color:"#3b82f6", status:MilestoneStatus.UPCOMING, isPreloaded:true, isGroup:false, sortOrder:13 },
  { name:"Tableau arrière, support électronique", category:"ASSEMBLAGE", assignee:"Liam + Milane", description:"Fabrication du tableau arrière et du support électronique", startDate:new Date("2026-11-27T00:00:00Z"), endDate:new Date("2027-01-05T00:00:00Z"), progress:0, color:"#3b82f6", status:MilestoneStatus.UPCOMING, isPreloaded:true, isGroup:false, sortOrder:14 },
  { name:"Trappes", category:"ASSEMBLAGE", assignee:"Etienne + Hugo", description:"Fabrication et pose des trappes", startDate:new Date("2027-01-08T00:00:00Z"), endDate:new Date("2027-01-13T00:00:00Z"), progress:0, color:"#3b82f6", status:MilestoneStatus.UPCOMING, isPreloaded:true, isGroup:false, sortOrder:15 },
  { name:"Pont", category:"ASSEMBLAGE", assignee:"Etienne + Hugo", description:"Réalisation du pont", startDate:new Date("2027-01-15T00:00:00Z"), endDate:new Date("2027-02-09T00:00:00Z"), progress:0, color:"#3b82f6", status:MilestoneStatus.UPCOMING, isPreloaded:true, isGroup:false, sortOrder:16 },
  { name:"Finition", category:"ASSEMBLAGE", assignee:"Liam + Milane", description:"Finitions de l'assemblage", startDate:new Date("2027-02-12T00:00:00Z"), endDate:new Date("2027-03-16T00:00:00Z"), progress:0, color:"#3b82f6", status:MilestoneStatus.UPCOMING, isPreloaded:true, isGroup:false, sortOrder:17 },

  { name:"ÉLECTRONIQUE", category:"ÉLECTRONIQUE", description:"Électronique du voilier", startDate:new Date("2026-12-01T00:00:00Z"), endDate:new Date("2027-02-09T00:00:00Z"), progress:0, color:"#475569", status:MilestoneStatus.UPCOMING, isPreloaded:true, isGroup:true, sortOrder:18 },
  { name:"Programmation", category:"ÉLECTRONIQUE", assignee:"Solal", description:"Programmation du système électronique", startDate:new Date("2026-12-01T00:00:00Z"), endDate:new Date("2027-01-04T00:00:00Z"), progress:0, color:"#8b5cf6", status:MilestoneStatus.UPCOMING, isPreloaded:true, isGroup:false, sortOrder:19 },
  { name:"Essais hors bateau", category:"ÉLECTRONIQUE", assignee:"Solal", description:"Essais électroniques hors bateau", startDate:new Date("2027-01-05T00:00:00Z"), endDate:new Date("2027-01-11T00:00:00Z"), progress:0, color:"#8b5cf6", status:MilestoneStatus.UPCOMING, isPreloaded:true, isGroup:false, sortOrder:20 },
  { name:"Installation des composants", category:"ÉLECTRONIQUE", assignee:"Solal + Peter", description:"Installation des composants électroniques", startDate:new Date("2027-01-12T00:00:00Z"), endDate:new Date("2027-01-19T00:00:00Z"), progress:0, color:"#8b5cf6", status:MilestoneStatus.UPCOMING, isPreloaded:true, isGroup:false, sortOrder:21 },
  { name:"Électronique safran", category:"ÉLECTRONIQUE", assignee:"Solal + Peter", description:"Électronique dédiée au safran", startDate:new Date("2027-01-22T00:00:00Z"), endDate:new Date("2027-02-02T00:00:00Z"), progress:0, color:"#8b5cf6", status:MilestoneStatus.UPCOMING, isPreloaded:true, isGroup:false, sortOrder:22 },
  { name:"Électronique voiles", category:"ÉLECTRONIQUE", assignee:"Solal + Peter", description:"Électronique dédiée aux voiles", startDate:new Date("2027-02-05T00:00:00Z"), endDate:new Date("2027-02-09T00:00:00Z"), progress:0, color:"#8b5cf6", status:MilestoneStatus.UPCOMING, isPreloaded:true, isGroup:false, sortOrder:23 },

  { name:"ESTHÉTIQUE", category:"ESTHÉTIQUE", description:"Esthétique du voilier", startDate:new Date("2026-11-25T00:00:00Z"), endDate:new Date("2027-04-08T00:00:00Z"), progress:0, color:"#475569", status:MilestoneStatus.UPCOMING, isPreloaded:true, isGroup:true, sortOrder:24 },
  { name:"Voiles", category:"ESTHÉTIQUE", assignee:"Liam (FabLab)", description:"Voiles", remarks:"Voir avec le FabLab pour autocollants ou autres possibilités", startDate:new Date("2026-11-25T00:00:00Z"), endDate:new Date("2026-12-04T00:00:00Z"), progress:0, color:"#f97316", status:MilestoneStatus.UPCOMING, isPreloaded:true, isGroup:false, sortOrder:25 },
  { name:"Analyse sous-traitants et budget (résine)", category:"ESTHÉTIQUE", assignee:"Milane", description:"Analyse des sous-traitants et du budget résine", remarks:"Voir avec M. Hullot pour son contact ou trouver d'autres possibilités (carrossier) / Faire les devis / Voir si possibilité de le faire soi-même / Stratiform collab IMT (tout faire ou juste 1ère étape avant la peinture finale à faire à Lahure)", startDate:new Date("2026-11-25T00:00:00Z"), endDate:new Date("2027-01-06T00:00:00Z"), progress:0, color:"#f97316", status:MilestoneStatus.UPCOMING, isPreloaded:true, isGroup:false, sortOrder:26 },
  { name:"Peinture", category:"ESTHÉTIQUE", assignee:"Liam + Milane", description:"Peinture du voilier", remarks:"Dépend du sous-traitant pour la date et le temps", startDate:new Date("2027-01-10T00:00:00Z"), endDate:new Date("2027-04-08T00:00:00Z"), progress:0, color:"#f97316", status:MilestoneStatus.UPCOMING, isPreloaded:true, isGroup:false, sortOrder:27 },

  { name:"PRÉPARATION ENVOI", category:"PRÉPARATION ENVOI", description:"Préparation de l'envoi du voilier", startDate:new Date("2027-01-05T00:00:00Z"), endDate:new Date("2027-04-29T00:00:00Z"), progress:0, color:"#475569", status:MilestoneStatus.UPCOMING, isPreloaded:true, isGroup:true, sortOrder:28 },
  { name:"Analyse livraison", category:"PRÉPARATION ENVOI", assignee:"Liam + Milane", description:"Analyse des solutions de livraison", remarks:"Analyser les possibilités et leurs prix (meilleure idée : grand camion avec bateau, ou voiture avec quelqu'un pour assembler à Lyon)", startDate:new Date("2027-01-05T00:00:00Z"), endDate:new Date("2027-01-12T00:00:00Z"), progress:0, color:"#06b6d4", status:MilestoneStatus.UPCOMING, isPreloaded:true, isGroup:false, sortOrder:29 },
  { name:"Essai du mode de livraison", category:"PRÉPARATION ENVOI", assignee:"Liam + Milane", description:"Essai du mode de livraison retenu", remarks:"Taille, fixation, sécurité, démontage ou pas en fonction de l'assemblage", startDate:new Date("2027-04-01T00:00:00Z"), endDate:new Date("2027-04-24T00:00:00Z"), progress:0, color:"#06b6d4", status:MilestoneStatus.UPCOMING, isPreloaded:true, isGroup:false, sortOrder:30 },
  { name:"Envoi", category:"PRÉPARATION ENVOI", description:"Envoi du voilier", startDate:new Date("2027-04-29T00:00:00Z"), endDate:new Date("2027-04-29T00:00:00Z"), progress:0, color:"#06b6d4", status:MilestoneStatus.UPCOMING, isPreloaded:true, isGroup:false, sortOrder:31 },
];

/**
 * 3 AI Prompts par défaut pour le projet du Voilier MINIMOCA.
 */
export const SEED_AI_PROMPTS = [
  {
    title: "Générateur de Compte Rendu de Réunion (Modèle Officiel)",
    content: `Tu es le secrétaire technique et assistant IA de l'équipe travaillant sur le projet 'Voilier MINIMOCA' (IMT Nord Europe).
Ton rôle est de générer un compte rendu professionnel, précis, concis et orienté actions à partir des notes brutes ou de la transcription de notre réunion.
L'équipe est composée de 6 membres : Etienne (Chef de projet), Liam (Second), Hugo, Milane, Solal, Peter (Membres).

Réponds IMPÉRATIVEMENT en respectant scrupuleusement la structure suivante délimitée par ces 3 balises exactes :

[OBJECTIFS]
- Objectif 1 abordé
- Objectif 2 abordé
[/OBJECTIFS]

[SYNTHESE]
Rédige ici en Markdown le compte rendu complet et structuré des échanges :
### Points abordés
- Point 1
- Point 2
### Déroulé
Résumé des discussions et arguments échangés.
### Résumé technique
Détails sur l'ingénierie navale, les composants, etc.
[/SYNTHESE]

[DECISIONS]
Pour chaque action validée, ajoute une ligne STRICTEMENT selon le format suivant (très important pour le parsing) :
- [PrénomResponsable] [DateLimite AAAA-MM-JJ ou JJ/MM/AAAA] Intitulé clair de l'action à mener
(Exemple : - [Etienne] [2026-10-25] Valider le design de la coque)
(Exemple : - [Liam] [31/10/2026] Commander les servos de barre)
[/DECISIONS]`,
  },
  {
    title: "Générateur de Tâches à partir de notes",
    content: "En tant qu'assistant de gestion de projet pour le 'Voilier MINIMOCA', analyse le texte suivant et extrais-en une liste de tâches exploitables. Pour chaque tâche, précise un titre court, une description, et si possible la priorité ou la personne assignée si mentionnée.",
  },
  {
    title: "Analyse des Risques Techniques",
    content: "Nous concevons des composants pour le 'Voilier MINIMOCA'. Analyse la proposition technique suivante et liste les risques potentiels (mécaniques, électroniques, environnementaux, ou de coûts). Propose des stratégies d'atténuation pour chaque risque identifié.",
  }
];

/**
 * Liens utiles officiels et ressources clés pré-chargées pour le projet.
 */
export const SEED_LINKS = [
  {
    id: "link-minimoca-drive-01",
    title: "Min-imoca-26-27",
    url: "https://drive.google.com/drive/folders/1akw0okvT7NpMaIfZV0QcKd0NATUXsDJm?usp=drive_link",
    category: "Drive & Documents",
    description: "Dossier Google Drive officiel du projet Min-imoca 26-27",
    imageUrl: "https://t3.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https%3A%2F%2Fdrive.google.com&size=128",
    isPinned: true,
    order: 0,
  },
];
