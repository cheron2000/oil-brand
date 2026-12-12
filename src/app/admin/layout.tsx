import Link from "next/link";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { signOut } from "@/app/admin/actions";
import { siteConfig } from "@/lib/site";
import "./admin.css";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  if (!isSupabaseConfigured()) return children;

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <Link className="admin-brand" href="/admin">
          <span>{siteConfig.name}</span>
          <small>ADMIN STUDIO</small>
        </Link>
        <nav className="admin-nav" aria-label="Admin navigation">
          <Link href="/admin">Overview</Link>
          <Link href="/admin/products">Products</Link>
          <Link href="/admin/categories">Categories</Link>
          <Link href="/">View website <span aria-hidden="true">↗</span></Link>
        </nav>
        <form className="admin-sidebar-signout" action={signOut}>
          <button className="admin-signout" type="submit">Sign out</button>
        </form>
      </aside>
      <main className="admin-main">{children}</main>
    </div>
  );
}
