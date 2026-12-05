import { PackageSearch, Plus } from "lucide-react";

export default function EmptyState({ title = "No products yet", description = "Add your first product to start building your catalog.", onAdd, action = true }) {
  return <div className="empty-state"><div className="empty-icon"><PackageSearch size={28} /></div>
    <h3>{title}</h3><p>{description}</p>
    {action && <button className="btn btn-primary" onClick={onAdd}><Plus size={16} /> Add your first product</button>}
  </div>;
}
