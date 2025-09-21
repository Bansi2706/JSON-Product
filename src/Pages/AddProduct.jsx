import axios from "axios";
import React, { useState } from "react";
import { Link } from "react-router-dom";

const AddProduct = () => {
  const [product, setProduct] = useState({
    name: "",
    price: "",
    category: "",
    image: "",
    description: "",
  });

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !product.name ||
      !product.price ||
      !product.image ||
      !product.description ||
      !product.category
    ) {
      alert("⚠️ Fill all the fields!");
      return;
    }

    axios
      .post("http://localhost:7000/products", product)
      .then(() => {
        alert("✅ Product added!");
        setProduct({
          name: "",
          price: "",
          category: "",
          image: "",
          description: "",
        });
      })
      .catch(() => {
        alert("❌ Error adding product!");
      });
  };

  return (
    <>
      <div className="min-h-screen bg-gradient-to-r from-gray-700 via-gray-800 to-gray-900 flex items-center justify-center px-4">
        <div className="bg-white shadow-2xl rounded-2xl w-full max-w-4xl p-8">
          {/* Title */}
          <h2 className="text-3xl font-extrabold text-center text-gray-800 mb-6">
            ➕ Add New Product
          </h2>

          {/* Form */}
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Product Name */}
            <div>
              <label className="block font-semibold mb-1 text-gray-700">
                Product Name
              </label>
              <input
                type="text"
                placeholder="Enter product name"
                name="name"
                value={product.name}
                onChange={handleChange}
                className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              />
            </div>

            {/* Price */}
            <div>
              <label className="block font-semibold mb-1 text-gray-700">
                Price (₹)
              </label>
              <input
                type="number"
                placeholder="Enter price"
                name="price"
                value={product.price}
                onChange={handleChange}
                className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              />
            </div>

            {/* Category */}
            <div>
              <label className="block font-semibold mb-1 text-gray-700">
                Category
              </label>
              <input
                type="text"
                placeholder="Enter category"
                name="category"
                value={product.category}
                onChange={handleChange}
                className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              />
            </div>

            {/* Image Link */}
            <div>
              <label className="block font-semibold mb-1 text-gray-700">
                Image URL
              </label>
              <input
                type="text"
                placeholder="Paste product image link"
                name="image"
                value={product.image}
                onChange={handleChange}
                className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              />
            </div>

            {/* Description (full width row) */}
            <div className="md:col-span-2">
              <label className="block font-semibold mb-1 text-gray-700">
                Description
              </label>
              <textarea
                placeholder="Enter full description"
                name="description"
                value={product.description}
                onChange={handleChange}
                rows="3"
                className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              ></textarea>
            </div>

            {/* Buttons (full width row) */}
            <div className="md:col-span-2 flex gap-4">
              <button
                type="submit"
                className="flex-1 bg-indigo-600 text-white py-3 rounded-lg font-bold hover:bg-indigo-500 transition duration-300 shadow-md"
              >
                Add Product
              </button>

              <Link
                to={"/"}
                className="flex-1 text-center bg-yellow-500 text-white py-3 rounded-lg font-bold hover:bg-yellow-400 transition duration-300 shadow-md"
              >
                Back to Home
              </Link>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default AddProduct;
