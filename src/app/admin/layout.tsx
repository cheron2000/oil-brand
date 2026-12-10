import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { signOut } from "@/app/admin/actions";
import "./admin.css";
export default async function AdminLayout({children}:{children:React.ReactNode}){if(!isSupabaseConfigured())redirect("/admin/setup");const supabase=await createClient();const{data:{user}}=await supabase.auth.getUser();if(!user)redirect("/admin/login");return <div className="admin-shell"><aside className="admin-sidebar"><Link className="admin-brand" href="/admin">OIL BRAND <small>ADMIN STUDIO</small></Link><nav><Link href="/admin">Overview</Link><Link href="/admin/products">Products</Link><Link href="/admin/categories">Categories</Link><Link href="/">View website ↗</Link></nav><form action={signOut}><button className="admin-signout">Sign out</button></form></aside><main className="admin-main">{children}</main></div>;}
