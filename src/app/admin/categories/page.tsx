import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { CategoryManager } from "./manager";
export default async function AdminCategoriesPage(){const supabase=await createClient();const{data:{user}}=await supabase.auth.getUser();if(!user)redirect("/admin/login");const{data:categories}=await supabase.from("categories").select("id,name,slug").order("name");return <><header className="admin-page-head"><div><p className="admin-eyebrow">CATALOGUE SETTINGS</p><h1>Categories</h1><p className="admin-muted">Create categories for organizing the product catalogue.</p></div></header><section className="admin-panel"><CategoryManager categories={categories??[]}/></section></>;}
