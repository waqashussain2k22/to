import { useState } from "react";

export default function ApplicationForm() {
  const [formData, setFormData] = useState({
    name: "",

    phone: "",
    category: "",

  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Application Data:", formData);
    // TODO: Backend API call yahan se karna hoga
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Application Form</h2>

      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-2xl p-6 border border-gray-200 max-w-lg"
      >
        <div className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-yellow-400"
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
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

        </div>

        <button
          type="submit"
          className="mt-6 w-full bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 transition"
        >
          Submit Application
        </button>
      </form>
    </div>
  );
}
