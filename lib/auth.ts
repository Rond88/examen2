import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import prisma from "./prisma";

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  emailAndPassword: {
    enabled: true,
  },
  user: {
    additionalFields: {
      // 1. ROL: No lo pedimos en el formulario (input: false), pero lo guardamos por defecto
      role: {
        type: "string",
        required: false,
        defaultValue: "user",
        input: false, 
      },
      // 2. TELÉFONO: SÍ lo pedimos en el formulario (input: true)
      phone: {
        type: "string",
        required: false, // Es opcional
        input: true,     // <--- ESTO ES CRÍTICO. Si no está true, rechaza el dato (Error 400)
      },
    },
  },
});