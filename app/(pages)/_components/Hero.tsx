"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import requests from "@/lib/requests";
import { Play, Info } from "lucide-react";

// 1. Qeexidda nooca xogta (TypeScript Interface)
interface HeroProps {
  onPlay?: (movie: any) => void;
}

const Hero = ({ onPlay }: HeroProps) => {
  const [movie, setMovie] = useState<any>(null);

  useEffect(() => {
    const fetchMovie = async () => {
      const { data } = await axios.get(requests.requestTrending);
      const randomMovie = data.results[Math.floor(Math.random() * data.results.length)];
      setMovie(randomMovie);
    };
    fetchMovie();
  }, []);

  if (!movie) return <div className="h-[80vh] bg-black" />;

  return (
    <div className="relative h-[80vh] w-full">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={`https://image.tmdb.org/t/p/original/${movie?.backdrop_path}`}
          alt={movie?.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-center h-full px-4 md:px-12 space-y-4 max-w-2xl">
        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
          {movie?.title || movie?.name || movie?.original_name}
        </h1>
        <p className="text-gray-300 text-sm md:text-lg line-clamp-3">
          {movie?.overview}
        </p>

        <div className="flex items-center gap-3">
          {/* Halkan waa meesha uu onPlay ka shaqaynayo */}
          <button 
            onClick={() => onPlay && onPlay(movie)}
            className="flex items-center gap-2 bg-white text-black px-6 py-2 md:px-8 md:py-3 rounded hover:bg-white/80 transition font-bold"
          >
            <Play className="fill-black" size={24} /> Play
          </button>
          <button className="flex items-center gap-2 bg-gray-500/50 text-white px-6 py-2 md:px-8 md:py-3 rounded hover:bg-gray-500/40 transition font-bold">
            <Info size={24} /> More Info
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;