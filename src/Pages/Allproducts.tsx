import React, { useEffect, useState } from "react";
import { FaTimes } from "react-icons/fa";
import { toast } from "react-hot-toast";
import { apiRequest } from "../utils/apiRequest";
import Loader from "../components/Loader";

interface Product {
  id: number;
  name: string;
  images: { public_id: string; url: string }[];
  oldproductPrice: number;
  newproductPrice: number;
}

const AllProducts: React.FC = () => {
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  // ✅ Fetch all products
  const fetchProducts = async ({ showLoading = true } = {}) => {
    if (showLoading) setLoading(true);
    try {
      const { success, data } = await apiRequest("/admin_product/all_product", {
        method: "GET",
        showLoading,
      });

      if (success && Array.isArray(data.all_products)) {
        setAllProducts(data.all_products);
      } else {
        toast.error(data?.msg || "Failed to load products");
      }
    } catch (error) {
      console.error("Error fetching products:", error);
      toast.error("Error fetching products");
    } finally {
      if (showLoading) setLoading(false);
    }
  };

  // ✅ Remove product
  const removeProduct = async (id: number) => {
    const confirmDelete = window.confirm("Are you sure you want to remove this product?");
    if (!confirmDelete) return;

    try {
      setLoading(true);
      const { success, data } = await apiRequest("/admin_product/removeproduct", {
        method: "POST",
        body: { id },
        showSuccess: false,
      });

      if (success) {
        toast.success(data?.msg || "Product removed successfully");
        fetchProducts({ showLoading: false });
      } else {
        toast.error(data?.msg || "Failed to remove product");
      }
    } catch (error) {
      console.error("Error removing product:", error);
      toast.error("Error removing product");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Fetch products on mount
  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 px-4 sm:px-6 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-md sm:text-3xl font-extrabold text-indigo-600">
            All Products
          </h1>
        </div>

        <div className="overflow-x-auto bg-white shadow-md rounded-2xl p-4 sm:p-6">
          {/* Header */}
          <div className="hidden sm:grid grid-cols-5 text-sm font-semibold text-gray-600 border-b pb-2">
            <p>Product</p>
            <p>Title</p>
            <p>Old Price</p>
            <p>New Price</p>
            <p>Remove</p>
          </div>

          {/* Loading / Empty States */}
          {loading ? (
            <Loader />
          ) : allProducts.length === 0 ? (
            <p className="text-center py-6 text-gray-500 text-sm sm:text-base">
              No products found.
            </p>
          ) : (
            allProducts.map((product) => (
              <div
                key={product.id}
                className="flex items-center gap-4 justify-between md:grid grid-cols-2 sm:grid-cols-5 text-gray-700 py-3 border-b hover:bg-gray-50 transition text-sm sm:text-base"
              >
                {/* Product Image */}
                <div className="flex items-center justify-between gap-3 col-span-2 sm:col-span-1">
                  <img
                    src={
                      product.images && product.images.length > 0
                        ? product.images[0].url
                        : "https://via.placeholder.com/150"
                    }
                    alt={product.name}
                    className="w-12 h-12 sm:w-14 sm:h-14 object-cover rounded-lg"
                  />
                  <p className="font-medium sm:hidden">{product.name}</p>
                </div>

                {/* Product Info */}
                <p className="hidden sm:block">{product.name}</p>
                <p className="text-gray-500">${product.oldproductPrice}</p>
                <p className="text-gray-800 font-medium">${product.newproductPrice}</p>

                {/* Remove Button */}
                <FaTimes
                  className="text-red-500 cursor-pointer hover:text-red-700 mx-auto"
                  onClick={() => removeProduct(product.id)}
                />
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default AllProducts;
