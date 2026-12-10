import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "@/generated/prisma/client";

/**
 * Erstellt einen PrismaClient mit dem SQLite-Treiberadapter (Prisma 7).
 * Die Datenbank-URL stammt aus der Umgebungsvariable DATABASE_URL.
 */
function createPrismaClient(): PrismaClient {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error("Umgebungsvariable DATABASE_URL ist nicht gesetzt (siehe .env.example).");
  }

  return new PrismaClient({ adapter: new PrismaBetterSqlite3({ url }) });
}

// Im Entwicklungsmodus lädt Next.js Module bei jeder Änderung neu.
// Die Instanz wird global abgelegt, damit nicht bei jedem Reload eine neue Verbindung entsteht.
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

/** Gemeinsame PrismaClient-Instanz der Anwendung. */
export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
