import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../utils/api";

function ProductList() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await api.get("/products");
        setProducts(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="max-w-7xl mx-auto mt-14 p-6 min-h-screen">
      <h2 className="text-4xl font-bold mb-10 text-gray-900 tracking-tight">
        Investment Products
      </h2>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {products.map((product) => (
          <div
            key={product._id}
            className="group bg-white border border-gray-100 rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
          >
            <div>
              <h3 className="font-semibold text-2xl mb-3 text-gray-900 group-hover:text-blue-600 transition">
                {product.name}
              </h3>

              <div className="space-y-1 text-gray-600">
                <p>
                  <span className="font-medium text-gray-700">Category:</span>{" "}
                  {product.type}
                </p>
                <p>
                  <span className="font-medium text-gray-700">Symbol:</span>{" "}
                  {product.symbol}
                </p>
                <p>
                  <span className="font-medium text-gray-700">
                    Price per Unit:
                  </span>{" "}
                  <span className="text-green-600 font-semibold">
                    ₹{product.price}
                  </span>
                </p>
              </div>

              <p className="text-gray-500 text-sm mt-3 leading-relaxed">
                {product.description}
              </p>
            </div>

            <Link
              to={`/products/${product._id}`}
              className="mt-6 inline-block w-full text-center bg-gradient-to-r from-blue-600 to-blue-500 text-white py-2.5 rounded-xl shadow-md hover:opacity-90 transition-all"
            >
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
