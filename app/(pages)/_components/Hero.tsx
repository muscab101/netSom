"use client"
import React, { useEffect, useState } from 'react'
import axios from 'axios'
import requests from '@/lib/requests'

const Hero = () => {
  const [movie, setMovie] = useState<any>(null);

  useEffect(() => {
    axios.get(requests.requestTrending).then((response) => {
      const movies = response.data.results;
      const randomMovie = movies[Math.floor(Math.random() * movies.length)];
      setMovie(randomMovie);
    });
  }, []);

  if (!movie) return <div className="h-screen bg-[#141414]" />;

  return (
    <div className="w-full h-screen text-white relative">
      <div className="w-full h-full">
        {/* Gradients: Bidix (Madow) iyo Hoose (Si uu u milmo) */}
        <div className="absolute w-full h-full bg-gradient-to-r from-[#141414] via-transparent to-transparent z-10"></div>
        <div className="absolute w-full h-full bg-gradient-to-t from-[#141414] via-[#141414]/10 to-transparent z-10"></div>
        
        <img
          className="w-full h-full object-cover"
          src={`https://image.tmdb.org/t/p/original${movie?.backdrop_path}`}
          alt={movie?.title || movie?.name}
        />

        <div className="absolute w-full top-[35%] left-[5%] p-4 md:p-8 z-20">
          <h1 className="text-4xl md:text-7xl font-bold max-w-[800px] drop-shadow-xl">
            {movie?.title || movie?.name || movie?.original_name}
          </h1>
          
          <p className="text-gray-300 text-sm mt-4 font-semibold italic">
            Released: {movie?.release_date || movie?.first_air_date}
          </p>
          
          <p className="w-full md:max-w-[70%] lg:max-w-[50%] xl:max-w-[35%] text-gray-100 mt-4 text-lg line-clamp-3">
            {movie?.overview}
          </p>

          <div className="flex items-center gap-4 mt-6">
            <button className="bg-white text-black py-2.5 px-10 rounded-md hover:bg-gray-200 transition-all font-bold text-lg">
              Play
            </button>
            <button className="bg-gray-500/50 text-white py-2.5 px-10 rounded-md hover:bg-gray-500/70 transition-all font-bold text-lg backdrop-blur-md border border-gray-400/30">
              Watch Later
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hero