import { PrismaClient } from "@prisma/client";
import * as bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting database seed...");

  // Hash password for demo accounts
  const hashedPassword = await bcrypt.hash("Demo@123", 10);

  // Create Admin User
  const admin = await prisma.user.upsert({
    where: { email: "admin@questwell.com" },
    update: {},
    create: {
      email: "admin@questwell.com",
      password: hashedPassword,
      name: "Admin User",
      role: "ADMIN",
      isVerified: true,
      isActive: true,
    },
  });
  console.log("✅ Admin user created:", admin.email);

  // Create Quest Taker
  const taker = await prisma.user.upsert({
    where: { email: "taker@demo.com" },
    update: {},
    create: {
      email: "taker@demo.com",
      password: hashedPassword,
      name: "John Doe",
      role: "TAKER",
      skillLevel: "INTERMEDIATE",
      bio: "Experienced freelancer looking for meaningful work",
      occupation: "Graphic Designer",
      age: 28,
      isVerified: true,
      rating: 4.5,
    },
  });
  console.log("✅ Quest Taker created:", taker.email);

  // Create Quest Creator
  const creator = await prisma.user.upsert({
    where: { email: "creator@demo.com" },
    update: {},
    create: {
      email: "creator@demo.com",
      password: hashedPassword,
      name: "Jane Smith",
      role: "CREATOR",
      organizationType: "NGO",
      bio: "Running an NGO focused on community development",
      occupation: "NGO Director",
      age: 35,
      isVerified: true,
      rating: 4.8,
    },
  });
  console.log("✅ Quest Creator created:", creator.email);

  // Create Sample Quest
  const quest = await prisma.quest.create({
    data: {
      creatorId: creator.id,
      title: "Design Logo for Community Center",
      description:
        "We need a modern, welcoming logo for our new community center. The design should reflect diversity, inclusion, and community spirit.",
      category: "DESIGN",
      difficulty: "INTERMEDIATE",
      payment: 150.0,
      deadline: new Date("2026-03-01"),
      requirements: [
        "Experience with logo design",
        "Portfolio required",
        "Must provide 3 concepts",
        "Final files in AI and PNG format",
      ],
      skillsNeeded: ["Adobe Illustrator", "Graphic Design", "Branding"],
      status: "ACTIVE",
      positionsAvailable: 1,
      isFeatured: true,
    },
  });
  console.log("✅ Sample quest created:", quest.title);

  // Create Sample Application
  const application = await prisma.application.create({
    data: {
      questId: quest.id,
      userId: taker.id,
      coverLetter:
        "I am very interested in this project. I have 5+ years of experience in logo design and have worked with several NGOs. I would love to contribute to your community center.",
      proposedTimeline: "2 weeks",
      status: "PENDING",
    },
  });
  console.log("✅ Sample application created");

  // Create Settings for Users
  await prisma.settings.create({
    data: {
      userId: taker.id,
      emailNotifications: true,
      questAlerts: true,
    },
  });

  await prisma.settings.create({
    data: {
      userId: creator.id,
      emailNotifications: true,
      applicationUpdates: true,
    },
  });
  console.log("✅ User settings created");

  // Create Sample Notification
  await prisma.notification.create({
    data: {
      userId: creator.id,
      title: "New Application Received",
      message:
        "John Doe has applied to your quest: Design Logo for Community Center",
      type: "APPLICATION_STATUS",
      link: `/quests/${quest.id}`,
    },
  });
  console.log("✅ Sample notification created");

  console.log("🎉 Database seeding completed successfully!");
  console.log("\n📝 Demo Accounts:");
  console.log("Admin: admin@questwell.com / Demo@123");
  console.log("Quest Taker: taker@demo.com / Demo@123");
  console.log("Quest Creator: creator@demo.com / Demo@123");
}

main()
  .catch((e) => {
    console.error("❌ Error during seeding:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
