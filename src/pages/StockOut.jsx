import { useState, useEffect } from "react";
import axios from "axios";

export default function StockOut() {
  const [spareParts, setSpareParts] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [quantity, setQuantity] = useState("");
  const [unitPrice, setUnitPrice] = useState("");
  const [stockOuts, setStockOuts] = useState([]);

  const fetchData = async () => {
    try {
      const sp = await axios.get("http://localhost:5000/api/sparepart", { withCredentials: true });
      setSpareParts(sp.data);
      const so = await axios.get("http://localhost:5000/api/stockout", { withCredentials: true });
      setStockOuts(so.data);
    } catch(err) { console.log(err); }
  };

  const submit = async () => {
    try {
      await axios.post("http://localhost:5000/api/stockout", {
        spare_part_id: selectedId,
        quantity: parseFloat(quantity),
        unit_price: parseFloat(unitPrice),
        date: new Date().toISOString().slice(0,10)
      }, { withCredentials: true });

      setQuantity(""); 
      setUnitPrice(""); 
      setSelectedId("");
      fetchData();
    } catch(err) { 
      console.log(err); 
      alert("Failed to add Stock Out"); 
    }
  };

  useEffect(()=>{ fetchData(); }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-blue-50 to-indigo-100 p-6">

      {/* Header */}
      <div className="text-center mb-10">
        <h2 className="text-4xl font-extrabold text-gray-800 tracking-wide">
          📦 Stock Out Management
        </h2>
        <p className="text-gray-600 mt-2">
          Manage outgoing spare parts professionally
        </p>
      </div>

      {/* Form Card */}
      <div className="max-w-5xl mx-auto bg-white shadow-2xl rounded-2xl p-8 mb-10 border border-gray-100">
        <h3 className="text-2xl font-semibold text-gray-700 mb-6">
          Add New Stock Out
        </h3>

        <div className="grid md:grid-cols-4 gap-4">

          <select 
            value={selectedId} 
            onChange={e=>setSelectedId(e.target.value)} 
            className="border border-gray-300 focus:ring-2 focus:ring-indigo-400 p-3 rounded-xl outline-none transition"
          >
            <option value="">Select Spare Part</option>
            {spareParts.map(sp => (
              <option key={sp.id} value={sp.id}>{sp.name}</option>
            ))}
          </select>

          <input 
            placeholder="Quantity" 
            type="number" 
            value={quantity} 
            onChange={e=>setQuantity(e.target.value)} 
            className="border border-gray-300 focus:ring-2 focus:ring-indigo-400 p-3 rounded-xl outline-none transition"
          />

          <input 
            placeholder="Unit Price" 
            type="number" 
            value={unitPrice} 
            onChange={e=>setUnitPrice(e.target.value)} 
            className="border border-gray-300 focus:ring-2 focus:ring-indigo-400 p-3 rounded-xl outline-none transition"
          />

          <button 
            className="bg-gradient-to-r from-red-500 to-red-600 text-white font-semibold px-6 py-3 rounded-xl shadow-lg hover:scale-105 hover:shadow-xl transition-all duration-300"
            onClick={submit}
          >
            ➕ Add
          </button>

        </div>
      </div>

      {/* Table Card */}
      <div className="max-w-6xl mx-auto bg-white shadow-2xl rounded-2xl overflow-hidden border border-gray-100">
        <div className="bg-indigo-600 text-white px-6 py-4">
          <h3 className="text-xl font-semibold">Stock Out Records</h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="bg-gray-100 text-gray-700 uppercase text-xs tracking-wider">
                <th className="px-6 py-3">Spare Part</th>
                <th className="px-6 py-3">Qty</th>
                <th className="px-6 py-3">Unit Price</th>
                <th className="px-6 py-3">Total Price</th>
                <th className="px-6 py-3">Date</th>
              </tr>
            </thead>

            <tbody>
              {stockOuts.map((so, index) => (
                <tr 
                  key={so.id} 
                  className={`border-b hover:bg-indigo-50 transition ${
                    index % 2 === 0 ? "bg-white" : "bg-gray-50"
                  }`}
                >
                  <td className="px-6 py-4 font-medium text-gray-800">
                    {so.spare_part_name}
                  </td>
                  <td className="px-6 py-4">{so.quantity}</td>
                  <td className="px-6 py-4 text-green-600 font-semibold">
                    {so.unit_price}
                  </td>
                  <td className="px-6 py-4 text-indigo-600 font-bold">
                    {so.total_price}
                  </td>
                  <td className="px-6 py-4 text-gray-500">
                    {so.date}
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>
      </div>

    </div>
  );
}