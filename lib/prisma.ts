import { PrismaClient } from "@/app/generated/prisma/client"; // Tu ruta personalizada
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg"; // <--- Necesitamos importar esto

const connectionString = process.env.DATABASE_URL;

const globalForPrisma = global as unknown as {
  prisma: PrismaClient;
};

// CORRECCIÓN: Creamos el Pool primero
const pool = new Pool({ connectionString });

// Y se lo pasamos al adaptador
const adapter = new PrismaPg(pool);

const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    adapter,
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

export default prisma;