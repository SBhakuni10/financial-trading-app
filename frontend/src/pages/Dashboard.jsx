import { Link } from "react-router-dom";
import BackgroundImg from "../assets/background.jpg";

function Dashboard() {
  return (
    <div
      className="relative min-h-screen overflow-hidden bg-cover bg-center"
      style={{ backgroundImage: `url(${BackgroundImg})` }}
    >

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/60 via-purple-900/40 to-black/40 backdrop-blur-sm"></div>

      {/* Content */}
      <div className="relative z-10">

        {/* Hero Section */}
        <div className="max-w-7xl mx-auto mt-20 p-7 text-center">
          <h2 className="text-5xl font-extrabold mb-4 bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300 bg-clip-text text-transparent drop-shadow-lg">
            Welcome to Your Trading Dashboard
          </h2>
          <p className="text-gray-200 max-w-2xl mx-auto text-lg leading-relaxed">
            Manage your investments with confidence. Explore the market, track
            performance, and make smarter financial decisions — all in one place.
          </p>
        </div>

        {/* Features Grid */}
        <div className="max-w-7xl mx-auto mt-14 p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

            {/* Products */}
            <Link
              to="/products"
              className="bg-white/90 backdrop-blur-md border border-indigo-200 hover:border-indigo-400 
              shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all p-8 rounded-2xl 
              flex flex-col items-center text-gray-800"
            >
              <span className="text-3xl font-bold mb-3 text-indigo-600">
                Products
              </span>
              <p className="text-gray-600 text-center text-sm">
                Explore stocks, funds, and top investment options.
              </p>
            </Link>

            {/* Portfolio */}
            <Link
              to="/portfolio"
              className="bg-white/90 backdrop-blur-md border border-purple-200 hover:border-purple-400 
              shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all p-8 rounded-2xl 
              flex flex-col items-center text-gray-800"
            >
              <span className="text-3xl font-bold mb-3 text-purple-600">
                Portfolio
              </span>
              <p className="text-gray-600 text-center text-sm">
                Track your investments and analyze performance.
              </p>
            </Link>

            {/* Watchlist */}
            <Link
              to="/watchlist"
              className="bg-white/90 backdrop-blur-md border border-pink-200 hover:border-pink-400 
              shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all p-8 rounded-2xl 
              flex flex-col items-center text-gray-800"
            >
              <span className="text-3xl font-bold mb-3 text-pink-500">
                Watchlist
              </span>
              <p className="text-gray-600 text-center text-sm">
                Monitor your favorite stocks and mutual funds.
              </p>
            </Link>

            {/* KYC */}
            <Link
              to="/kyc"
              className="bg-white/90 backdrop-blur-md border border-blue-200 hover:border-blue-400 
              shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all p-8 rounded-2xl 
              flex flex-col items-center text-gray-800"
            >
              <span className="text-3xl font-bold mb-3 text-blue-600">
                Complete KYC
              </span>
              <p className="text-gray-600 text-center text-sm">
                Verify your identity to start secure trading.
              </p>
            </Link>

          </div>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;
