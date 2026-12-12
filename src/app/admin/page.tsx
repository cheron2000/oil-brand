import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function AdminHomePage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const [{ count: total }, { count: published }, { count: drafts }, { data: recent }] = await Promise.all([
    supabase.from("products").select("*", { count: "exact", head: true }),
    supabase.from("products").select("*", { count: "exact", head: true }).eq("status", "published"),
    supabase.from("products").select("*", { count: "exact", head: true }).eq("status", "draft"),
    supabase.from("products").select("id,name,slug,status,updated_at").order("updated_at", { ascending: false }).limit(6),
  ]);

  return (
    <>
      <header className="admin-page-head">
        <div>
          <p className="admin-eyebrow">OVERVIEW</p>
          <h1>Catalogue dashboard</h1>
          <p className="admin-muted">Manage the products and photographs shown on your public website.</p>
        </div>
        <Link className="admin-button admin-button--primary" href="/admin/products/new">+ Add product</Link>
      </header>

      <section className="admin-stats" aria-label="Catalogue summary">
        <article className="admin-stat"><span>Total products</span><strong>{total ?? 0}</strong></article>
        <article className="admin-stat"><span>Published</span><strong>{published ?? 0}</strong></article>
        <article className="admin-stat"><span>Drafts</span><strong>{drafts ?? 0}</strong></article>
      </section>

      <section className="admin-panel">
        <h2>Recently updated</h2>
        {recent?.length ? (
          <div className="admin-table-wrap">
            <table className="admin-table admin-table--overview">
              <thead><tr><th>Product</th><th>Status</th><th>Last updated</th><th>Action</th></tr></thead>
              <tbody>
                {recent.map(product => (
                  <tr key={product.id}>
                    <td>{product.name}</td>
                    <td><span className={"admin-pill" + (product.status === "draft" ? " admin-pill--draft" : "")}>{product.status}</span></td>
                    <td>{new Date(product.updated_at).toLocaleDateString("en-IN")}</td>
                    <td><Link href={"/admin/products/" + product.id}>Edit →</Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : <p className="admin-empty">No products yet. Add your first product to get started.</p>}
      </section>
    </>
  );
}
