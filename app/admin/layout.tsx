import { auth } from "@/lib/auth"; // Importa tu configuración de auth
import { headers } from "next/headers";
import { redirect } from "next/navigation";
export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // 1. Obtenemos la sesión en el servidor (seguro)
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  // 2. Comprobamos si es ADMIN
  // Usamos un truco para TypeScript porque 'role' es un campo custom
  const user = session?.user as any; 

  if (!session || user?.role !== "admin") {
    // Si no es admin, lo mandamos a la home (o a login)
    redirect("/");
  }

  // 3. Si pasa el filtro, mostramos el contenido
  return (
    <div className="flex min-h-screen flex-col">
      {/* Opcional: Aquí podrías poner una Navbar especial de Admin */}
      <div className="bg-slate-900 text-white p-4">
        <span className="font-bold">Modo Administrador</span>
      </div>
      
      <main className="flex-1 p-8">
        {children}
        
      </main>
    </div>
  );
}