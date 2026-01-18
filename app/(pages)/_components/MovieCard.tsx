"use client"
import React from 'react'
import { Play, Heart } from 'lucide-react'

const MovieCard = ({ movie, onPlay }: { movie: any, onPlay: (m: any) => void }) => {
  return (
    <div 
      onClick={() => onPlay(movie)}
      className="relative min-w-[160px] sm:min-w-[200px] md:min-w-[240px] h-[100px] md:h-[140px] cursor-pointer group overflow-hidden rounded-md transition-all duration-300 hover:shadow-[0_0_20px_rgba(229,9,20,0.5)] border border-transparent hover:border-gray-500"
    >
      <img
        src={`https://image.tmdb.org/t/p/w500/${movie?.backdrop_path || movie?.poster_path}`}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        alt={movie?.title}
      />

      {/* Hover Overlay */}
      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
        <div className="bg-white/20 backdrop-blur-md p-3 rounded-full hover:bg-white/90 transition group/icon">
          <Play size={24} className="fill-white group-hover/icon:fill-black text-white group-hover/icon:text-black" />
        </div>
        <div className="bg-white/20 backdrop-blur-md p-3 rounded-full hover:bg-red-600 transition">
          <Heart size={24} className="text-white" />
        </div>
      </div>
    </div>
  )
}
export default MovieCard;