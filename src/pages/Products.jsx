import { useMemo, useState } from "react";
import { Plus, RefreshCw, Search, ArrowUpDown, Pencil, Trash2, Package, SlidersHorizontal } from "lucide-react";
import LoadingSkeleton from "../components/LoadingSkeleton";
import EmptyState from "../components/EmptyState";

const money = (value) => new Intl.NumberFormat("en-PK", { style: "currency", currency: "PKR", maximumFractionDigits: 0 }).format(Number(value) || 0);

export default function Products({ products, loading, search, setSearch, onAdd, onEdit, onDelete, onRefresh, error }) {
  const [sort, setSort] = useState("newest");
  const [filter, setFilter] = useState("all");
  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      const query = search.trim().toLowerCase();
      const matchesSearch = !query || [p.name, p.description, String(p.id), String(p.price)].some((v) => String(v ?? "").toLowerCase().includes(query));
      const matchesFilter = filter === "all" || (filter === "priced" ? Number(p.price) > 0 : Number(p.price) === 0);
      return matchesSearch && matchesFilter;
    });
    return [...list].sort((a, b) => {
      if (sort === "name") return String(a.name).localeCompare(String(b.name));
      if (sort === "price-low") return Number(a.price) - Number(b.price);
      if (sort === "price-high") return Number(b.price) - Number(a.price);
      if (sort === "oldest") return products.indexOf(a) - products.indexOf(b);
      return products.indexOf(b) - products.indexOf(a);
    });
  }, [products, search, sort, filter]);

  return <div className="page-content">
    <section className="page-intro-row"><div><div className="eyebrow">CATALOG MANAGEMENT</div><h2>All products</h2>
      <p>Manage, organize and keep your product catalog up to date.</p></div>
      <div className="welcome-actions"><button className="btn btn-ghost" onClick={onRefresh}><RefreshCw size={15} /> Refresh</button>
        <button className="btn btn-primary" onClick={onAdd}><Plus size={16} /> Add product</button></div></section>

    <section className="panel catalog-panel">
      <div className="catalog-toolbar"><div className="catalog-count"><div className="catalog-count-icon"><Package size={18} /></div><div><strong>{products.length} products</strong><span>Live catalog inventory</span></div></div>
        <div className="catalog-controls"><label className="table-search"><Search size={16} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search catalog..." /></label>
          <label className="select-wrap"><SlidersHorizontal size={15} /><select value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Filter products">
            <option value="all">All prices</option><option value="priced">Priced</option><option value="free">Zero price</option></select></label>
          <label className="select-wrap sort-select"><ArrowUpDown size={15} /><select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort products">
            <option value="newest">Newest first</option><option value="oldest">Oldest first</option><option value="name">Name A–Z</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option></select></label></div>
      </div>
      {error && <div className="inline-error">{error}</div>}
      {loading ? <LoadingSkeleton /> : filtered.length ? <div className="table-wrap"><table className="product-table">
        <thead><tr><th>PRODUCT</th><th>DESCRIPTION</th><th>PRICE</th><th>PRODUCT ID</th><th className="actions-heading">ACTIONS</th></tr></thead>
        <tbody>{filtered.map((product) => <tr key={product._id || product.id}>
          <td><div className="table-product"><img src={product.image} alt={product.name} onError={(e) => { e.currentTarget.src = "https://placehold.co/100x100/f1f3f8/8792a2?text=Item"; }} />
            <div><strong>{product.name}</strong><span>Catalog item</span></div></div></td>
          <td><div className="description-cell" title={product.description}>{product.description}</div></td>
          <td><strong className="price-cell">{money(product.price)}</strong></td>
          <td><span className="id-chip">#{product.id}</span></td>
          <td><div className="row-actions"><button className="row-action edit-action" onClick={() => onEdit(product)} title="Edit product" aria-label={`Edit ${product.name}`}><Pencil size={16} /></button>
            <button className="row-action delete-action" onClick={() => onDelete(product)} title="Delete product" aria-label={`Delete ${product.name}`}><Trash2 size={16} /></button></div></td>
        </tr>)}</tbody></table></div> :
        <EmptyState title={search || filter !== "all" ? "No matching products" : "No products in your catalog"}
          description={search || filter !== "all" ? "Try changing your search or filters." : "Your database returned no products. Add your first product to get started."}
          onAdd={onAdd} action={!search && filter === "all"} />}
      <div className="table-footer"><span>Showing <strong>{filtered.length}</strong> of <strong>{products.length}</strong> products</span><span className="live-indicator"><i /> LIVE DATABASE</span></div>
    </section>
  </div>;
}
