"use client";
import { useParams, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import axios from "axios";
import Header from "../../_components/Header";
import { Play, Plus } from "lucide-react";

export default function Details() {
  const { id } = useParams();
  const searchParams = useSearchParams();
  const type = searchParams.get("type") || "movie";
  const [data, setData] = useState<any>(null);
  const API_KEY = "ad36400e154d34bb643d62a724b87f2f";

  useEffect(() => {
    axios.get(`https://api.themoviedb.org/3/${type}/${id}?api_key=${API_KEY}`)
      .then(res => setData(res.data));
  }, [id, type]);

  if (!data) return null;

  return (
    <div className="bg-[#141414] min-h-screen text-white">
      <Header />
      <div className="relative h-[70vh]">
        <img src={`https://image.tmdb.org/t/p/original/${data.backdrop_path}`} className="w-full h-full object-cover opacity-50" alt="" />
        <div className="absolute bottom-10 px-12 space-y-5">
          <h1 className="text-6xl font-bold">{data.title || data.name}</h1>
          <p className="max-w-2xl text-lg text-gray-300">{data.overview}</p>
          <div className="flex gap-4">
             <button className="bg-white text-black px-8 py-2 rounded font-bold flex items-center gap-2"><Play fill="black"/> Play</button>
             <button className="bg-gray-500/50 px-8 py-2 rounded font-bold flex items-center gap-2"><Plus/> My List</button>
          </div>
        </div>
      </div>
    </div>
  );
}