import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:3000",
  headers: { "Content-Type": "application/json" },
  timeout: 15000
});

export async function getProducts() {
  const response = await api.get("/products");
  return Array.isArray(response.data) ? response.data : [];
}

export async function addProduct(productData) {
  const response = await api.post("/products", productData);
  return response.data;
}

export async function updateProduct(mongoId, productData) {
  if (!mongoId) throw new Error("This product is missing its MongoDB _id.");
  const response = await api.put(`/products/${encodeURIComponent(mongoId)}`, productData);
  return response.data;
}

export async function deleteProduct(customProductId) {
  if (customProductId === undefined || customProductId === null) {
    throw new Error("This product is missing its custom numeric id.");
  }
  // The existing server deletes with findOneAndDelete({ id: req.params.id }).
  const response = await api.delete(`/products/${encodeURIComponent(customProductId)}`);
  return response.data;
}

export async function checkApiConnection() {
  const response = await api.get("/products");
  return Array.isArray(response.data);
}

export function getApiError(error) {
  return error?.response?.data?.message ||
    error?.response?.data?.error ||
    error?.message ||
    "Something went wrong. Please try again.";
}
