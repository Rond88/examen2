import { auth } from "@/lib/auth"; // Importamos auth del servidor
import { headers } from "next/headers";
import UserMenu from "@/components/user-menu";

export default async function Home() {
  // 1. Obtenemos la sesión en el servidor
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  return (
    <main className="flex min-h-screen flex-col items-center p-24">
      <div className="z-10 w-full max-w-5xl items-center justify-between font-mono text-sm lg:flex">
        <h1 className="text-4xl font-bold">Mi Tienda (Examen)</h1>
        
        {/* 2. Pasamos la sesión al componente cliente */}
        <UserMenu session={session} />
      </div>

      <div className="mt-20">
        <h2 className="text-2xl mb-4">Productos</h2>
        <p>Aquí irá la lista de productos (CRUD)</p>
      </div>
    </main>
  );
}