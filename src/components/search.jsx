import React, { useState } from "react";
import { Search } from "lucide-react"; // optional icon lib (lucide-react)

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearch) onSearch(query);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center w-full shadow-[0_0_40px_rgba(0,0,0,0.3)] mx-auto bg-white rounded-2xl shadow-md border border-gray-200 overflow-hidden"
    >
      <input
        type="text"
        placeholder="Search..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="flex-grow px-4 py-2 text-gray-700 outline-none"
      />

    
      <button
        type="submit"
        className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white flex items-center justify-center"
      >
        <Search size={20} />
      </button>
    </form>
  );
}
