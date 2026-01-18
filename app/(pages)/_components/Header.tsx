"use client";

import React, { useState, useEffect } from "react";
import logo from "../../../public/logo.png";
import Image from "next/image";
import { useRouter, usePathname } from "next/navigation"; // usePathname ayaa lagu daray
import {
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
  useUser,
} from "@clerk/nextjs";
import { Bell, Menu, Search, ChevronRight, Settings, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();
  const pathname = usePathname(); // Kani wuxuu qabanayaa bogga aad joogto (e.g., "/movies")
  const { user } = useUser();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) setIsScrolled(true);
      else setIsScrolled(false);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSearch = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && searchQuery.trim() !== "") {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  // Navbar items oo hadda si otomaatig ah u ogaanaya isActive
  const navbar = [
    { name: "Home", link: "/dashboard" },
    { name: "TV Shows", link: "/tv-shows" },
    { name: "Movies", link: "/movies" },
    { name: "New & Popular", link: "/new-and-popular" },
    { name: "My List", link: "/my-list" },
  ];

  return (
    <nav
      className={`fixed top-0 w-full h-16 md:h-20 flex items-center justify-between px-4 md:px-12 z-50 transition-all duration-500 ${
        isScrolled ? "bg-[#141414]" : "bg-transparent"
      }`}
    >
      {/* LEFT SIDE: Logo & Desktop Navigation */}
      <div className="flex items-center gap-4 md:gap-10">
        <Image
          src={logo}
          alt="Netflix Logo"
          className="w-24 md:w-32 h-auto cursor-pointer object-contain"
          onClick={() => router.push("/dashboard")}
        />

        <ul className="hidden lg:flex space-x-5 items-center">
          {navbar.map((item, index) => {
            // Hubi haddii pathname uu la mid yahay link-ga navbar-ka
            const isActive = pathname === item.link;
            
            return (
              <li
                key={index}
                className={`cursor-pointer text-sm transition hover:text-gray-300 ${
                  isActive ? "text-white font-bold" : "text-gray-300/80"
                }`}
              >
                <a href={item.link}>{item.name}</a>
              </li>
            );
          })}
        </ul>
      </div>

      {/* RIGHT SIDE: Search, Notifications, & Auth */}
      <div className="flex items-center gap-3 md:gap-5">
        <SignedIn>
          <div className="relative hidden md:flex items-center">
            <Search className="absolute left-3 h-4 w-4 text-gray-400" />
            <Input
              type="text"
              placeholder="Titles, people, genres"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleSearch}
              className="pl-10 w-44 lg:w-64 bg-white/10 border-white/10 text-white rounded-full h-9 focus:ring-1 focus:ring-red-600 outline-none"
            />
          </div>

          <button className="relative p-2 text-white hidden md:block">
            <Bell className="h-6 w-6" />
            <span className="absolute top-1 right-1 h-4 w-4 rounded-full bg-red-600 text-[10px] flex items-center justify-center font-bold">
              3
            </span>
          </button>

          <div className="hidden lg:block">
            <UserButton afterSignOutUrl="/" />
          </div>
        </SignedIn>

        <SignedOut>
          <SignUpButton mode="modal">
            <Button className="bg-red-600 hover:bg-red-700 text-white font-bold px-5 h-9">
              Sign In
            </Button>
          </SignUpButton>
        </SignedOut>

        {/* MOBILE MENU */}
        <div className="lg:hidden">
          <Sheet>
            <SheetTrigger className="text-white outline-none">
              <Menu className="size-7" />
            </SheetTrigger>

            <SheetContent
              side="right"
              className="bg-[#141414]/98 backdrop-blur-xl w-full sm:w-[350px] text-white border-l border-white/10 p-0 flex flex-col"
            >
              <div className="p-8 bg-gradient-to-b from-red-900/20 to-transparent border-b border-white/10">
                <SignedIn>
                  <div className="flex items-center gap-7">
                    <div className="scale-150 origin-left ml-2 mt-4">
                      <UserButton afterSignOutUrl="/" />
                    </div>
                    <div>
                      <p className="text-lg font-bold">{user?.firstName || "User"}</p>
                      <p className="text-xs text-gray-400">Premium Member</p>
                    </div>
                  </div>
                </SignedIn>
                <SignedOut>
                  <h2 className="text-red-600 font-black text-3xl tracking-tighter">NETSOM</h2>
                </SignedOut>
              </div>

              {/* Mobile Search */}
              <div className="p-4 md:hidden border-b border-white/10">
                <div className="relative flex items-center">
                  <Search className="absolute left-3 h-4 w-4 text-gray-400" />
                  <Input
                    type="text"
                    placeholder="Search titles..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={handleSearch}
                    className="pl-10 w-full bg-white/10 border-white/10 text-white rounded-md h-10"
                  />
                </div>
              </div>

              <ul className="flex flex-col gap-2 p-4 mt-4 flex-1">
                {navbar.map((item, index) => {
                  const isActive = pathname === item.link;
                  return (
                    <li key={index}>
                      <a
                        href={item.link}
                        className={`flex items-center w-full p-4 rounded-sm transition-all ${
                          isActive
                            ? "bg-white/10 text-white font-bold border-l-4 border-red-600"
                            : "hover:bg-white/5 text-gray-400 hover:text-white"
                        }`}
                      >
                        <span className="flex-1">{item.name}</span>
                        <ChevronRight className={`size-4 opacity-50 ${isActive ? "text-red-600 opacity-100" : ""}`} />
                      </a>
                    </li>
                  );
                })}
              </ul>

              <div className="p-6 mt-auto border-t border-white/10 space-y-4 mb-6 text-gray-400">
                <div className="flex items-center gap-3 hover:text-white cursor-pointer transition">
                  <Settings className="size-5" />
                  <span className="text-sm">App Settings</span>
                </div>
                <div className="flex items-center gap-3 hover:text-white cursor-pointer transition">
                  <LogOut className="size-5" />
                  <span className="text-sm">Account</span>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
};

export default Header;