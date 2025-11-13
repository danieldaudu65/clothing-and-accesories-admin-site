import React, { useState, ChangeEvent } from "react";
import { toast } from "react-hot-toast";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { apiRequest } from "../utils/apiRequest";
import Loader from "../components/Loader";
import { upload } from "../assets";

interface ImageData {
  public_id: string;
  url: string;
}

interface ProductData {
  name: string;
  newproductPrice: string;
  oldproductPrice: string;
  images: ImageData[];
  sizes?: string[];
  colors?: string[];
}

const AddProduct: React.FC = () => {
  const [images, setImages] = useState<(File | null)[]>([null, null, null, null, null]); // 5 slots
  const [productData, setProductData] = useState<ProductData>({
    name: "",
    newproductPrice: "",
    oldproductPrice: "",
    images: [],
    sizes: [],
    colors: [],
  });

  const [loading, setLoading] = useState(false);

  const handleImageSelect = (e: ChangeEvent<HTMLInputElement>, index: number) => {
    if (e.target.files && e.target.files[0]) {
      const updated = [...images];
      updated[index] = e.target.files[0];
      setImages(updated);
    }
  };


  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setProductData({ ...productData, [e.target.name]: e.target.value });
  };


  const [sizeInput, setSizeInput] = useState("");
  const [colorInput, setColorInput] = useState("");

  const handleAddSize = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && sizeInput.trim() !== "") {
      e.preventDefault();
      if (!productData.sizes.includes(sizeInput.trim())) {
        setProductData({
          ...productData,
          sizes: [...productData.sizes, sizeInput.trim()],
        });
      }
      setSizeInput("");
    }
  };

  const handleAddColor = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && colorInput.trim() !== "") {
      e.preventDefault();
      if (!productData.colors.includes(colorInput.trim())) {
        setProductData({
          ...productData,
          colors: [...productData.colors, colorInput.trim()],
        });
      }
      setColorInput("");
    }
  };

  const removeSize = (size: string) => {
    setProductData({
      ...productData,
      sizes: productData.sizes.filter((s) => s !== size),
    });
  };

  const removeColor = (color: string) => {
    setProductData({
      ...productData,
      colors: productData.colors.filter((c) => c !== color),
    });
  };

  const addProduct = async () => {
    const validImages = images.filter((img): img is File => img !== null);
    if (!productData.name || !productData.newproductPrice || validImages.length === 0) {
      toast.error("Please fill all fields and upload at least one image!");
      return;
    }

    setLoading(true);
    try {
      const uploadedImages: ImageData[] = [];

      for (const file of validImages) {
        const formData = new FormData();
        formData.append("product", file);

        const uploadRes = await fetch("http://localhost:4000/upload", {
          method: "POST",
          body: formData,
        });

        const uploadData = await uploadRes.json();
        if (uploadData.success) {
          uploadedImages.push({
            public_id: uploadData.public_id,
            url: uploadData.url,
          });
        }
      }

      const token = localStorage.getItem("auth-token");
      const body = {
        ...productData,
        oldproductPrice: Number(productData.oldproductPrice),
        newproductPrice: Number(productData.newproductPrice),
        images: uploadedImages,
      };

      const { success, data } = await apiRequest("/admin_product/addproduct", {
        method: "POST",
        body,
        token,
      });

      if (success) {
        toast.success(data.msg || "Product added successfully!");
        setProductData({
          name: "",
          newproductPrice: "",
          oldproductPrice: "",
          images: [],
        });
        setImages([null, null, null, null, null]);
      } else {
        toast.error("Failed to add product");
      }
    } catch (error) {
      console.error("Add product error:", error);
      toast.error("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <>
      <Navbar />
      <div className="flex flex-col items-center py-10 min-h-screen bg-gray-50">
        <h1 className="text-2xl font-bold mb-2 text-gray-800">Add A Product</h1>
        <p className="text-gray-500 mb-6">Upload up to 5 product images</p>

        <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-6">
          {/* Product Info Inputs */}
          <input
            value={productData.name}
            onChange={handleChange}
            type="text"
            name="name"
            placeholder="Product Name"
            className="w-full border border-gray-300 rounded-xl p-3 mb-4"
          />
          <input
            value={productData.oldproductPrice}
            onChange={handleChange}
            type="text"
            name="oldproductPrice"
            placeholder="Old Price"
            className="w-full border border-gray-300 rounded-xl p-3 mb-4"
          />
          <input
            value={productData.newproductPrice}
            onChange={handleChange}
            type="text"
            name="newproductPrice"
            placeholder="New Price"
            className="w-full border border-gray-300 rounded-xl p-3 mb-4"
          />

          {/* Sizes Input */}
          <div className="mb-4">
            <label className="block mb-2 font-semibold">Sizes</label>
            <div className="flex flex-wrap items-center gap-2 border border-gray-300 rounded-xl p-3">
              {productData.sizes?.map((size) => (
                <div
                  key={size}
                  className="flex items-center bg-gray-200 px-3 py-1 rounded-full text-sm font-medium"
                >
                  {size}
                  <button
                    onClick={() => removeSize(size)}
                    className="ml-2 text-red-500 hover:text-red-700 font-bold"
                  >
                    ×
                  </button>
                </div>
              ))}
              <input
                type="text"
                value={sizeInput}
                onChange={(e) => setSizeInput(e.target.value)}
                onKeyDown={handleAddSize}
                placeholder="Type and press Enter..."
                className="flex-1 border-none outline-none bg-transparent p-1"
              />
            </div>
          </div>

          {/* Colors Input */}
          {/* Colors Input */}
          <div className="mb-6">
            <label className="block mb-2 font-semibold">Colors</label>
            <div className="flex flex-wrap items-center gap-2 border border-gray-300 rounded-xl p-3">
              {productData.colors?.map((color) => {
                const backgroundColor = color.toLowerCase(); // use color name for background
                // Determine text color for contrast
                const textColor =
                  ["black", "navy", "purple", "red", "blue", "green"].includes(backgroundColor)
                    ? "text-white"
                    : "text-black";

                return (
                  <div
                    key={color}
                    className={`flex items-center px-3 py-1 rounded-full text-sm font-medium ${textColor}`}
                    style={{ backgroundColor }}
                  >
                    {color}
                    <button
                      onClick={() => removeColor(color)}
                      className={`ml-2 font-bold ${textColor}`}
                    >
                      ×
                    </button>
                  </div>
                );
              })}
              <input
                type="text"
                value={colorInput}
                onChange={(e) => setColorInput(e.target.value)}
                onKeyDown={handleAddColor}
                placeholder="Type and press Enter..."
                className="flex-1 border-none outline-none bg-transparent p-1"
              />
            </div>
          </div>




          {/* Image Upload Section */}
          <div className="flex flex-col items-center mb-6">
            {/* Main Image Slot */}
            <div className="w-full h-48 border-2 border-dashed border-gray-300 rounded-xl flex items-center justify-center mb-4 overflow-hidden relative">
              <label htmlFor="file-main" className="cursor-pointer w-full h-full flex items-center justify-center">
                {images[0] ? (
                  <img
                    src={URL.createObjectURL(images[0])}
                    alt="Main Preview"
                    className="w-full h-full object-cover rounded-xl"
                  />
                ) : (
                  <div className="text-gray-500 flex flex-col items-center">
                    <img src={upload} alt="Upload icon" className="w-10 mb-2" />
                    <span>Main Product Image</span>
                  </div>
                )}
              </label>
              <input
                id="file-main"
                type="file"
                accept="image/*"
                onChange={(e) => handleImageSelect(e, 0)}
                className="hidden"
              />
            </div>

            {/* Thumbnail Slots */}
            <div className="grid grid-cols-5 gap-2">
              {images.slice(1).map((img, i) => (
                <div
                  key={i + 1}
                  className="w-16 h-16 border-2 border-dashed border-gray-300 rounded-lg overflow-hidden flex items-center justify-center"
                >
                  <label htmlFor={`file-${i + 1}`} className="cursor-pointer w-full h-full flex items-center justify-center">
                    {img ? (
                      <img src={URL.createObjectURL(img)} className="w-full h-full object-cover" alt="thumb" />
                    ) : (
                      <img src={upload} alt="Add" className="w-6 opacity-70" />
                    )}
                  </label>
                  <input
                    id={`file-${i + 1}`}
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageSelect(e, i + 1)}
                    className="hidden"
                  />
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={addProduct}
            disabled={loading}
            className="w-full bg-black text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition disabled:opacity-60"
          >
            Add Product
          </button>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default AddProduct;
