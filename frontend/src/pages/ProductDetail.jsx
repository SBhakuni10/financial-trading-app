import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../utils/api";
import ChartComponent from "../components/ChartComponent";
import { toast } from "react-toastify";

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [units, setUnits] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const res = await api.get(`/products/${id}`);
        setProduct(res.data);
      } catch (err) {
        console.error("Error fetching product:", err);
        toast.error(err.response?.data?.message || "Failed to load product");
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleBuy = async () => {
    if (!units || units < 1) return toast.error("Enter valid units");
    try {
      await api.post("/transactions/buy", { productId: id, units });
      toast.success("Purchase successful");
    } catch (err) {
      toast.error(err.response?.data?.message || "Purchase failed");
    }
  };

  const handleAddToWatchlist = async () => {
    try {
      await api.post("/watchlist", { productId: id });
      toast.success("Added to watchlist");
      navigate("/products");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to add to watchlist");
    }
  };

  if (loading)
    return (
      <p className="text-center mt-20 text-lg text-gray-600 animate-pulse">
        Loading product details...
      </p>
    );

  if (!product)
    return (
      <p className="text-center mt-20 text-lg text-red-500">
        Product not found.
      </p>
    );

  const chartData = [
    { name: "Jan", value: product.price * 0.95 },
    { name: "Feb", value: product.price * 0.98 },
    { name: "Mar", value: product.price },
    { name: "Apr", value: product.price * 1.02 },
    { name: "May", value: product.price * 1.05 },
  ];

  return (
    <div className="max-w-4xl mx-auto mt-10 p-8 rounded-2xl bg-white shadow-lg border border-gray-100 animate-fadeIn">
      {/* Title */}
      <h2 className="text-3xl font-bold text-gray-900 mb-4 tracking-tight">
        {product.name}
      </h2>

      {/* Basic Info */}
      <div className="space-y-2 text-gray-700 mb-6">
        <p>
          <span className="font-semibold text-gray-800">Category:</span>{" "}
          {product.type}
        </p>
        <p>
          <span className="font-semibold text-gray-800">Symbol:</span>{" "}
          {product.symbol}
        </p>
        <p>
          <span className="font-semibold text-gray-800">Price per Unit:</span>{" "}
          <span className="text-green-600 font-bold">₹{product.price}</span>
        </p>
        <p className="text-gray-500 leading-relaxed">
          {product.description || "No description available"}
        </p>
      </div>

      {/* Chart Section */}
      <div className="p-5 bg-gray-50 rounded-xl shadow-inner border border-gray-100 mb-6">
        <h3 className="text-lg font-semibold mb-3 text-gray-800">
          Price History
        </h3>
        <ChartComponent data={chartData} dataKey="value" />
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-4 items-center mt-6">
        <input
          type="number"
          min="1"
          value={units}
          onChange={(e) => setUnits(Number(e.target.value))}
          className="border border-gray-300 p-2.5 rounded-lg w-28 
          focus:ring-2 focus:ring-blue-400 focus:outline-none text-gray-700 font-medium shadow-sm"
        />

        {/* Buy Button */}
        <button
          onClick={handleBuy}
          className="bg-gradient-to-r from-green-600 to-green-500 
          text-white font-semibold py-2.5 px-6 rounded-xl shadow-md hover:opacity-90 
          transition-all"
        >
          Buy
        </button>

        {/* Watchlist Button */}
        <button
          onClick={handleAddToWatchlist}
          className="bg-gradient-to-r from-blue-600 to-blue-500 
          text-white font-semibold py-2.5 px-6 rounded-xl shadow-md hover:opacity-90 
          transition-all"
        >
          Add to Watchlist
        </button>
      </div>
    </div>
  );
}

export default ProductDetail;
