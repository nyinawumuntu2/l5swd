import { useState, useEffect } from "react";
import axios from "axios";

export default function StockIn() {
  const [spareParts, setSpareParts] = useState([]);
  const [stockIns, setStockIns] = useState([]);

  const [selectedId, setSelectedId] = useState("");
  const [quantity, setQuantity] = useState("");
  const [unitPrice, setUnitPrice] = useState("");
  const [editingId, setEditingId] = useState(null);

  const [search, setSearch] = useState(""); // Search
  const [filterSpare, setFilterSpare] = useState(""); // Filter by spare part

  // Fetch data
  const fetchData = async () => {
    try {
      const sp = await axios.get("http://localhost:5000/api/sparepart", { withCredentials: true });
      setSpareParts(sp.data);

      const si = await axios.get("http://localhost:5000/api/stockin", { withCredentials: true });
      setStockIns(si.data);
    } catch (err) {
      console.log(err);
      alert("Failed to fetch data: " + (err.response?.data?.message || err.message));
    }
  };

  useEffect(() => { fetchData(); }, []);

  // Add / Update
  const submit = async () => {
    if (!selectedId || !quantity || !unitPrice) return alert("Please fill all fields");
    try {
      if (editingId) {
        await axios.put(`http://localhost:5000/api/stockin/${editingId}`, {
          spare_part_id: selectedId,
          quantity: parseFloat(quantity),
          unit_price: parseFloat(unitPrice),
          date: new Date().toISOString().slice(0,10)
        }, { withCredentials: true });
        alert("Updated successfully");
        setEditingId(null);
      } else {
        await axios.post("http://localhost:5000/api/stockin", {
          spare_part_id: selectedId,
          quantity: parseFloat(quantity),
          unit_price: parseFloat(unitPrice),
          date: new Date().toISOString().slice(0,10)
        }, { withCredentials: true });
        alert("Added successfully");
      }
      setSelectedId(""); setQuantity(""); setUnitPrice("");
      fetchData();
    } catch (err) {
      console.log(err);
      alert("Failed to save: " + (err.response?.data?.message || err.message));
    }
  };

  // Edit
  const edit = (si) => {
    setEditingId(si.id);
    setSelectedId(si.spare_part_id);
    setQuantity(si.quantity);
    setUnitPrice(si.unit_price);
  };

  // Delete
  const remove = async (id) => {
    if (!window.confirm("Are you sure you want to delete this stock in?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/stockin/${id}`, { withCredentials: true });
      alert("Deleted successfully");
      fetchData();
    } catch (err) {
      console.log(err);
      alert("Failed to delete: " + (err.response?.data?.message || err.message));
    }
  };

  // Filtered stockIns
  const filteredStock = stockIns.filter(si => {
    const matchesSearch = si.spare_part_name.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filterSpare === "" || si.spare_part_id === parseInt(filterSpare);
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-center text-blue-700">Stock In Management</h1>

      {/* Form */}
      <div className="flex flex-col md:flex-row gap-3 mb-4">
        <select className="border p-2 rounded flex-1" value={selectedId} onChange={e => setSelectedId(e.target.value)}>
          <option value="">Select Spare Part</option>
          {spareParts.map(sp => <option key={sp.id} value={sp.id}>{sp.name}</option>)}
        </select>
        <input className="border p-2 rounded w-24" placeholder="Quantity" type="number" value={quantity} onChange={e=>setQuantity(e.target.value)} />
        <input className="border p-2 rounded w-24" placeholder="Unit Price" type="number" value={unitPrice} onChange={e=>setUnitPrice(e.target.value)} />
        <button onClick={submit} className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded">
          {editingId ? "Update" : "Add"}
        </button>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col md:flex-row gap-3 mb-4 items-center">
        <input
          placeholder="Search by spare part..."
          className="border p-2 rounded flex-1"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <select className="border p-2 rounded" value={filterSpare} onChange={e => setFilterSpare(e.target.value)}>
          <option value="">All Spare Parts</option>
          {spareParts.map(sp => <option key={sp.id} value={sp.id}>{sp.name}</option>)}
        </select>
        <button onClick={()=>{setSearch(""); setFilterSpare("");}} className="bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounded">Reset</button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-300 rounded-lg">
          <thead className="bg-gray-200">
            <tr>
              <th className="border px-3 py-2">Spare Part</th>
              <th className="border px-3 py-2">Qty</th>
              <th className="border px-3 py-2">Unit Price</th>
              <th className="border px-3 py-2">Total Price</th>
              <th className="border px-3 py-2">Date</th>
              <th className="border px-3 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredStock.map(si => (
              <tr key={si.id} className="hover:bg-gray-100 transition">
                <td className="border px-3 py-2">{si.spare_part_name}</td>
                <td className="border px-3 py-2 text-center">{si.quantity}</td>
                <td className="border px-3 py-2 text-right">{si.unit_price}</td>
                <td className="border px-3 py-2 text-right">{si.total_price}</td>
                <td className="border px-3 py-2">{si.date}</td>
                <td className="border px-3 py-2 flex gap-2 justify-center">
                  <button onClick={()=>edit(si)} className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded">Edit</button>
                  <button onClick={()=>remove(si.id)} className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded">Delete</button>
                </td>
              </tr>
            ))}
            {filteredStock.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center py-4 text-gray-500">No stock-in records found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}