"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";

export default function SignUpPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);

    await authClient.signUp.email({
      email: formData.get("email") as string,
      password: formData.get("password") as string,
      name: formData.get("name") as string,
      // @ts-ignore
      phone: formData.get("phone") as string,
      callbackURL: "/sign-in",
      fetchOptions: {
        onSuccess: () => {
          toast.success("Cuenta creada correctamente");
          router.push("/sign-in");
        },
        onError: (ctx) => {
          // 👇 AQUÍ ESTÁ LA MAGIA PARA QUE SALGA EL MENSAJE ROJO
          
          // 1. Miramos si es el error de "Usuario ya existe"
          if (ctx.error.code === "USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL") {
            toast.error("¡Ese email ya está registrado! Prueba con otro.");
          } 
          // 2. Miramos si es un error de validación (422) o 400
          else if (ctx.error.status === 422 || ctx.error.status === 400) {
             toast.error(ctx.error.message || "Datos incorrectos. Revisa el formulario.");
          }
          // 3. Cualquier otro error
          else {
            toast.error("Ocurrió un error inesperado. Inténtalo de nuevo.");
          }
          
          setLoading(false);
        },
      },
    });
  };

  return (
    <div className="flex h-screen w-full items-center justify-center px-4">
      <Card className="mx-auto max-w-sm">
        <CardHeader>
          <CardTitle className="text-xl">Crear Cuenta</CardTitle>
          <CardDescription>
            Introduce tu información para registrarte
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Nombre</Label>
              <Input id="name" name="name" placeholder="Tu nombre" required />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="phone">Teléfono</Label>
              <Input 
                id="phone" 
                name="phone" 
                type="tel" 
                placeholder="600 000 000" 
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="m@ejemplo.com"
                required
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="password">Contraseña</Label>
              <Input 
                id="password" 
                name="password" 
                type="password" 
                required 
                // Ayuda visual nativa del navegador:
                minLength={8} 
                title="Mínimo 8 caracteres"
              />
            </div>

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Creando..." : "Crear cuenta"}
            </Button>
          </form>
          <div className="mt-4 text-center text-sm">
            ¿Ya tienes cuenta?{" "}
            <Link href="/sign-in" className="underline">
              Inicia sesión
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}