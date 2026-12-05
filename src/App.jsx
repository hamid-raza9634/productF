import { useCallback, useEffect, useState } from "react";
import { CheckCircle2, CircleAlert, Package, RefreshCw } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import ProductModal from "./components/ProductModal";
import DeleteConfirmation from "./components/DeleteConfirmation";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import Settings from "./pages/Settings";
import { addProduct, deleteProduct, getApiError, getProducts, updateProduct } from "./services/api";

const titles = { dashboard: "Overview", products: "Products", settings: "Settings" };

export default function App() {
  const [page, setPage] = useState("dashboard");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [apiError, setApiError] = useState("");
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [deletingProduct, setDeletingProduct] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem("northstar-theme") || "light"; } catch { return "light"; }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("northstar-theme", theme); } catch { /* storage is optional */ }
  }, [theme]);

  const refreshProducts = useCallback(async (quiet = false) => {
    if (quiet) setRefreshing(true);
    else setLoading(true);
    setApiError("");
    try {
      const data = await getProducts();
      setProducts(data);
      return data;
    } catch (error) {
      const message = getApiError(error);
      setApiError(message);
      if (!quiet) toast.error(`Could not load products: ${message}`);
      throw error;
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    refreshProducts().catch(() => {});
  }, [refreshProducts]);

  const openAdd = () => { setEditingProduct(null); setModalOpen(true); };
  const openEdit = (product) => { setEditingProduct(product); setModalOpen(true); };
  const closeModal = () => { if (!modalOpen) return; setModalOpen(false); setEditingProduct(null); };

  const handleSave = async (data) => {
    try {
      if (editingProduct) {
        // UPDATE must use MongoDB's _id, not the custom numeric id.
        await updateProduct(editingProduct._id, data);
        toast.success("Product updated successfully.");
      } else {
        await addProduct(data);
        toast.success("Product added successfully.");
      }
      setModalOpen(false);
      setEditingProduct(null);
      await refreshProducts(true);
    } catch (error) {
      const message = getApiError(error);
      toast.error(message);
      throw error;
    }
  };

  const handleDelete = async () => {
    if (!deletingProduct) return;
    setDeleting(true);
    try {
      // DELETE must use the custom numeric product.id because the supplied server
      // calls findOneAndDelete({ id: req.params.id }).
      await deleteProduct(deletingProduct.id);
      toast.success("Product deleted successfully.");
      setDeletingProduct(null);
      await refreshProducts(true);
    } catch (error) {
      toast.error(getApiError(error));
    } finally {
      setDeleting(false);
    }
  };

  const toggleTheme = () => setTheme((current) => current === "light" ? "dark" : "light");

  return <div className="app-shell">
    <Sidebar page={page} setPage={setPage} collapsed={collapsed} setCollapsed={setCollapsed}
      mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} onAdd={openAdd} />
    <main className={`main-area ${collapsed ? "main-collapsed" : ""}`}>
      <Navbar title={titles[page]} search={search} setSearch={setSearch} theme={theme}
        toggleTheme={toggleTheme} openMobile={() => setMobileOpen(true)} />
      {apiError && <div className="connection-banner"><CircleAlert size={17} /><span><strong>Backend unavailable.</strong> {apiError} Check that your existing server is running at {import.meta.env.VITE_API_BASE_URL || "http://localhost:3000"}.</span>
        <button onClick={() => refreshProducts().catch(() => {})}><RefreshCw size={14} /> Retry</button></div>}
      {page === "dashboard" && <Dashboard products={products} loading={loading} onAdd={openAdd} onViewAll={() => setPage("products")} onRefresh={() => refreshProducts(true).catch(() => {})} />}
      {page === "products" && <Products products={products} loading={loading || refreshing} search={search} setSearch={setSearch}
        onAdd={openAdd} onEdit={openEdit} onDelete={setDeletingProduct} onRefresh={() => refreshProducts(true).catch(() => {})} error="" />}
      {page === "settings" && <Settings theme={theme} toggleTheme={toggleTheme} />}
      <footer className="app-footer"><span>© {new Date().getFullYear()} Northstar Product Studio</span><span><i className="footer-status" /> Connected workspace</span></footer>
    </main>

    <ProductModal open={modalOpen} product={editingProduct} onClose={closeModal} onSubmit={handleSave} />
    <DeleteConfirmation product={deletingProduct} onClose={() => !deleting && setDeletingProduct(null)}
      onConfirm={handleDelete} deleting={deleting} />
    <Toaster position="top-right" toastOptions={{ duration: 3500, style: { borderRadius: "12px", fontSize: "13px", fontWeight: 600 } }} />
  </div>;
}
