import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";

const UpdateProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    name: "",
    price: "",
    category: "",
    image: "",
    description: "",
  });

  useEffect(() => {
    axios.get(`http://localhost:7000/products/${id}`).then((res) => {
      setProduct(res.data);
    });
  }, [id]);

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .put(`http://localhost:7000/products/${id}`, product)
      .then(() => {
        alert("✅ Product updated!");
        navigate("/products");
      })
      .catch(() => alert("❌ Error updating product"));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 px-4">
      <div className="bg-white shadow-2xl rounded-2xl w-full max-w-lg p-8">
        <h2 className="text-3xl font-extrabold text-center text-gray-800 mb-8">
          ✏️ Update Product
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <input
            type="text"
            name="name"
            value={product.name}
            onChange={handleChange}
            placeholder="Product Name"
            className="w-full border border-gray-300 p-3 rounded-lg"
          />
          <input
            type="number"
            name="price"
            value={product.price}
            onChange={handleChange}
            placeholder="Price (₹)"
            className="w-full border border-gray-300 p-3 rounded-lg"
          />
          <input
            type="text"
            name="category"
            value={product.category}
            onChange={handleChange}
            placeholder="Category"
            className="w-full border border-gray-300 p-3 rounded-lg"
          />
          <input
            type="text"
            name="image"
            value={product.image}
            onChange={handleChange}
            placeholder="Image URL"
            className="w-full border border-gray-300 p-3 rounded-lg"
          />
          <textarea
            name="description"
            value={product.description}
            onChange={handleChange}
            placeholder="Description"
            rows="3"
            className="w-full border border-gray-300 p-3 rounded-lg"
          ></textarea>

          <button
            type="submit"
            className="bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-500 transition duration-300"
          >
            Update
          </button>

          <Link
            to="/products"
            className="block text-center bg-gray-500 text-white py-3 rounded-lg font-bold hover:bg-gray-400 transition duration-300"
          >
            Cancel
          </Link>
        </form>
      </div>
    </div>
  );
};

export default UpdateProduct;
