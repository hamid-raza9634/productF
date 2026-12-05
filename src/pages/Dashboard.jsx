import { ArrowUpRight, Package, Wallet, Tags, Sparkles, ArrowRight, Plus, RefreshCw } from "lucide-react";
import StatCard from "../components/StatCard";
import EmptyState from "../components/EmptyState";

const money = (value) => new Intl.NumberFormat("en-PK", {
  style: "currency", currency: "PKR", maximumFractionDigits: 0
}).format(Number(value) || 0);

export default function Dashboard({ products, loading, onAdd, onViewAll, onRefresh }) {
  const total = products.length;
  const inventory = products.reduce((sum, item) => sum + (Number(item.price) || 0), 0);
  const average = total ? inventory / total : 0;
  const latest = products.length ? products[products.length - 1] : null;

  return <div className="page-content">
    <section className="welcome-row"><div><div className="eyebrow">YOUR CATALOG AT A GLANCE</div>
      <h2>Good to see you again<span className="welcome-period">.</span></h2>
      <p>Here’s what’s happening across your product workspace.</p></div>
      <div className="welcome-actions"><button className="btn btn-ghost" onClick={onRefresh}><RefreshCw size={15} /> Refresh</button>
        <button className="btn btn-primary" onClick={onAdd}><Plus size={16} /> Add product</button></div>
    </section>

    <section className="stats-grid">
      <StatCard label="Total products" value={loading ? "—" : total.toLocaleString()} note="Products in your catalog" icon={Package} accent="blue" />
      <StatCard label="Inventory value" value={loading ? "—" : money(inventory)} note="Combined product value" icon={Wallet} accent="violet" compact />
      <StatCard label="Average price" value={loading ? "—" : money(average)} note="Average price per product" icon={Tags} accent="green" compact />
      <StatCard label="Catalog status" value={loading ? "Loading" : total ? "Active" : "Empty"} note={loading ? "Syncing with database" : total ? "Your products are synced" : "Add your first product"} icon={Sparkles} accent="amber" />
    </section>

    <section className="dashboard-lower">
      <div className="panel recent-panel">
        <div className="panel-heading"><div><div className="eyebrow">CATALOG</div><h3>Recently added</h3></div>
          <button className="text-button" onClick={onViewAll}>View all <ArrowRight size={15} /></button></div>
        {loading ? <div className="recent-loading"><div className="skeleton skeleton-image" /><div><div className="skeleton skeleton-line wide" /><div className="skeleton skeleton-line short" /></div></div> :
          latest ? <div className="latest-product"><img src={latest.image} alt={latest.name} onError={(e) => { e.currentTarget.src = "https://placehold.co/120x120/f1f3f8/8792a2?text=Product"; }} />
            <div className="latest-info"><span className="product-status"><i /> LATEST IN CATALOG</span><h4>{latest.name}</h4><p>{latest.description}</p><strong>{money(latest.price)}</strong></div>
            <button className="latest-arrow" onClick={onViewAll} aria-label="View all products"><ArrowUpRight size={19} /></button>
          </div> : <EmptyState title="Your catalog is waiting" description="Add a product and it will appear here." onAdd={onAdd} />}
      </div>
      <div className="panel quick-panel"><div className="eyebrow">QUICK ACTIONS</div><h3>Keep things moving</h3><p>Manage your catalog without leaving your workspace.</p>
        <button className="quick-action" onClick={onAdd}><div className="quick-action-icon"><Plus size={18} /></div><span><strong>Add a product</strong><small>Create a new catalog entry</small></span><ArrowRight size={17} /></button>
        <button className="quick-action" onClick={onViewAll}><div className="quick-action-icon quick-purple"><Package size={18} /></div><span><strong>Browse products</strong><small>Search and manage your items</small></span><ArrowRight size={17} /></button>
      </div>
    </section>
    <div className="dashboard-footnote"><span className="footnote-dot" /> Statistics are calculated from the products returned by your database.</div>
  </div>;
}
