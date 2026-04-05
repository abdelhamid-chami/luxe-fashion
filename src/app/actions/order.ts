"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function createOrder(data: {
  customer_name: string;
  phone: string;
  city: string;
  address: string;
  product_name: string;
  color: string;
  size: string;
  total_amount: number;
}) {
  try {
    const supabase = await createClient();

    const { data: order, error } = await supabase
      .from('orders')
      .insert({
        customer_name: data.customer_name,
        phone: data.phone,
        city: data.city,
        address: data.address,
        product_name: data.product_name,
        color: data.color,
        size: data.size,
        total_amount: data.total_amount,
        status: 'En attente'
      })
      .select()
      .single();

    if (error) {
      console.error("Erreur lors de la création de la commande:", error);
      return { success: false, error: error.message };
    }

    revalidatePath('/admin');
    return { success: true, data: order };
  } catch (error: any) {
    console.error("Exception lors de la création de la commande:", error);
    return { success: false, error: error.message || "Une erreur est survenue" };
  }
}

export async function getOrders() {
  try {
    const supabase = await createClient();
    
    // Fallback if no supabase connection is successfully made
    const { data: orders, error } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false });
      
    if (error) throw error;
    
    return { success: true, data: orders || [] };
  } catch (error: any) {
    console.error("Erreur récupération commandes:", error);
    return { success: false, error: error.message, data: [] };
  }
}

export async function updateOrderStatus(orderId: string, newStatus: string) {
  try {
    const supabase = await createClient();
    
    const { error } = await supabase
      .from('orders')
      .update({ status: newStatus })
      .eq('id', orderId);
      
    if (error) throw error;
    
    revalidatePath('/admin');
    return { success: true };
  } catch (error: any) {
    console.error("Erreur màj commande:", error);
    return { success: false, error: error.message };
  }
}

export async function deleteOrder(id: string | number) {
  try {
    const supabase = await createClient();
    const { error } = await supabase
      .from('orders')
      .delete()
      .eq('id', id);

    if (error) throw error;
    
    revalidatePath('/admin');
    return { success: true };
  } catch (error: any) {
    console.error("Erreur suppression commande:", error);
    return { success: false, error: error.message };
  }
}
