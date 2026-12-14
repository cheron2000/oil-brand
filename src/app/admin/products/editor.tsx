"use client";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { createClient } from "@/lib/supabase/client";
import { saveProduct, deleteProduct, type ProductInput } from "@/app/admin/actions";
import type { ProductImage } from "@/lib/products";

type InitialProduct = Partial<ProductInput> & { id?: string };

const slugify = (v: string) =>
  v.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function ProductEditor({ initial, categories }: { initial?: InitialProduct; categories: string[] }) {
  const router = useRouter();
  const [busy, startTransition] = useTransition();
  const [name, setName] = useState(initial?.name ?? "");
  const [slug, setSlug] = useState(initial?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(initial?.slug));
  const [category, setCategory] = useState(initial?.category ?? categories[0] ?? "Cooking oil");
  const [summary, setSummary] = useState(initial?.summary ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [colour, setColour] = useState<ProductInput["colour"]>(initial?.colour ?? "gold");
  const [packs, setPacks] = useState((initial?.packSizes ?? ["Custom pack sizes"]).join(", "));
  const [price, setPrice] = useState(initial?.price?.toString() ?? "");
  const [priceUnit, setPriceUnit] = useState(initial?.priceUnit ?? "litre");
  const [extractionNote, setExtractionNote] = useState(initial?.extractionNote ?? "");
  const [status, setStatus] = useState<"draft" | "published">(initial?.status ?? "draft");
  const [images, setImages] = useState<ProductImage[]>(initial?.images ?? []);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function uploadFiles(files: FileList | null) {
    if (!files?.length) return;
    setError("");
    setNotice("Uploading images…");
    try {
      const supabase = createClient();
      const { data: { user }, error: authError } = await supabase.auth.getUser();
      if (authError || !user) throw new Error("Your session expired. Sign in again.");

      const added: ProductImage[] = [];
      for (const file of Array.from(files)) {
        if (!file.type.startsWith("image/")) throw new Error(file.name + " is not an image.");
        if (file.size > 5 * 1024 * 1024) throw new Error(file.name + " exceeds the 5 MB limit.");
        const path = user.id + "/" + crypto.randomUUID() + "-" + file.name.replace(/[^a-zA-Z0-9._-]/g, "-");
        const { error: uploadError } = await supabase.storage
          .from("product-images")
          .upload(path, file, { cacheControl: "3600", upsert: false });
        if (uploadError) throw new Error(uploadError.message);
        const { data } = supabase.storage.from("product-images").getPublicUrl(path);
        added.push({ url: data.publicUrl, path, alt: name || "Product photograph" });
      }
      setImages((current) => [...current, ...added]);
      setNotice(added.length + " image(s) uploaded.");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Image upload failed.");
      setNotice("");
    }
  }

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setNotice("");
    const input: ProductInput = {
      id: initial?.id,
      name,
      slug: slug || slugify(name),
      category,
      summary,
      description,
      colour,
      packSizes: packs.split(",").map((v) => v.trim()).filter(Boolean),
      price: price.trim() ? Number(price) : null,
      priceUnit,
      extractionNote,
      status,
      images,
    };
    startTransition(async () => {
      try {
        await saveProduct(input);
        router.push("/admin/products");
        router.refresh();
      } catch (e) {
        setError(e instanceof Error ? e.message : "Could not save product.");
      }
    });
  }

  function remove() {
    if (!initial?.id || !window.confirm("Delete this product permanently?")) return;
    startTransition(async () => {
      try {
        await deleteProduct(initial.id!);
        router.push("/admin/products");
        router.refresh();
      } catch (e) {
        setError(e instanceof Error ? e.message : "Delete failed.");
      }
    });
  }

  return (
    <form className="admin-product-grid" onSubmit={submit}>
      <div className="admin-panel">
        <h2>Product details</h2>

        <div className="admin-form-grid">
          <label>
            Product name
            <input
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (!slugTouched) setSlug(slugify(e.target.value));
              }}
              required
            />
          </label>
          <label>
            URL slug
            <input
              value={slug}
              onChange={(e) => {
                setSlugTouched(true);
                setSlug(slugify(e.target.value));
              }}
              required
            />
          </label>
          <label>
            Category
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              {categories.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          <label>
            Visual theme
            <select value={colour} onChange={(e) => setColour(e.target.value as ProductInput["colour"])}>
              <option value="gold">Gold</option>
              <option value="green">Green</option>
              <option value="rose">Rose</option>
              <option value="amber">Amber</option>
            </select>
          </label>
        </div>

        <div className="admin-form-section">
          <p className="admin-section-title">Copy &amp; Description</p>
          <div className="admin-form-grid">
            <label className="admin-form-full">
              Short summary
              <input value={summary} onChange={(e) => setSummary(e.target.value)} required />
            </label>
            <label className="admin-form-full">
              Description
              <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={4} />
            </label>
            <label className="admin-form-full">
              Extraction / processing note
              <input value={extractionNote} onChange={(e) => setExtractionNote(e.target.value)} />
            </label>
          </div>
        </div>

        <div className="admin-form-section">
          <p className="admin-section-title">Pricing &amp; Packaging</p>
          <div className="admin-form-grid">
            <label className="admin-form-full">
              Pack sizes (comma separated)
              <input
                value={packs}
                onChange={(e) => setPacks(e.target.value)}
                placeholder="500 ml, 1 litre, 5 litre"
              />
            </label>
            <label>
              Price (INR — blank for quote-only)
              <input type="number" min="0" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} />
            </label>
            <label>
              Price unit
              <input value={priceUnit} onChange={(e) => setPriceUnit(e.target.value)} placeholder="litre" />
            </label>
          </div>
        </div>

        <div className="admin-form-section">
          <p className="admin-section-title">Visibility</p>
          <div className="admin-form-grid">
            <label className="admin-form-full">
              Product status
              <select value={status} onChange={(e) => setStatus(e.target.value as "draft" | "published")}>
                <option value="draft">Draft — hidden from visitors</option>
                <option value="published">Published — visible on website</option>
              </select>
            </label>
          </div>
        </div>
      </div>

      <div className="admin-panel">
        <h2>Product photographs</h2>
        <label className="admin-form">
          Upload images
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,image/avif"
            multiple
            onChange={(e) => void uploadFiles(e.target.files)}
          />
        </label>
        <p className="admin-help">JPG, PNG, WebP or AVIF. Maximum 5 MB per image.</p>
        <div className="admin-image-list">
          {images.map((img, index) => (
            <div className="admin-image-item" key={img.path}>
              <Image src={img.url} alt={img.alt || name} fill sizes="(max-width: 560px) 50vw, 160px" unoptimized />
              <button
                type="button"
                aria-label="Remove image"
                onClick={() => setImages((current) => current.filter((_, i) => i !== index))}
              >
                ×
              </button>
            </div>
          ))}
        </div>
        <p className="admin-help">First image is the cover image. To change order, remove and re-upload.</p>
        <div className="admin-actions" style={{ marginTop: 22 }}>
          <button className="admin-button admin-button--primary" disabled={busy}>
            {busy ? "Saving…" : initial?.id ? "Save changes" : "Create product"}
          </button>
          <Link className="admin-button admin-button--secondary" href="/admin/products">
            Cancel
          </Link>
          {initial?.id ? (
            <button type="button" className="admin-button admin-button--danger" onClick={remove} disabled={busy}>
              Delete
            </button>
          ) : null}
        </div>
        {notice ? <p className="admin-success">{notice}</p> : null}
        {error ? <p className="admin-alert">{error}</p> : null}
      </div>
    </form>
  );
}
