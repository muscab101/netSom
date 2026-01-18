"use client"
import React, { useState } from "react";
import requests from "@/lib/requests";
import MovieRow from "../_components/MovieRow";
import Header from "../_components/Header";
import VideoPlayerModal from "../_components/VideoPlayerModal";

export default function Movies() {
  const [trailerKey, setTrailerKey] = useState<string | null>(null);

  return (
    <main className="bg-[#141414] min-h-screen pt-20">
      <Header />
      <div className="px-8 py-10">
        <h1 className="text-4xl font-bold text-white mb-8">Movies</h1>
        <div className="space-y-12">
          <MovieRow title="Action Thrillers" fetchURL={requests.requestAction} onPlay={() => {}} />
          <MovieRow title="Comedy Hits" fetchURL={requests.requestComedy} onPlay={() => {}} />
          <MovieRow title="Horror Movies" fetchURL={requests.requestHorror} onPlay={() => {}} />
          <MovieRow title="Romance" fetchURL={requests.requestRomance} onPlay={() => {}} />
        </div>
      </div>
      <VideoPlayerModal trailerKey={trailerKey} onClose={() => setTrailerKey(null)} />
    </main>
  );
}