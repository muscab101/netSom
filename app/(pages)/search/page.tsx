"use client"
import { useSearchParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import axios from "axios";

export default function SearchResults() {
  const searchParams = useSearchParams();
  const q = searchParams.get("q");
  const [results, setResults] = useState([]);
  const router = useRouter();
  const API_KEY = "ad36400e154d34bb643d62a724b87f2f";

  useEffect(() => {
    if (q) {
      const fetchSearch = async () => {
        const { data } = await axios.get(
          `https://api.themoviedb.org/3/search/multi?api_key=${API_KEY}&query=${q}`
        );
        setResults(data.results);
      };
      fetchSearch();
    }
  }, [q]);

  return (
    <div className="bg-[#141414] min-h-screen pt-24 px-8 md:px-16 text-white">
      <h1 className="text-2xl mb-8 text-gray-400">Results for: <span className="text-white font-bold">{q}</span></h1>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {results.map((m: any) => (
          <div 
            key={m.id} 
            onClick={() => router.push(`/search/${m.id}?type=${m.media_type || 'movie'}`)}
            className="cursor-pointer hover:scale-105 transition duration-300"
          >
            <img 
              src={`https://image.tmdb.org/t/p/w500/${m.poster_path || m.backdrop_path}`} 
              className="rounded-lg shadow-xl h-72 w-full object-cover"
              alt={m.title}
            />
            <p className="mt-2 text-sm font-medium">{m.title || m.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}