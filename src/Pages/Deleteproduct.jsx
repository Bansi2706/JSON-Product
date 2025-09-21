import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";

const DeleteProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:7000/products/${id}`).then((res) => {
      setProduct(res.data);
    });
  }, [id]);

  const handleDelete = () => {
    axios
      .delete(`http://localhost:7000/products/${id}`)
      .then(() => {
        alert("🗑️ Product deleted!");
        navigate("/products");
      })
      .catch(() => alert("❌ Error deleting product"));
  };

  if (!product) return <p className="text-center text-white">Loading...</p>;

  return (
    <div className="min-h-screen flex items-center justify-center bg-red-100">
      <div className="bg-white shadow-lg rounded-lg p-8 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          Are you sure you want to delete?
        </h2>
        <p className="mb-6 text-gray-600">
          Product: <b>{product.name}</b>
        </p>
        <div className="flex gap-4 justify-center">
          <button
            onClick={handleDelete}
            className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-500"
          >
            Yes, Delete
          </button>
          <Link
            to="/products"
            className="bg-gray-500 text-white px-6 py-2 rounded-lg hover:bg-gray-400"
          >
            Cancel
          </Link>
        </div>
      </div>
    </div>
  );
};

export default DeleteProduct;
