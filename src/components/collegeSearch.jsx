import React, { useEffect, useState, useMemo, useRef } from "react";
import collegesData from "./colleges_india_1000.json";

export default function CollegeSearchApp() {
  const [colleges, setColleges] = useState([]);
  const [query, setQuery] = useState("");
  const [citySuggestions, setCitySuggestions] = useState([]);
  const [selectedCity, setSelectedCity] = useState("");
  const [results, setResults] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    setColleges(collegesData);
  }, []);

  const cities = useMemo(() => {
    const s = new Set();
    colleges.forEach((c) => s.add(c.city));
    return Array.from(s).sort();
  }, [colleges]);

  useEffect(() => {
    if (!query) {
      setCitySuggestions([]);
      return;
    }
    const q = query.toLowerCase();
    const matches = cities
      .filter((c) => c.toLowerCase().includes(q))
      .slice(0, 8);
    setCitySuggestions(matches);
  }, [query, cities]);

  useEffect(() => {
    if (!colleges || colleges.length === 0) return;

    if (!selectedCity) {
      setResults(colleges);
    } else {
      const filtered = colleges.filter(
        (c) => c.city.trim().toLowerCase() === selectedCity.trim().toLowerCase()
      );
      filtered.sort(
        (a, b) =>
          b.is_government - a.is_government || b.established - a.established
      );
      setResults(filtered);
    }
  }, [selectedCity, colleges]);

  useEffect(() => {
    if (colleges && colleges.length > 0) {
      setResults(colleges);
    }
  }, [colleges]);

  const onType = (e) => {
    setQuery(e.target.value);
    setShowSuggestions(true);
  };

  const pickCity = (city) => {
    setSelectedCity(city);
    setQuery(city);
    setShowSuggestions(false);
    inputRef.current?.blur();
  };

  const clear = () => {
    setQuery("");
    setSelectedCity("");
    setResults([]);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-6">
      <div className="max-w-5xl mx-auto">
        <header className="mb-8 text-center">
          {/* <h1 className="text-4xl font-bold tracking-tight text-white">College Finder — India</h1> */}
          <p className="text-gray-400 mt-2">
            Find your perfect college with a focus on government institutions.
          </p>
        </header>

        <section className="bg-gray-800 p-6 rounded-3xl shadow-lg border border-gray-700">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="relative flex-1 w-full">
              <input
                ref={inputRef}
                value={query}
                onChange={onType}
                onFocus={() => setShowSuggestions(true)}
                className="w-full bg-gray-700 border border-gray-600 rounded-2xl p-4 text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-300 placeholder-gray-400"
                placeholder="Search your city (e.g., Mumbai, Chennai)"
                aria-label="City search"
              />
              {showSuggestions && citySuggestions.length > 0 && (
                <ul className="absolute z-20 left-0 right-0 bg-gray-700 border border-gray-600 rounded-2xl mt-2 max-h-48 overflow-auto shadow-xl">
                  {citySuggestions.map((c, i) => (
                    <li
                      key={i}
                      onClick={() => pickCity(c)}
                      className="p-4 cursor-pointer hover:bg-purple-700 transition-colors duration-200"
                    >
                      {c}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => pickCity(query)}
                className="px-6 py-4 bg-purple-600 text-white rounded-2xl font-semibold hover:bg-purple-700 transition-colors duration-200 transform hover:scale-105"
              >
                Search
              </button>
              <button
                onClick={clear}
                className="px-6 py-4 border border-gray-600 rounded-2xl text-gray-300 hover:bg-gray-700 transition-colors duration-200"
              >
                Clear
              </button>
            </div>
          </div>
          <div className="mt-6">
            <span className="text-sm text-gray-400">Popular Cities:</span>
            <div className="mt-2 flex flex-wrap gap-2">
              {[
                "Mumbai",
                "Delhi",
                "Bengaluru",
                "Hyderabad",
                "Kolkata",
                "Chennai",
                "Pune",
                "Lucknow",
                "Patna",
                "Bhubaneswar",
              ].map((c) => (
                <button
                  key={c}
                  onClick={() => pickCity(c)}
                  className="text-sm px-4 py-2 border border-gray-600 rounded-full text-gray-300 hover:bg-gray-700 transition-colors duration-200"
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </section>

        <main className="mt-10">
          <h2 className="text-2xl font-bold mb-5">
            {selectedCity ? (
              <>
                Showing colleges in{" "}
                <span className="text-purple-400">{selectedCity}</span> —{" "}
                {results.length} found
              </>
            ) : (
              <>
                Showing <span className="text-purple-400">All Colleges</span> —{" "}
                {results.length} found
              </>
            )}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {results.map((col) => (
              <article
                key={col.id}
                className="bg-gray-800 p-6 rounded-3xl shadow-md border border-gray-700 transition duration-300 hover:shadow-lg hover:bg-gray-700 hover:scale-[1.02] transform"
              >
                <div className="flex justify-between items-start gap-4 mb-4">
                  <div className="flex-1">
                    <h3 className="font-bold text-lg text-white">{col.name}</h3>
                    <p className="text-sm text-gray-400 mt-1">
                      {col.type} • {col.state} • {col.established}
                    </p>
                  </div>
                  <div
                    className={`text-xs px-3 py-1 rounded-full font-semibold ${
                      col.is_government
                        ? "bg-green-800 text-green-200"
                        : "bg-yellow-800 text-yellow-200"
                    }`}
                  >
                    {col.is_government ? "Government" : "Private"}
                  </div>
                </div>

                <div className="mt-4">
                  <strong className="text-white text-base">Courses:</strong>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {col.courses?.split(";").map((c, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 rounded-full bg-gray-700 text-gray-300 text-xs"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4">
                  <strong className="text-white text-base">Facilities:</strong>
                  <div className="mt-1 text-xs text-gray-400">
                    {col.facilities?.replace(/;/g, ", ")}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-gray-700 flex items-center justify-between">
                  <div className="text-xs text-gray-400">
                    <p>{col.phone}</p>
                    <p>{col.email}</p>
                  </div>
                  <div>
                    <a
                      className="text-purple-400 text-sm hover:underline"
                      href={`mailto:${col.email}`}
                    >
                      Contact
                    </a>
                  </div>
                </div>
              </article>
            ))}
            {results.length === 0 && (
              <div className="col-span-full p-8 text-center text-gray-500 rounded-2xl bg-gray-800">
                {selectedCity
                  ? `No colleges found for ${selectedCity}.`
                  : "No colleges available."}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
