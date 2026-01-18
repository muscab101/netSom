"use client"
import { useUser } from "@clerk/nextjs";
import { useState, useEffect } from "react";
import { db } from "@/lib/firebase";
import { collection, onSnapshot, query } from "firebase/firestore";
import Header from "../_components/Header";

export default function MyList() {
  const { user } = useUser();
  const [myList, setMyList] = useState<any[]>([]);

  useEffect(() => {
    if (!user) return;
    const q = query(collection(db, "users", user.id, "myList"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setMyList(snapshot.docs.map((doc) => doc.data()));
    });
    return () => unsubscribe();
  }, [user]);

  return (
    <main className="bg-[#141414] min-h-screen pt-24 text-white px-8 md:px-16">
      <Header />
      <h1 className="text-3xl font-bold mb-8 font-sans">My List</h1>
      {myList.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {myList.map((m) => (
            <div key={m.id} className="cursor-pointer hover:scale-105 transition duration-300">
              <img src={`https://image.tmdb.org/t/p/w500/${m.poster_path}`} className="rounded-md" alt={m.title} />
              <p className="mt-2 text-sm">{m.title || m.name}</p>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-500">You haven't added any movies to your list yet.</p>
      )}
    </main>
  );
}