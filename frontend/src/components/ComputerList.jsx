import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const API_BASE_URL = "http://localhost:5000/api";

const ComputerList = () => {
  const [computers, setComputers] = useState([]);
  useEffect(() => {
    axios
      .get(`${API_BASE_URL}/computers`)
      .then((res) => {
        setComputers(res.data);
      })
      .catch((err) => {
        console.error("Magluamt cekmek errory:", err);
      });
  }, []);

  return (
    <div className="container mx-auto p-4 md:p-8">
      <h1 className="text-3xl font-bold mb-8 text-center text-gray-800">Cartlar</h1>
     
      {computers.length === 0 ? (
        <div className="col-span-full text-center p-10 bg-gray-50 rounded-lg text-gray-600">
          <p>Maglumatlar yok. Maglumat gosun!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {computers.map((c) => (
            <Link
              key={c.id}
              to={`/computer/${c.id}`}
              className="block p-4 bg-white rounded-xl shadow-md hover:shadow-xl transition duration-200"
            >
              <img
                src={c.photoUrl}
                alt={c.name}
                className="w-full h-40 object-cover rounded-lg mb-3"
              />
              <div className="font-semibold text-lg text-gray-800 truncate">
                {c.name}
              </div>
              <div className="text-sm text-gray-500 mt-1">
                Seri No: {c.serialNumber}
              </div>
              <div className="mt-3 text-indigo-600 text-sm font-medium">
                Maglumat gor
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};
export default ComputerList;