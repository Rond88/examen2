"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createProduct(formData: FormData) {
  const name = formData.get("name") as string;
  const description = formData.get("description") as string;
  const price = parseFloat(formData.get("price") as string);
  const stock = parseInt(formData.get("stock") as string);
  
  // Generamos el slug automáticamente (ej: "Coca Cola" -> "coca-cola")
  const slug = name
    .toLowerCase()
    .replace(/ /g, "-")
    .replace(/[^\w-]+/g, "");

  await prisma.product.create({
    data: {
      name,
      slug,
      description,
      price,
      stock,
    },
  });

  // Actualizamos la lista de productos para que salga el nuevo
  revalidatePath("/admin");
  
  // Volvemos al panel
  redirect("/admin");

  
}
// ... (tu código anterior de createProduct)

// ACCIÓN PARA EDITAR
export async function updateProduct(formData: FormData) {
  const id = formData.get("id") as string; // Recibimos el ID oculto
  const name = formData.get("name") as string;
  const description = formData.get("description") as string;
  const price = parseFloat(formData.get("price") as string);
  const stock = parseInt(formData.get("stock") as string);
  
  // Recalculamos el slug por si cambió el nombre
  const slug = name.toLowerCase().replace(/ /g, "-").replace(/[^\w-]+/g, "");

  await prisma.product.update({
    where: { id },
    data: { name, slug, description, price, stock },
  });

  revalidatePath("/admin");
  redirect("/admin");
}

// ACCIÓN PARA BORRAR
export async function deleteProduct(formData: FormData) {
  const id = formData.get("id") as string;
  
  await prisma.product.delete({
    where: { id },
  });

  revalidatePath("/admin");
}