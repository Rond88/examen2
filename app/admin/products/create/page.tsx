import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
// Si tienes el componente Textarea instalado úsalo, si no, usa Input
// import { Textarea } from "@/components/ui/textarea"; 
import { createProduct } from "@/lib/actions";
import Link from "next/link";

export default function CreateProductPage() {
  return (
    <div className="max-w-2xl mx-auto py-10">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Nuevo Producto</h1>
        <Button variant="ghost" asChild>
          <Link href="/admin">Cancelar</Link>
        </Button>
      </div>

      <div className="border p-6 rounded-lg shadow-sm">
        {/* Al enviar, ejecutamos la Server Action directamente */}
        <form action={createProduct} className="space-y-4">
          
          <div className="space-y-2">
            <Label htmlFor="name">Nombre del Producto</Label>
            <Input id="name" name="name" placeholder="Ej: Zapatillas Nike" required />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Descripción</Label>
            {/* Si instalaste Textarea usa <Textarea ... /> si no, Input es valido */}
            <Input id="description" name="description" placeholder="Descripción corta..." required />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="price">Precio (€)</Label>
              <Input 
                id="price" 
                name="price" 
                type="number" 
                step="0.01" 
                placeholder="0.00" 
                required 
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="stock">Stock</Label>
              <Input 
                id="stock" 
                name="stock" 
                type="number" 
                placeholder="10" 
                defaultValue="0" 
                required 
              />
            </div>
          </div>

          <Button type="submit" className="w-full">
            Guardar Producto
          </Button>
        </form>
      </div>
    </div>
  );
}