import { AlertTriangle, LoaderCircle, Trash2, X } from "lucide-react";

export default function DeleteConfirmation({ product, onClose, onConfirm, deleting }) {
  if (!product) return null;
  return <div className="modal-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget && !deleting) onClose(); }}>
    <section className="confirm-modal" role="dialog" aria-modal="true" aria-labelledby="delete-title">
      <button className="icon-button confirm-close" onClick={onClose} disabled={deleting} aria-label="Close"><X size={19} /></button>
      <div className="danger-icon"><AlertTriangle size={24} /></div>
      <h2 id="delete-title">Delete this product?</h2>
      <p>You are about to remove <strong>{product.name}</strong> from your catalog. This action cannot be undone.</p>
      <div className="confirm-product"><img src={product.image} alt="" onError={(e) => { e.currentTarget.style.visibility = "hidden"; }} />
        <div><strong>{product.name}</strong><span>Product ID: {product.id}</span></div></div>
      <div className="confirm-actions"><button className="btn btn-ghost" onClick={onClose} disabled={deleting}>Keep product</button>
        <button className="btn btn-danger" onClick={onConfirm} disabled={deleting}>{deleting ? <LoaderCircle className="spin" size={16} /> : <Trash2 size={16} />}{deleting ? "Deleting..." : "Delete product"}</button></div>
    </section>
  </div>;
}
