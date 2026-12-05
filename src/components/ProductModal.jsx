import { useEffect, useState } from "react";
import { X, Image as ImageIcon, LoaderCircle, Save, Plus } from "lucide-react";
import toast from "react-hot-toast";

const blank = { id: "", name: "", description: "", image: "", price: "" };

function validate(values) {
  const errors = {};
  if (values.id === "" || !Number.isFinite(Number(values.id))) errors.id = "Enter a valid numeric product ID.";
  if (!values.name.trim()) errors.name = "Product name is required.";
  if (!values.description.trim()) errors.description = "Description is required.";
  if (!values.image.trim()) errors.image = "Image URL is required.";
  else {
    try {
      const url = new URL(values.image);
      if (!["http:", "https:"].includes(url.protocol)) throw new Error();
    } catch { errors.image = "Enter a valid http or https image URL."; }
  }
  if (values.price === "" || !Number.isFinite(Number(values.price)) || Number(values.price) < 0) errors.price = "Enter a valid price (0 or higher).";
  return errors;
}

export default function ProductModal({ open, product, onClose, onSubmit }) {
  const [form, setForm] = useState(blank);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    if (open) {
      setForm(product ? {
        id: String(product.id ?? ""),
        name: product.name ?? "",
        description: product.description ?? "",
        image: product.image ?? "",
        price: String(product.price ?? "")
      } : blank);
      setErrors({});
      setImageFailed(false);
      setSaving(false);
    }
  }, [open, product]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e) => { if (e.key === "Escape" && !saving) onClose(); };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, saving, onClose]);

  if (!open) return null;

  const update = (key, value) => {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
    if (key === "image") setImageFailed(false);
  };

  const submit = async (e) => {
    e.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      toast.error("Please check the highlighted fields.");
      return;
    }
    setSaving(true);
    try {
      await onSubmit({
        id: Number(form.id),
        name: form.name.trim(),
        description: form.description.trim(),
        image: form.image.trim(),
        price: Number(form.price)
      });
    } catch {
      // Parent displays the API error toast.
    } finally {
      setSaving(false);
    }
  };

  const field = (key, label, placeholder, type = "text") => (
    <div className="form-field">
      <label htmlFor={`product-${key}`}>{label}<span>*</span></label>
      <input id={`product-${key}`} type={type} value={form[key]} placeholder={placeholder}
        onChange={(e) => update(key, e.target.value)} aria-invalid={Boolean(errors[key])}
        min={type === "number" ? "0" : undefined} step={key === "price" ? "0.01" : "1"} />
      {errors[key] && <small className="field-error">{errors[key]}</small>}
    </div>
  );

  return <div className="modal-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget && !saving) onClose(); }}>
    <section className="product-modal" role="dialog" aria-modal="true" aria-labelledby="product-modal-title">
      <div className="modal-heading"><div><div className="eyebrow">{product ? "CATALOG / EDIT" : "CATALOG / NEW ENTRY"}</div>
        <h2 id="product-modal-title">{product ? "Edit product" : "Add a product"}</h2>
        <p>{product ? "Update the details for this catalog item." : "Add a new item to your product catalog."}</p></div>
        <button className="icon-button" onClick={onClose} disabled={saving} aria-label="Close modal"><X size={20} /></button>
      </div>
      <form onSubmit={submit}>
        <div className="modal-content">
          <div className="form-grid">
            {field("name", "Product name", "e.g. Studio headphones")}
            {field("id", "Product ID", "e.g. 101", "number")}
            <div className="form-field form-span"><label htmlFor="product-description">Description<span>*</span></label>
              <textarea id="product-description" rows="3" value={form.description} placeholder="Describe this product..."
                onChange={(e) => update("description", e.target.value)} aria-invalid={Boolean(errors.description)} />
              {errors.description && <small className="field-error">{errors.description}</small>}
            </div>
            <div className="form-field form-span"><label htmlFor="product-image">Image URL<span>*</span></label>
              <input id="product-image" value={form.image} placeholder="https://example.com/product.jpg"
                onChange={(e) => update("image", e.target.value)} aria-invalid={Boolean(errors.image)} />
              {errors.image && <small className="field-error">{errors.image}</small>}
            </div>
            {field("price", "Price", "e.g. 2500", "number")}
          </div>
          <div className="image-preview-panel"><div className="preview-label"><ImageIcon size={15} /> IMAGE PREVIEW</div>
            {form.image && !imageFailed ? <img src={form.image} alt="Product preview" onError={() => setImageFailed(true)} /> :
              <div className="preview-placeholder"><ImageIcon size={25} /><span>{imageFailed ? "Image could not be loaded" : "Your image preview will appear here"}</span></div>}
          </div>
        </div>
        <div className="modal-footer"><button type="button" className="btn btn-ghost" onClick={onClose} disabled={saving}>Cancel</button>
          <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? <LoaderCircle className="spin" size={16} /> : product ? <Save size={16} /> : <Plus size={16} />}
            {saving ? "Saving..." : product ? "Save changes" : "Create product"}</button>
        </div>
      </form>
    </section>
  </div>;
}
