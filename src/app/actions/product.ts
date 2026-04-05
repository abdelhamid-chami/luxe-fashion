"use server";

import { createClient } from "@/lib/supabase/server";
import { productsData as MOCK_PRODUCTS } from "@/lib/data";
import { revalidatePath } from "next/cache";

export async function getProducts(category?: string) {
  try {
    const supabase = await createClient();
    let query = supabase.from('products').select('*');
    if (category) query = query.eq('category', category);
    const { data: products, error } = await query.order('id', { ascending: true });
    if (error) throw error;
    return { success: true, data: products && products.length > 0 ? products : MOCK_PRODUCTS };
  } catch (error: any) {
    console.error("Erreur récupération produits:", error);
    let fallback = [...MOCK_PRODUCTS] as any[];
    if (category) fallback = fallback.filter((p) => p.category === category);
    return { success: false, error: error.message, data: fallback };
  }
}

export async function getProductById(id: string | number) {
  try {
    const supabase = await createClient();
    const { data: product, error } = await supabase
      .from('products').select('*').eq('id', Number(id)).single();
    if (error || !product) throw error || new Error("Produit non trouvé");
    return { success: true, data: product };
  } catch (error: any) {
    console.error("Erreur récupération produit:", error);
    const fallback = MOCK_PRODUCTS.find((p) => p.id == id);
    if (fallback) return { success: false, data: fallback, error: error.message };
    return { success: false, error: "Produit non trouvé" };
  }
}

export async function createProduct(data: {
  name: string;
  subtitle: string;
  description: string;
  price: string;
  category: string;
  colors: string[];
  image: string;
  stock: number;
  is_on_sale?: boolean;
  old_price?: string;
  promo_percentage?: number;
  promo_price?: string;
  tag?: string;
}) {
  try {
    const supabase = await createClient();
    const { data: product, error } = await supabase
      .from('products')
      .insert({
        name:              data.name,
        subtitle:          data.subtitle,
        description:       data.description || null,
        price:             data.price,
        category:          data.category,
        colors:            data.colors,
        image:             data.image,
        stock:             data.stock,
        is_on_sale:        data.is_on_sale ?? false,
        old_price:         data.old_price ?? null,
        promo_percentage:  data.promo_percentage ?? 0,
        promo_price:       data.promo_price ?? null,
        tag:               data.tag ?? null,
      })
      .select().single();
    if (error) return { success: false, error: error.message };
    revalidatePath('/');
    return { success: true, data: product };
  } catch (error: any) {
    return { success: false, error: error.message || "Une erreur est survenue" };
  }
}

export async function updateProduct(id: number, data: {
  name?: string;
  subtitle?: string;
  description?: string;
  price?: string;
  category?: string;
  colors?: string[];
  image?: string;
  stock?: number;
  is_on_sale?: boolean;
  old_price?: string | null;
  promo_percentage?: number;
  promo_price?: string | null;
  tag?: string | null;
}) {
  try {
    const supabase = await createClient();
    const { error } = await supabase.from('products').update(data).eq('id', id);
    if (error) throw error;
    revalidatePath('/');
    revalidatePath('/promotions');
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function deleteProduct(id: number) {
  try {
    const supabase = await createClient();
    const { error } = await supabase.from('products').delete().eq('id', id);
    if (error) throw error;
    revalidatePath('/');
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

/** Upload an image file to Supabase Storage and return its public URL. */
export async function uploadProductImage(formData: FormData): Promise<{ success: boolean; url?: string; error?: string }> {
  try {
    const file = formData.get('file') as File | null;
    if (!file || file.size === 0) return { success: false, error: "Aucun fichier fourni." };

    const supabase = await createClient();
    const ext = file.name.split('.').pop();
    const path = `products/${Date.now()}_${Math.random().toString(36).slice(2)}.${ext}`;

    const { error: uploadError } = await supabase.storage
      .from('product-images')
      .upload(path, file, { cacheControl: '3600', upsert: false });

    if (uploadError) return { success: false, error: uploadError.message };

    const { data: { publicUrl } } = supabase.storage
      .from('product-images')
      .getPublicUrl(path);

    return { success: true, url: publicUrl };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}
