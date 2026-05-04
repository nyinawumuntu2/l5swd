import { Link } from "react-router-dom";

export default function About() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div 
        className="w-full h-64 bg-cover bg-center flex items-center justify-center"
        style={{ 
          backgroundImage: "url('https://images.pexels.com/photos/4483775/pexels-photo-4483775.jpeg')" 
        }}
      >
        <h1 className="text-4xl md:text-5xl font-bold text-white drop-shadow-lg">
          About Our Inventory Management System
        </h1>
      </div>

      {/* Info Section */}
      <div className="max-w-6xl mx-auto px-4 py-12 space-y-12">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">What We Do</h2>
          <p className="text-gray-700 text-lg">
            Our Inventory Management System helps you efficiently manage all your spare parts and stock movements.
            Track incoming and outgoing items, generate detailed reports, and optimize warehouse operations with ease.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Image */}
          <img 
            src="https://images.pexels.com/photos/4487383/pexels-photo-4487383.jpeg" 
            alt="Stock Management" 
            className="w-full rounded-lg shadow-lg object-cover h-80"
          />
          {/* Text */}
          <div>
            <h3 className="text-2xl font-bold mb-2">Spare Parts Tracking</h3>
            <p className="text-gray-700 mb-4">
              Keep track of every item in your inventory. Update quantities, monitor movements, and ensure that no part goes missing.
            </p>
            <h3 className="text-2xl font-bold mb-2">Stock In / Stock Out</h3>
            <p className="text-gray-700">
              Record stock inflow and outflow accurately with timestamps and responsible personnel for accountability and easy auditing.
            </p>
          </div>
        </div>

        {/* Video Section */}
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">Demo Video</h2>
          <video controls className="mx-auto rounded-lg shadow-lg max-w-full h-auto">
            <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>

        {/* Another Info Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <img 
              src="https://images.pexels.com/photos/4480987/pexels-photo-4480987.jpeg" 
              alt="Reports & Analytics" 
              className="w-full h-48 object-cover rounded mb-4"
            />
            <h3 className="font-bold text-xl mb-2">Reports & Analytics</h3>
            <p className="text-gray-600">
              Generate detailed reports and analytics to make data-driven decisions for warehouse efficiency.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <img 
              src="https://images.pexels.com/photos/4483775/pexels-photo-4483775.jpeg" 
              alt="Warehouse Monitoring" 
              className="w-full h-48 object-cover rounded mb-4"
            />
            <h3 className="font-bold text-xl mb-2">Warehouse Monitoring</h3>
            <p className="text-gray-600">
              Monitor stock levels and movement in real-time to reduce waste and prevent stockouts.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <img 
              src="https://images.pexels.com/photos/4487383/pexels-photo-4487383.jpeg" 
              alt="Inventory Optimization" 
              className="w-full h-48 object-cover rounded mb-4"
            />
            <h3 className="font-bold text-xl mb-2">Inventory Optimization</h3>
            <p className="text-gray-600">
              Optimize your inventory for cost-efficiency and ensure smooth supply chain operations.
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-gray-800 to-gray-900 text-gray-300 py-6 mt-auto">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0 text-center md:text-left">
            <h2 className="font-bold text-lg text-white">Inventory Management System</h2>
            <p className="text-sm">© 2026 All rights reserved.</p>
          </div>

          <div className="flex space-x-4">
            <Link to="/" className="hover:text-white transition">Home</Link>
            <Link to="/contact" className="hover:text-white transition">Contact</Link>
            <Link to="/help" className="hover:text-white transition">Help</Link>
          </div>

          <div className="mt-4 md:mt-0 flex space-x-3">
            <a href="https://facebook.com" className="text-gray-400 hover:text-white transition">Facebook</a>
            <a href="https://twitter.com" className="text-gray-400 hover:text-white transition">Twitter</a>
            <a href="https://linkedin.com" className="text-gray-400 hover:text-white transition">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  );
}