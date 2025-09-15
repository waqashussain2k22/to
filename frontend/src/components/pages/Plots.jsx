import { useState } from "react";

export default function Plots() {
  const [plotNo, setPlotNo] = useState("");
  const [results, setResults] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [editIndex, setEditIndex] = useState(null); // kis row ka edit mode on hai
  const [newStatus, setNewStatus] = useState("");

  const handleSearch = async () => {
    setError("");
    setResults([]);
    setLoading(true);

    if (!plotNo.trim()) {
      setError("Please enter a plot number");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch(`http://localhost:5000/api/plots/search/${plotNo}`);
      if (!res.ok) {
        const data = await res.json();
        setError(data.message || "Error fetching data");
        setLoading(false);
        return;
      }
      const data = await res.json();
      setResults(data);
    } catch (err) {
      console.error(err);
      setError("Server error");
    } finally {
      setLoading(false);
    }
  };

const handleSave = async (idx) => {
  const item = results[idx];

  try {
    const response = await fetch("http://localhost:5000/api/plots/update-status", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        table: item.table,               // ✅ specify table
        serial_no: item.data.serial_no,  // ✅ serial_no from that table
        status: newStatus,
      }),
    });

    const data = await response.json();

    if (response.ok) {
      alert("Status updated successfully ✅");

      const updatedResults = [...results];
      updatedResults[idx].data.status = newStatus;
      setResults(updatedResults);

      setEditIndex(null);
    } else {
      alert("Error: " + data.error);
    }
  } catch (err) {
    console.error(err);
    alert("Server error ❌");
  }
};


  return (
    <div className="p-8">
      {/* Search Section */}
      <div className="flex flex-col items-start gap-3 mb-6">
        <label className="text-lg font-semibold">Search Plot</label>
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Enter Plot No (e.g., A1 or A-1)"
            value={plotNo}
            onChange={(e) => setPlotNo(e.target.value)}
            className="border border-gray-300 px-4 py-2 rounded-lg w-72 shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <button
            onClick={handleSearch}
            className="bg-yellow-500 hover:bg-yellow-700 text-white font-semibold px-6 py-2 rounded-lg shadow-md transition"
          >
            {loading ? "Searching..." : "Search"}
          </button>
        </div>
        {error && <p className="text-red-600">{error}</p>}
      </div>

      {/* Results Table */}
      {results.length > 0 && (
        <div className="overflow-x-auto shadow-lg rounded-lg w-full max-w-7xl border border-gray-300">
          <table className="min-w-full bg-white text-sm">
            <thead className="bg-gray-900 text-white">
              <tr>
                <th className="px-4 py-3 border border-gray-700 text-left">S:NO</th>
                <th className="px-4 py-3 border border-gray-700 text-left">ID#</th>
                <th className="px-4 py-3 border border-gray-700 text-left">Table</th>
                <th className="px-4 py-3 border border-gray-700 text-left">Size</th>
                <th className="px-4 py-3 border border-gray-700 text-left">Plot</th>
                <th className="px-4 py-3 border border-gray-700 text-left">Sqft</th>
                <th className="px-4 py-3 border border-gray-700 text-left">Value</th>
                <th className="px-4 py-3 border border-gray-700 text-left">Location</th>
                <th className="px-4 py-3 border border-gray-700 text-left">Account No</th>
                <th className="px-4 py-3 border border-gray-700 text-left">File No</th>
                <th className="px-4 py-3 border border-gray-700 text-left">Block Name</th>
                <th className="px-4 py-3 border border-gray-700 text-left">Status</th>
                <th className="px-4 py-3 border border-gray-700 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {results.map((item, idx) => (
                <tr key={idx} className="hover:bg-gray-100 transition">
                   <td className="px-4 py-2 border border-gray-300">{item.data.serial_no}</td>
                  <td className="px-4 py-2 border border-gray-300">{idx + 1}</td>
                  <td className="px-4 py-2 border border-gray-300 font-semibold text-gray-900">
                    {item.table}
                  </td>
                 
                  <td className="px-4 py-2 border border-gray-300">{item.data.size}</td>
                  <td className="px-4 py-2 border border-gray-300">{item.data.plot}</td>
                  <td className="px-4 py-2 border border-gray-300">{item.data.sqft}</td>
                  <td className="px-4 py-2 border border-gray-300">{item.data.value}</td>
                  <td className="px-4 py-2 border border-gray-300">{item.data.location}</td>
                  <td className="px-4 py-2 border border-gray-300">{item.data.account_no}</td>
                  <td className="px-4 py-2 border border-gray-300">{item.data.file_no}</td>
                  <td className="px-4 py-2 border border-gray-300">{item.data.block_name}</td>

                  {/* Status Cell */}
                  <td className="px-4 py-2 border border-gray-300">
                    {editIndex === idx ? (
                      <select
                        value={newStatus}
                        onChange={(e) => setNewStatus(e.target.value)}
                        className="border rounded px-2 py-1"
                      >
                        <option value="Available">Available</option>
                        <option value="Pending">Pending</option>
                        <option value="Soldout">Soldout</option>
                      </select>
                    ) : (
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          item.data.status === "Available"
                            ? "bg-green-100 text-green-700"
                            : item.data.status === "Pending"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {item.data.status}
                      </span>
                    )}
                  </td>

                {/* Actions Cell */}
<td className="px-4 py-2 border border-gray-300">
  {editIndex === idx ? (
    <div className="flex gap-2">
      <button
        onClick={() => handleSave(idx)}
        className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 transition"
      >
        Save
      </button>
      <button
        onClick={() => setEditIndex(null)}
        className="bg-gray-500 text-white px-3 py-1 rounded hover:bg-gray-600 transition"
      >
        Cancel
      </button>
    </div>
  ) : (
    <button
      onClick={() => {
        setEditIndex(idx);
        setNewStatus(item.data.status);
      }}
      className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 transition"
    >
      Edit
    </button>
  )}
</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
