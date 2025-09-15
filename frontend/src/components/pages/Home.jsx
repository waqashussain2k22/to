import React, { useEffect, useState } from "react";

const Home = () => {
  const [counts, setCounts] = useState({});

  useEffect(() => {
    fetch("http://localhost:5000/api/home/counts")
      .then((res) => res.json())
      .then((data) => setCounts(data))
      .catch((err) => console.error("Error fetching counts:", err));
  }, []);

  const tables = [
    "applecation",
    "deluxplots",
    "economyplots",
    "eliteplots",
    "farm_houseplots",
    "overseasplots",
    "standardplots"
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">Plots Overview</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {tables.map((table) => (
          <div
            key={table}
            className="bg-white shadow-lg rounded-lg p-6 hover:shadow-2xl transition"
          >
            <h2 className="text-lg font-semibold text-gray-700 capitalize">
              {table.replace(/_/g, " ")}
            </h2>
            <p className="text-3xl font-bold text-yellow-600 mt-4">
              {counts[table] ?? 0}
            </p>
            <p className="text-sm text-gray-500 mt-2">Total Plots</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
