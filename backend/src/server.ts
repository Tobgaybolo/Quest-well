import dotenv from "dotenv";
import app from "./app";
import prisma from "./config/database";

// Load environment variables
dotenv.config();

const PORT = process.env.PORT || 5000;

// Start server
const server = app.listen(PORT, () => {
  console.log("╔══════════════════════════════════════════╗");
  console.log("║   🚀 QuestWell API Server Started       ║");
  console.log("╚══════════════════════════════════════════╝");
  console.log("");
  console.log(`📍 Port: ${PORT}`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV || "development"}`);
  console.log(`🔗 Health Check: http://localhost:${PORT}/health`);
  console.log(`📡 API Endpoint: http://localhost:${PORT}/api`);
  console.log("");
  console.log("Available Routes:");
  console.log("  POST   /api/auth/register");
  console.log("  POST   /api/auth/login");
  console.log("  GET    /api/auth/me");
  console.log("  GET    /api/quests");
  console.log("  POST   /api/quests");
  console.log("  GET    /api/chat");
  console.log("  POST   /api/chat/message");
  console.log("  GET    /api/admin/dashboard");
  console.log("");
  console.log("Press Ctrl+C to stop the server");
  console.log("════════════════════════════════════════════");
});

// Graceful shutdown
process.on("SIGTERM", async () => {
  console.log("\n🛑 SIGTERM received. Shutting down gracefully...");

  server.close(async () => {
    console.log("✅ HTTP server closed");

    // Disconnect Prisma
    await prisma.$disconnect();
    console.log("✅ Database connection closed");

    process.exit(0);
  });
});

process.on("SIGINT", async () => {
  console.log("\n🛑 SIGINT received. Shutting down gracefully...");

  server.close(async () => {
    console.log("✅ HTTP server closed");

    // Disconnect Prisma
    await prisma.$disconnect();
    console.log("✅ Database connection closed");

    process.exit(0);
  });
});

// Handle unhandled promise rejections
process.on("unhandledRejection", (reason: any, promise: Promise<any>) => {
  console.error("❌ Unhandled Rejection at:", promise, "reason:", reason);
  // Close server & exit process
  server.close(() => {
    process.exit(1);
  });
});

export default server;
