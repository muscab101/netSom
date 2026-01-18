"use client";

import { SignInButton, SignedIn, SignedOut, UserButton } from "@clerk/nextjs";
import Link from "next/link";
import { ChevronRight, Play, Check, Plus, Minus } from "lucide-react";
import { useState } from "react";
import Image from "next/image";
import logo from "../public/logo.png";

export default function LandingPage() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const pricing = [
    { name: "Basic", price: "$4.99", features: ["720p Video", "Good Quality", "Watch on Phone/Tablet"] },
    { name: "Standard", price: "$9.99", features: ["1080p Video", "Better Quality", "Watch on 2 Screens"] },
    { name: "Premium", price: "$14.99", features: ["4K + HDR", "Best Quality", "Watch on 4 Screens"] },
  ];

  const faqs = [
    { q: "What is NETSOM?", a: "NETSOM is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries, and more." },
    { q: "How much does NETSOM cost?", a: "Watch NETSOM on your smartphone, tablet, Smart TV, laptop, or streaming device, all for one fixed monthly fee. Plans range from $4.99 to $14.99 a month." },
    { q: "Where can I watch?", a: "Watch anywhere, anytime. Sign in with your NETSOM account to watch instantly on the web at netsom.com from your personal computer." },
  ];

  return (
    <div className=" text-white">
      
      {/* NAVBAR */}
      <nav className="absolute top-0 w-full flex items-center justify-between px-6 md:px-16 py-6 z-50">
        <Image src={logo} alt="NETSOM Logo" className=" w-40 cursor-pointer" />
        <div className="flex items-center gap-4">
          <SignedOut>
            <SignInButton mode="modal">
              <button className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded font-bold transition-all text-sm">
                Sign In
              </button>
            </SignInButton>
          </SignedOut>
          <SignedIn>
            <Link href="/dashboard" className="bg-red-600 px-5 py-2 rounded font-bold text-sm">Dashboard</Link>
            <UserButton afterSignOutUrl="/" />
          </SignedIn>
        </div>
      </nav>

      {/* HERO SECTION */}
      <div className="relative h-[90vh] flex flex-col items-center justify-center text-center px-4">
        <div className="absolute inset-0 bg-[url('https://assets.nflxext.com/ffe/siteui/vlv3/f841d4c7-10e1-40af-bca1-07e3f8eb14af/6159345c-29d9-43c3-888e-e21d604e76d3/US-en-20220502-popsignuptwoweeks-perspective_alpha_website_medium.jpg')] bg-cover bg-center opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black" />
        
        <div className="relative z-10 space-y-6 max-w-4xl">
          <h2 className="text-5xl md:text-7xl font-black leading-tight">Unlimited movies, TV shows, and more.</h2>
          <p className="text-xl md:text-2xl font-medium">Watch anywhere. Cancel anytime.</p>
          <p className="text-lg text-zinc-300">Ready to watch? Enter your email to create or restart your membership.</p>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-3">
            <SignedIn>
              <Link href="/dashboard" className="bg-red-600 hover:bg-red-700 px-10 py-4 rounded-md font-bold text-2xl flex items-center gap-2 group transition-all">
                Finish Signup <ChevronRight className="group-hover:translate-x-1 transition" />
              </Link>
            </SignedIn>
            <SignedOut>
              <SignInButton mode="modal">
                <button className="bg-red-600 hover:bg-red-700 px-10 py-4 rounded-md font-bold text-2xl flex items-center gap-2 group transition-all">
                  Get Started <ChevronRight className="group-hover:translate-x-1 transition" />
                </button>
              </SignInButton>
            </SignedOut>
          </div>
        </div>
      </div>

      <hr className="h-2 bg-zinc-800 border-none" />

      {/* MOST POPULAR SECTION */}
      {/* <section className="py-20 px-6 md:px-16 bg-black">
        <h3 className="text-3xl font-bold mb-10">Most Popular on NETSOM</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="group relative overflow-hidden rounded-md cursor-pointer transition-transform hover:scale-105">
              <img src={`https://image.tmdb.org/t/p/w500/${i === 1 ? 'qhb1qB9977BTv9v8t69X7Yp098f.jpg' : '8Cd96Bqc7D7STFmVMHlxCX98v9C.jpg'}`} alt="movie" className="w-full h-auto" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition">
                <Play className="fill-white" size={48} />
              </div>
            </div>
          ))}
        </div>
      </section> */}

      {/* <hr className="h-2 bg-zinc-800 border-none" /> */}

      {/* PRICING SECTION */}
      <section className="py-20 px-6 md:px-16 text-center">
        <h3 className="text-4xl font-bold mb-12">Choose the plan that's right for you</h3>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricing.map((plan, idx) => (
            <div key={idx} className="bg-zinc-900 p-8 rounded-sm border border-zinc-800 hover:border-red-600 transition group">
              <h4 className="text-2xl font-bold mb-4">{plan.name}</h4>
              <p className="text-4xl font-black text-red-600 mb-6">{plan.price}<span className="text-sm text-zinc-400 font-normal">/mo</span></p>
              <ul className="space-y-4 text-left mb-8">
                {plan.features.map((f, i) => (
                  <li key={i} className="flex items-center gap-3 text-zinc-300">
                    <Check size={18} className="text-red-600" /> {f}
                  </li>
                ))}
              </ul>
              <button className="w-full bg-zinc-800 group-hover:bg-red-600 py-3 rounded font-bold transition">Choose {plan.name}</button>
            </div>
          ))}
        </div>
      </section>

      <hr className="h-2 bg-zinc-800 border-none" />

      {/* FAQ SECTION */}
      <section className="py-20 px-6 md:px-16 max-w-4xl mx-auto">
        <h3 className="text-4xl font-bold text-center mb-12">Frequently Asked Questions</h3>
        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-zinc-800 transition">
              <button 
                onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                className="w-full p-6 flex items-center justify-between text-xl md:text-2xl text-left border-b border-black"
              >
                {faq.q} {activeFaq === idx ? <Minus /> : <Plus />}
              </button>
              {activeFaq === idx && <div className="p-6 text-xl text-zinc-300 border-b border-black animate-in fade-in slide-in-from-top-2">{faq.a}</div>}
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-20 px-6 md:px-16 text-zinc-500 text-sm">
        <p className="mb-6">Questions? Call 1-800-NETSOM</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 underline">
          <p>FAQ</p>
          <p>Account</p>
          <p>Privacy</p>
          <p>Cookie Preferences</p>
          <p>Help Center</p>
          <p>Terms of Use</p>
          <p>Corporate Information</p>
          <p>Contact Us</p>
        </div>
        <p className="mt-10">NETSOM Somalia. Built for entertainment.</p>
      </footer>

    </div>
  );
}