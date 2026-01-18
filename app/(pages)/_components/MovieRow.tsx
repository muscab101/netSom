"use client"
import React, { useEffect, useState, useRef } from 'react'
import axios from 'axios'
import MovieCard from './MovieCard'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface Props {
  title: string;
  fetchURL: string;
  onPlay: (movie: any) => void;
}

const MovieRow = ({ title, fetchURL, onPlay }: Props) => {
  const [movies, setMovies] = useState<any[]>([]);
  const rowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function fetchData() {
      const request = await axios.get(fetchURL);
      setMovies(request.data.results.slice(0, 15)); // Kaliya 15 filim
      return request;
    }
    fetchData();
  }, [fetchURL]);

  const slide = (direction: 'left' | 'right') => {
    if (rowRef.current) {
      const { scrollLeft, clientWidth } = rowRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      rowRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative z-40 px-4 md:px-12 w-full group">
      <h2 className="text-white font-semibold text-lg md:text-xl mb-3">{title}</h2>
      
      <div className="relative flex items-center group/arrows">
        {/* Arrow Bidix */}
        <ChevronLeft 
          onClick={() => slide('left')}
          className="absolute left-0 z-50 bg-black/50 rounded-full size-10 cursor-pointer opacity-0 group-hover/arrows:opacity-100 transition-opacity text-white hidden md:block"
        />

        <div 
          ref={rowRef}
          className="flex gap-2 overflow-x-scroll scroll-smooth no-scrollbar w-full py-2"
        >
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} onPlay={onPlay} />
          ))}
        </div>

        {/* Arrow Midig */}
        <ChevronRight 
          onClick={() => slide('right')}
          className="absolute right-0 z-50 bg-black/50 rounded-full size-10 cursor-pointer opacity-0 group-hover/arrows:opacity-100 transition-opacity text-white hidden md:block"
        />
      </div>
    </div>
  )
}

export default MovieRow;