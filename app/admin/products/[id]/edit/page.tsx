import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import prisma from "@/lib/prisma";
import { updateProduct } from "@/lib/actions";
import Link from "next/link";
import { notFound } from "next/navigation";

// 1. CAMBIO IMPORTANTE: Definimos params como una Promesa
type Props = {
  params: Promise<{ id: string }>;
};

export default async function EditProductPage({ params }: Props) {
  // 2. CAMBIO IMPORTANTE: Esperamos a que params se resuelva antes de leer el ID
  const { id } = await params; 

  // 3. Ahora 'id' ya es un string y Prisma no fallará
  const product = await prisma.product.findUnique({
    where: { id }, 
  });

  if (!product) return notFound();

  return (
    <div className="max-w-2xl mx-auto py-10">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Editar Producto</h1>
        <Button variant="ghost" asChild>
          <Link href="/admin">Cancelar</Link>
        </Button>
      </div>

      <div className="border p-6 rounded-lg shadow-sm">
        <form action={updateProduct} className="space-y-4">
          {/* Input oculto para pasar el ID a la Server Action */}
          <input type="hidden" name="id" value={product.id} />
          
          <div className="space-y-2">
            <Label htmlFor="name">Nombre</Label>
            <Input id="name" name="name" defaultValue={product.name} required />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Descripción</Label>
            <Input id="description" name="description" defaultValue={product.description} required />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="price">Precio (€)</Label>
              <Input 
                id="price" name="price" type="number" step="0.01" 
                defaultValue={product.price} required 
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="stock">Stock</Label>
              <Input 
                id="stock" name="stock" type="number" 
                defaultValue={product.stock} required 
              />
            </div>
          </div>

          <Button type="submit" className="w-full">
            Actualizar Producto
          </Button>
        </form>
      </div>
    </div>
  );
}