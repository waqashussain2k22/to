import { useState } from "react";

export default function AddPlots() {
  const [formData, setFormData] = useState({
    plot_no: "",
    block_name: "",
    size: "",
    category: "",
    status: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data:", formData);
    // TODO: Backend API call yahan se karna hoga
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Add New Plot</h2>

      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-2xl p-6 border border-gray-200 max-w-lg"
      >
        <div className="space-y-4">
          <input
            type="text"
            name="plot_no"
            placeholder="Plot Number"
            value={formData.plot_no}
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-yellow-400"
          />
          <input
            type="text"
            name="block_name"
            placeholder="Block Name"
            value={formData.block_name}
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-yellow-400"
          />
          <input
            type="text"
            name="size"
            placeholder="Size (e.g., 10 Marla)"
            value={formData.size}
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-yellow-400"
          />
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-yellow-400"
          >
            <option value="">Select Category</option>
            <option value="delux">Delux</option>
            <option value="economy">Economy</option>
            <option value="elite">Elite</option>
            <option value="farmhouse">Farmhouse</option>
            <option value="overseas">Overseas</option>
            <option value="standard">Standard</option>
          </select>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-yellow-400"
          >
            <option value="">Select Status</option>
            <option value="Available">Available</option>
            <option value="Sold">Sold</option>
            <option value="Pending">Pending</option>
          </select>
        </div>

        <button
          type="submit"
          className="mt-6 w-full bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 transition"
        >
          Add Plot
        </button>
      </form>
    </div>
  );
}
