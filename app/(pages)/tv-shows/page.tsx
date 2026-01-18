"use client"
import React, { useState } from "react";
import requests from "@/lib/requests";
import MovieRow from "../_components/MovieRow";
import Hero from "../_components/Hero";
import Header from "../_components/Header";
import VideoPlayerModal from "../_components/VideoPlayerModal";
import axios from "axios";

export default function TVShows() {
  const [trailerKey, setTrailerKey] = useState<string | null>(null);
  const API_KEY = "ad36400e154d34bb643d62a724b87f2f";

  const handlePlay = async (movie: any) => {
    try {
      const { data } = await axios.get(
        `https://api.themoviedb.org/3/tv/${movie.id}/videos?api_key=${API_KEY}`
      );
      const trailer = data.results.find((v: any) => v.type === "Trailer");
      setTrailerKey(trailer ? trailer.key : null);
    } catch (e) { console.error(e); }
  };

  return (
    <main className="bg-[#141414] min-h-screen">
      <Header />
      <Hero type="tv" /> {/* Waxaad Hero-ga u sheegi kartaa inuu TV soo qaado */}
      <div className="relative -mt-32 space-y-8 pb-20">
        <MovieRow title="Popular TV Shows" fetchURL={requests.requestTvPopular} onPlay={handlePlay} />
        <MovieRow title="Top Rated Series" fetchURL={requests.requestTvTopRated} onPlay={handlePlay} />
        <MovieRow title="Documentaries" fetchURL={requests.requestDocumentaries} onPlay={handlePlay} />
      </div>
      <VideoPlayerModal trailerKey={trailerKey} onClose={() => setTrailerKey(null)} />
    </main>
  );
}