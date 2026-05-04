import { Link } from "react-router-dom";

export default function Home() {
  const user = localStorage.getItem("user");

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section with background */}
      <div 
        className="flex-1 bg-cover bg-center flex flex-col justify-center items-center text-center px-4"
        style={{ 
          backgroundImage: "url('https://images.pexels.com/photos/4483775/pexels-photo-4483775.jpeg')" 
        }}
      >
        <h1 className="text-4xl md:text-6xl font-bold text-white drop-shadow-lg mb-4">
          Welcome, {user || "Guest"}!
        </h1>
        <p className="text-lg md:text-2xl text-white max-w-2xl mb-6 drop-shadow-md">
          This is your Inventory Management Dashboard. Track Spare Parts, Stock In/Out, and generate Reports all in one place.
        </p>

        <div className="flex flex-wrap justify-center space-x-4 space-y-2 md:space-y-0">
          <Link to="/sparepart" className="bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-3 rounded-lg shadow-lg transition">
            Spare Parts
          </Link>
          <Link to="/stockin" className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-6 py-3 rounded-lg shadow-lg transition">
            Stock In
          </Link>
          <Link to="/stockout" className="bg-red-500 hover:bg-red-600 text-white font-semibold px-6 py-3 rounded-lg shadow-lg transition">
            Stock Out
          </Link>
          <Link to="/reports" className="bg-purple-500 hover:bg-purple-600 text-white font-semibold px-6 py-3 rounded-lg shadow-lg transition">
            Reports
          </Link>
        </div>
      </div>

      {/* Info Section with hover animations */}
      <div className="bg-gray-100 py-12 px-4">
        <h2 className="text-3xl font-bold mb-8 text-center">About Inventory Management System</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Spare Parts */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-2xl">
            <img 
              src="https://images.pexels.com/photos/4483775/pexels-photo-4483775.jpeg" 
              alt="Spare Parts" 
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="font-bold text-xl mb-2">Spare Parts Management</h3>
              <p className="text-gray-600">
                Easily track all your spare parts, update quantities, and manage inventory efficiently.
              </p>
            </div>
          </div>

          {/* Stock In/Out */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-2xl">
            <img 
              src="https://images.pexels.com/photos/4487383/pexels-photo-4487383.jpeg" 
              alt="Stock In/Out" 
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="font-bold text-xl mb-2">Stock In / Stock Out</h3>
              <p className="text-gray-600">
                Record incoming and outgoing stock with accurate details and dates for better tracking.
              </p>
            </div>
          </div>

          {/* Reports */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-2xl">
            <img 
              src="https://images.pexels.com/photos/4480987/pexels-photo-4480987.jpeg" 
              alt="Reports & Analytics" 
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="font-bold text-xl mb-2">Reports & Analytics</h3>
              <p className="text-gray-600">
                Generate detailed reports to make data-driven decisions and optimize your warehouse.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-gray-800 to-gray-900 text-gray-300 py-6 mt-auto">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
          {/* System Info */}
          <div className="mb-4 md:mb-0 text-center md:text-left">
            <h2 className="font-bold text-lg text-white">Inventory Management System</h2>
            <p className="text-sm">© 2026 All rights reserved.</p>
          </div>

          {/* Internal Links */}
          <div className="flex space-x-4">
            <Link to="/about" className="hover:text-white transition">About</Link>
            <Link to="/contact" className="hover:text-white transition">Contact</Link>
            <Link to="/help" className="hover:text-white transition">Help</Link>
          </div>

          {/* Social Media */}
          <div className="mt-4 md:mt-0 flex space-x-3">
            <a href="https://facebook.com" className="text-gray-400 hover:text-white transition">
              Facebook
            </a>
            <a href="https://twitter.com" className="text-gray-400 hover:text-white transition">
              Twitter
            </a>
            <a href="https://linkedin.com" className="text-gray-400 hover:text-white transition">
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}