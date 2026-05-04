import { useState, useEffect } from "react";
import axios from "axios";

export default function SparePart() {
  const [spareParts, setSpareParts] = useState([]);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [quantity, setQuantity] = useState("");
  const [unit_price, setUnitPrice] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("");

  const fetchData = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/sparepart", { withCredentials: true });
      setSpareParts(res.data);
    } catch (err) {
      alert("Failed to fetch spare parts: " + (err.response?.data?.message || err.message));
    }
  };

  useEffect(() => { fetchData(); }, []);

  const submit = async () => {
    if (!name || !category || !quantity || !unit_price) return alert("Please fill all fields");

    try {
      if (editingId) {
        await axios.put(`http://localhost:5000/api/sparepart/${editingId}`, {
          name, category, quantity: parseFloat(quantity), unit_price: parseFloat(unit_price)
        }, { withCredentials: true });
        alert("Updated successfully");
        setEditingId(null);
      } else {
        await axios.post("http://localhost:5000/api/sparepart", {
          name, category, quantity: parseFloat(quantity), unit_price: parseFloat(unit_price)
        }, { withCredentials: true });
        alert("Added successfully");
      }
      setName(""); setCategory(""); setQuantity(""); setUnitPrice("");
      fetchData();
    } catch (err) {
      alert("Failed to save: " + (err.response?.data?.message || err.message));
    }
  };

  const edit = (sp) => {
    setEditingId(sp.id);
    setName(sp.name);
    setCategory(sp.category);
    setQuantity(sp.quantity);
    setUnitPrice(sp.unit_price);
  };

  const remove = async (id) => {
    if (!window.confirm("Are you sure you want to delete this spare part?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/sparepart/${id}`, { withCredentials: true });
      alert("Deleted successfully");
      fetchData();
    } catch (err) {
      alert("Failed to delete: " + (err.response?.data?.message || err.message));
    }
  };

  const filteredParts = spareParts.filter(sp => 
    sp.name.toLowerCase().includes(search.toLowerCase()) && 
    (filterCategory === "" || sp.category === filterCategory)
  );

  const categories = [...new Set(spareParts.map(sp => sp.category))];

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-center mb-6 text-blue-700">Spare Parts Management</h1>

      <div className="flex flex-col md:flex-row gap-3 mb-4">
        <input placeholder="Name" className="border p-2 rounded flex-1" value={name} onChange={e => setName(e.target.value)} />
        <input placeholder="Category" className="border p-2 rounded flex-1" value={category} onChange={e => setCategory(e.target.value)} />
        <input placeholder="Quantity" type="number" className="border p-2 rounded w-24" value={quantity} onChange={e => setQuantity(e.target.value)} />
        <input placeholder="Unit Price" type="number" className="border p-2 rounded w-24" value={unit_price} onChange={e => setUnitPrice(e.target.value)} />
        <button onClick={submit} className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded shadow-md">
          {editingId ? "Update" : "Add"}
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-3 mb-4 items-center">
        <input placeholder="Search by name..." className="border p-2 rounded flex-1" value={search} onChange={e => setSearch(e.target.value)} />
        <select className="border p-2 rounded" value={filterCategory} onChange={e => setFilterCategory(e.target.value)}>
          <option value="">All Categories</option>
          {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
        </select>
        <button onClick={() => {setSearch(""); setFilterCategory("");}} className="bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounded">Reset</button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-300 rounded-lg">
          <thead className="bg-gray-200">
            <tr>
              <th className="border px-3 py-2">Name</th>
              <th className="border px-3 py-2">Category</th>
              <th className="border px-3 py-2">Qty</th>
              <th className="border px-3 py-2">Unit Price</th>
              <th className="border px-3 py-2">Total Price</th>
              <th className="border px-3 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredParts.map(sp => (
              <tr key={sp.id} className="hover:bg-gray-100 transition">
                <td className="border px-3 py-2">{sp.name}</td>
                <td className="border px-3 py-2">{sp.category}</td>
                <td className="border px-3 py-2 text-center">{sp.quantity}</td>
                <td className="border px-3 py-2 text-right">{sp.unit_price}</td>
                <td className="border px-3 py-2 text-right">{sp.total_price}</td>
                <td className="border px-3 py-2 flex gap-2 justify-center">
                  <button onClick={() => edit(sp)} className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded">Edit</button>
                  <button onClick={() => remove(sp.id)} className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded">Delete</button>
                </td>
              </tr>
            ))}
            {filteredParts.length === 0 && <tr><td colSpan="6" className="text-center py-4 text-gray-500">No spare parts found</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}