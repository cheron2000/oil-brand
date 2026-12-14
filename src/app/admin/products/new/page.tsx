import { redirect } from "next/navigation";
import { ProductEditor } from "@/app/admin/products/editor";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
export default async function NewProductPage(){if(!isSupabaseConfigured())redirect("/admin/setup");const supabase=await createClient();const{data:{user}}=await supabase.auth.getUser();if(!user)redirect("/admin/login");const{data}=await supabase.from("categories").select("name").order("name");return <><header className="admin-page-head"><div><p className="admin-eyebrow">CATALOGUE / NEW</p><h1>Add a product</h1><p className="admin-muted">Add details and photographs, then save as a draft or publish.</p></div></header><ProductEditor categories={(data??[]).map(c=>c.name)}/></>;}
