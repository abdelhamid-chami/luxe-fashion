"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function loginAdmin(formData: FormData) {
  const password = formData.get("password") as string;
  const envPassword = process.env.ADMIN_PASSWORD || "luxe2026";

  if (password === envPassword) {
    const cookieStore = await cookies();
    // Créer un cookie de session super basique et solide (Expire dans 24h)
    cookieStore.set("admin_session", "authenticated", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24, // 1 jour
      path: "/",
    });
    
    // Redirige vers le panneau
    redirect("/admin");
  } else {
    return { error: "Mot de passe incorrect" };
  }
}

export async function logoutAdmin() {
  const cookieStore = await cookies();
  cookieStore.delete("admin_session");
  redirect("/admin/login");
}
