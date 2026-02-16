"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function UserMenu({ session }: { session: any }) {
  const router = useRouter();
  const user = session?.user;

  const handleSignOut = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          toast.success("Sesión cerrada");
          router.push("/sign-in");
          router.refresh(); // Refresca para actualizar la UI
        },
      },
    });
  };

  // Si no hay sesión, mostramos botón de entrar
  if (!session) {
    return (
      <Button onClick={() => router.push("/sign-in")}>
        Iniciar Sesión
      </Button>
    );
  }

  // Si hay sesión, mostramos el menú del usuario
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="relative h-10 w-10 rounded-full">
            {/* Avatar simple con la inicial */}
          <span className="font-bold text-lg">
            {user.name?.charAt(0).toUpperCase()}
          </span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">{user.name}</p>
            <p className="text-xs leading-none text-muted-foreground">
              {user.email}
            </p>
             {/* Mostramos el rol para verificar en el examen */}
            <p className="text-xs text-blue-500 font-bold mt-1">
              Rol: {user.role || "No definido"}
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => router.push("/admin")}>
          Panel de Administración
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleSignOut} className="text-red-600">
          Cerrar Sesión
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}