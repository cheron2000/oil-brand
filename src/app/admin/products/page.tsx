import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function AdminProductsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const { data: products, error } = await supabase.from("products")
    .select("id,name,slug,category,status,updated_at,images")
    .order("updated_at", { ascending: false });

  return (
    <>
      <header className="admin-page-head">
        <div>
          <p className="admin-eyebrow">CATALOGUE</p>
          <h1>Products</h1>
          <p className="admin-muted">Create, edit and control what appears on the public website.</p>
        </div>
        <Link className="admin-button admin-button--primary" href="/admin/products/new">+ Add product</Link>
      </header>
      <section className="admin-panel">
        {error ? <div className="admin-alert">{error.message}</div> : products?.length ? (
          <div className="admin-table-wrap">
            <table className="admin-table admin-table--products">
              <thead><tr><th>Product</th><th>Category</th><th>Status</th><th>Images</th><th>Action</th></tr></thead>
              <tbody>
                {products.map(product => (
                  <tr key={product.id}>
                    <td><strong>{product.name}</strong><br /><span className="admin-help">/{product.slug}</span></td>
                    <td>{product.category}</td>
                    <td><span className={"admin-pill" + (product.status === "draft" ? " admin-pill--draft" : "")}>{product.status}</span></td>
                    <td>{Array.isArray(product.images) ? product.images.length : 0}</td>
                    <td><Link href={"/admin/products/" + product.id}>Edit →</Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : <p className="admin-empty">No products found.</p>}
      </section>
    </>
  );
}
