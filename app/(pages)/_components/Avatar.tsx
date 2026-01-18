"use client";

import React from "react";
import {
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
} from "@clerk/nextjs";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Bell } from "lucide-react";

const Avatar = () => {
  return (
    <div className="flex items-center gap-4">
      {/* ✅ User login yahay */}
      <SignedIn>
        {/* Search */}
        <Input
          type="text"
          placeholder="Search..."
          className="w-64"
        />

        {/* Notification Bell */}
        <button className="relative p-2 rounded-full hover:bg-muted">
          <Bell className="h-5 w-5" />

          {/* Notification count (optional) */}
          <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-red-500 text-white text-xs flex items-center justify-center">
            3
          </span>
        </button>

        {/* User avatar */}
        <UserButton />
      </SignedIn>

      <SignedOut>
        <SignUpButton mode="modal">
          <Button variant="outline">Sign Up</Button>
        </SignUpButton>
      </SignedOut>
    </div>
  );
};

export default Avatar;
