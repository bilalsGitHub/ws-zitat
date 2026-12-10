import { prisma } from "@/lib/prisma";

/** ID der einzigen Zählerzeile in der Tabelle VisitorCounter. */
const COUNTER_ID = 1;

/**
 * Registriert einen Seitenaufruf und gibt die neue Besucheranzahl zurück.
 *
 * Das Upsert legt die Zählerzeile beim ersten Aufruf an und erhöht sie danach
 * atomar in der Datenbank. Gleichzeitige Aufrufe gehen dadurch nicht verloren.
 */
export async function registerVisit(): Promise<number> {
  const counter = await prisma.visitorCounter.upsert({
    where: { id: COUNTER_ID },
    create: { id: COUNTER_ID, count: 1 },
    update: { count: { increment: 1 } },
  });

  return counter.count;
}
