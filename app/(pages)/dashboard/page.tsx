"use client";

import { useState, useEffect } from "react";
import { useUser } from "@clerk/nextjs";
import { db } from "@/lib/firebase";
import { 
  collection, 
  query, 
  onSnapshot, 
  orderBy, 
  setDoc, 
  doc, 
  serverTimestamp,
  deleteDoc
} from "firebase/firestore";
import axios from "axios";
import requests from "@/lib/requests";

// Components
import Header from "../_components/Header";
import Hero from "../_components/Hero";
import MovieRow from "../_components/MovieRow";
import VideoPlayerModal from "../_components/VideoPlayerModal";
import { Trash2 } from "lucide-react"; // Si loo tirtiro hal filim

export default function Dashboard() {
  const { user, isLoaded } = useUser();
  const [history, setHistory] = useState<any[]>([]);
  const [trailerKey, setTrailerKey] = useState<string | null>(null);
  const API_KEY = "ad36400e154d34bb643d62a724b87f2f";

  // 1. Kasoo aqri History-ga (Recent) gaarka u ah Clerk User ID
  useEffect(() => {
    if (!isLoaded || !user) return;

    const q = query(
      collection(db, "users", user.id, "history"), 
      orderBy("watchedAt", "desc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      setHistory(snapshot.docs.map((doc) => ({ docId: doc.id, ...doc.data() })));
    });

    return () => unsubscribe();
  }, [user, isLoaded]);

  // 2. Play iyo Kaydinta History-ga (Recent)
  const handlePlay = async (movie: any) => {
    try {
      const type = movie.media_type === 'tv' ? 'tv' : 'movie';
      const { data } = await axios.get(
        `https://api.themoviedb.org/3/${type}/${movie.id}/videos?api_key=${API_KEY}`
      );
      const trailer = data.results.find((v: any) => v.type === "Trailer" || v.type === "Teaser");

      if (trailer) setTrailerKey(trailer.key);

      // Kaydi History-ga Firestore
      if (user) {
        await setDoc(doc(db, "users", user.id, "history", movie.id.toString()), {
          id: movie.id,
          title: movie.title || movie.name,
          backdrop_path: movie.backdrop_path,
          poster_path: movie.poster_path,
          media_type: type,
          watchedAt: serverTimestamp(),
        });
      }
    } catch (e) {
      console.error("Error:", e);
    }
  };

  // 3. Tirtirista hal filim oo history-ga ku jira
  const removeFromHistory = async (e: React.MouseEvent, movieId: string) => {
    e.stopPropagation(); // Si uusan filimku u play-gareeynin markaad tirtirayso
    if (user) {
      await deleteDoc(doc(db, "users", user.id, "history", movieId));
    }
  };

  if (!isLoaded) return <div className="h-screen bg-[#141414] flex items-center justify-center text-white">Loading...</div>;

  return (
    <main className="bg-[#141414] min-h-screen relative pb-20 overflow-x-hidden font-sans">
      <Header />
      <Hero onPlay={handlePlay} />

      <div className="relative -mt-32 md:-mt-44 space-y-10 z-30">
        
        {/* RECENTLY WATCHED (HISTORY) SECTION */}
        {history.length > 0 && (
          <div className="pl-4 md:pl-12">
            <div className="flex items-center justify-between pr-8 mb-4">
              <h2 className="text-white text-lg md:text-2xl font-bold border-l-4 border-red-600 pl-3">
                Recently Watched
              </h2>
            </div>
            
            <div className="flex gap-4 overflow-x-auto no-scrollbar py-4 pr-10">
              {history.map((m) => (
                <div 
                  key={m.docId} 
                  className="group relative min-w-[180px] md:min-w-[260px] cursor-pointer"
                  onClick={() => handlePlay(m)}
                >
                  <img 
                    src={`https://image.tmdb.org/t/p/w500/${m.backdrop_path || m.poster_path}`} 
                    className="rounded-md object-cover border border-white/10 group-hover:brightness-50 transition duration-300 shadow-lg"
                    alt={m.title} 
                  />
                  
                  {/* Tirtir Badhanka (kaliya markaad hover saarto ayuu u muuqanayaa) */}
                  <button 
                    onClick={(e) => removeFromHistory(e, m.id.toString())}
                    className="absolute top-2 right-2 p-1.5 bg-black/60 rounded-full opacity-0 group-hover:opacity-100 hover:bg-red-600 transition duration-300"
                  >
                    <Trash2 size={16} className="text-white" />
                  </button>

                  <div className="absolute bottom-2 left-2 opacity-0 group-hover:opacity-100 transition duration-300">
                    <p className="text-white text-sm font-bold truncate w-40 md:w-56">{m.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <MovieRow title="Trending Now" fetchURL={requests.requestTrending} onPlay={handlePlay} />
        <MovieRow title="Top Rated" fetchURL={requests.requestTopRated} onPlay={handlePlay} />
        <MovieRow title="Action Movies" fetchURL={requests.requestAction} onPlay={handlePlay} />
      </div>

      <VideoPlayerModal 
        trailerKey={trailerKey} 
        onClose={() => setTrailerKey(null)} 
      />
    </main>
  );
}