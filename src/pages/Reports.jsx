import { useState, useEffect } from "react";
import axios from "axios";

export default function Reports() {
  const [reportData, setReportData] = useState([]);
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [newQty, setNewQty] = useState("");

  const fetchData = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/reports", { withCredentials: true });
      setReportData(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleUpdate = async (id) => {
    try {
      await axios.put(
        `http://localhost:5000/api/reports/${id}`,
        { initial_quantity: parseFloat(newQty) },
        { withCredentials: true }
      );
      setEditingId(null);
      setNewQty("");
      fetchData();
    } catch (err) {
      console.log(err);
      alert("Failed to update");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this item?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/reports/${id}`, {
        withCredentials: true,
      });
      fetchData();
    } catch (err) {
      console.log(err);
      alert("Failed to delete");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const filteredData = reportData.filter((r) =>
    r.name.toLowerCase().includes(search.toLowerCase())
  );

  const totalItems = reportData.length;
  const totalStock = reportData.reduce(
    (sum, item) => sum + item.current_quantity,
    0
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-indigo-50 to-blue-100 p-6">

      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-4xl font-extrabold text-gray-800">
          📊 Inventory Reports
        </h2>
        <p className="text-gray-600 mt-2">
          Real-time stock overview & management
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-2 gap-6 mb-8 max-w-5xl mx-auto">
        <div className="bg-white shadow-xl rounded-2xl p-6 text-center">
          <h3 className="text-lg text-gray-600">Total Items</h3>
          <p className="text-3xl font-bold text-indigo-600">{totalItems}</p>
        </div>

        <div className="bg-white shadow-xl rounded-2xl p-6 text-center">
          <h3 className="text-lg text-gray-600">Total Stock Available</h3>
          <p className="text-3xl font-bold text-green-600">{totalStock}</p>
        </div>
      </div>

      {/* Search */}
      <div className="max-w-5xl mx-auto mb-6">
        <input
          type="text"
          placeholder="🔍 Search spare part..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border border-gray-300 p-3 rounded-xl shadow focus:ring-2 focus:ring-indigo-400 outline-none"
        />
      </div>

      {/* Table */}
      <div className="max-w-6xl mx-auto bg-white shadow-2xl rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="bg-indigo-600 text-white uppercase text-xs">
                <th className="px-6 py-3">Spare Part</th>
                <th className="px-6 py-3">Initial Qty</th>
                <th className="px-6 py-3">Stock In</th>
                <th className="px-6 py-3">Stock Out</th>
                <th className="px-6 py-3">Current Qty</th>
                <th className="px-6 py-3 text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredData.map((r, index) => (
                <tr
                  key={r.id}
                  className={`border-b hover:bg-indigo-50 transition ${
                    index % 2 === 0 ? "bg-white" : "bg-gray-50"
                  }`}
                >
                  <td className="px-6 py-4 font-medium text-gray-800">
                    {r.name}
                  </td>

                  <td className="px-6 py-4">
                    {editingId === r.id ? (
                      <input
                        type="number"
                        value={newQty}
                        onChange={(e) => setNewQty(e.target.value)}
                        className="border p-2 rounded-lg w-24"
                      />
                    ) : (
                      r.initial_quantity
                    )}
                  </td>

                  <td className="px-6 py-4 text-green-600 font-semibold">
                    {r.total_in}
                  </td>

                  <td className="px-6 py-4 text-red-600 font-semibold">
                    {r.total_out}
                  </td>

                  <td className="px-6 py-4 font-bold text-indigo-600">
                    {r.current_quantity}
                  </td>

                  <td className="px-6 py-4 text-center space-x-2">
                    {editingId === r.id ? (
                      <>
                        <button
                          onClick={() => handleUpdate(r.id)}
                          className="bg-green-500 text-white px-3 py-1 rounded-lg hover:bg-green-600 transition"
                        >
                          Save
                        </button>
                        <button
                          onClick={() => setEditingId(null)}
                          className="bg-gray-400 text-white px-3 py-1 rounded-lg hover:bg-gray-500 transition"
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => {
                            setEditingId(r.id);
                            setNewQty(r.initial_quantity);
                          }}
                          className="bg-yellow-500 text-white px-3 py-1 rounded-lg hover:bg-yellow-600 transition"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => handleDelete(r.id)}
                          className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 transition"
                        >
                          Delete
                        </button>
                      </>
                    )}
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