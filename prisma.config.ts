/**
 * Prisma-Konfiguration (Prisma 7).
 * Lädt die Umgebungsvariablen aus `.env` und legt Schema- sowie Migrationspfad fest.
 */
import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: process.env["DATABASE_URL"],
  },
});
