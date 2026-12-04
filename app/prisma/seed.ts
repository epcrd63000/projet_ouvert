import prisma from "../src/lib/prisma";
import bcrypt from "bcryptjs";
import { computeTempPasswordExpiry } from "../src/lib/auth/credentialsLogic";
import { SEED_PROJECT, SEED_USERS, SEED_MILESTONES, SEED_AI_PROMPTS, SEED_LINKS } from "./seed-data";

/**
 * Script d'initialisation et de peuplement idempotent de la base Neon PostgreSQL.
 */
async function main() {
  console.log("🌱 Démarrage du seed pour le projet IMT...");

  // 1. Génération du hash sécurisé pour le mot de passe initial
  const defaultPassword = "password";
  const passwordHash = await bcrypt.hash(defaultPassword, 10);
  console.log("  🔒 Hash bcrypt (10 rounds) généré avec succès.");

  // 2. Initialisation ou mise à jour du projet singleton IMT
  const project = await prisma.project.upsert({
    where: { id: SEED_PROJECT.id },
    update: {
      name: SEED_PROJECT.name,
      description: SEED_PROJECT.description,
      totalBudget: SEED_PROJECT.totalBudget,
      startDate: SEED_PROJECT.startDate,
      endDate: SEED_PROJECT.endDate,
    },
    create: {
      id: SEED_PROJECT.id,
      name: SEED_PROJECT.name,
      description: SEED_PROJECT.description,
      totalBudget: SEED_PROJECT.totalBudget,
      startDate: SEED_PROJECT.startDate,
      endDate: SEED_PROJECT.endDate,
    },
  });
  console.log(`  📁 Projet initialisé : "${project.name}" (${project.id})`);

  // 3. Peuplement idempotent des 6 utilisateurs
  console.log("  👥 Enregistrement des 6 utilisateurs officiels...");
  for (const user of SEED_USERS) {
    const upsertedUser = await prisma.user.upsert({
      where: { email: user.email },
      // ⚠️ Ne jamais réécrire passwordHash ici : un utilisateur existant a pu
      // personnaliser son mot de passe. Seuls le nom et le rôle sont synchronisés.
      update: {
        name: user.name,
        role: user.role,
      },
      create: {
        email: user.email,
        name: user.name,
        role: user.role,
        passwordHash,
        tempPassword: defaultPassword,
        tempPasswordExpiresAt: computeTempPasswordExpiry(),
      },
    });
    console.log(`     - [${upsertedUser.role}] ${upsertedUser.name} (${upsertedUser.email})`);
  }

  // 4. Peuplement idempotent du planning Gantt détaillé
  console.log("  📅 Synchronisation du planning Gantt détaillé...");
  for (const milestone of SEED_MILESTONES) {
    const existingMilestone = await prisma.ganttMilestone.findFirst({
      where: {
        name: milestone.name,
        projectId: project.id,
      },
    });

    if (existingMilestone) {
      await prisma.ganttMilestone.update({
        where: { id: existingMilestone.id },
        data: {
          description: milestone.description,
          startDate: milestone.startDate,
          endDate: milestone.endDate,
          color: milestone.color,
          status: milestone.status,
          isPreloaded: milestone.isPreloaded,
          category: milestone.category,
          assignee: "assignee" in milestone ? milestone.assignee : null,
          progress: milestone.progress,
          isGroup: milestone.isGroup,
          sortOrder: milestone.sortOrder,
          remarks: "remarks" in milestone ? milestone.remarks : null,
        },
      });
    } else {
      await prisma.ganttMilestone.create({
        data: {
          ...milestone,
          projectId: project.id,
        },
      });
    }
  }
  await prisma.ganttMilestone.deleteMany({
    where: {
      projectId: project.id,
      isPreloaded: true,
      name: { notIn: SEED_MILESTONES.map((milestone) => milestone.name) },
    },
  });
  console.log(`     ✓ ${SEED_MILESTONES.length} lignes Gantt synchronisées.`);

  // 5. Peuplement idempotent des modèles IA (AiPrompt)
  console.log("  🤖 Enregistrement des modèles IA par défaut...");
  for (const prompt of SEED_AI_PROMPTS) {
    const existingPrompt = await prisma.aiPrompt.findFirst({
      where: { title: prompt.title },
    });

    if (existingPrompt) {
      await prisma.aiPrompt.update({
        where: { id: existingPrompt.id },
        data: { content: prompt.content },
      });
    } else {
      await prisma.aiPrompt.create({
        data: {
          title: prompt.title,
          content: prompt.content,
        },
      });
    }
  }
  console.log("     ✓ Modèles IA synchronisés.");

  // 6. Peuplement idempotent des liens utiles (Google Drive, outils, etc.)
  console.log("  🔗 Enregistrement des liens utiles officiels...");
  for (const link of SEED_LINKS) {
    await prisma.projectLink.upsert({
      where: { id: link.id },
      update: {
        title: link.title,
        url: link.url,
        category: link.category,
        description: link.description,
        imageUrl: link.imageUrl,
        isPinned: link.isPinned,
        order: link.order,
      },
      create: {
        id: link.id,
        projectId: SEED_PROJECT.id,
        title: link.title,
        url: link.url,
        category: link.category,
        description: link.description,
        imageUrl: link.imageUrl,
        isPinned: link.isPinned,
        order: link.order,
      },
    });
    console.log(`     - [${link.category}] ${link.title} -> ${link.url}`);
  }

  // 7. Validation finale des volumes
  const userCount = await prisma.user.count();
  const milestoneCount = await prisma.ganttMilestone.count();
  const aiPromptCount = await prisma.aiPrompt.count();
  const linkCount = await prisma.projectLink.count();
  console.log(`\n📊 Bilan : ${userCount} utilisateurs / 6, ${milestoneCount} lignes Gantt / 32, ${aiPromptCount} modèles IA / 3, ${linkCount} liens utiles.`);

  if (userCount !== 6 || milestoneCount !== 32 || aiPromptCount < 3) {
    throw new Error(
      `Anomalie de seed : attendu 6 users, 32 lignes Gantt, au moins 3 modèles IA. Obtenu ${userCount} users, ${milestoneCount} lignes Gantt, ${aiPromptCount} modèles IA.`
    );
  }

  console.log("✨ Seeding terminé avec succès !\n");
}

main()
  .catch((error) => {
    console.error("❌ Erreur durant le seeding :", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
