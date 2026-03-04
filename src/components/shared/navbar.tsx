"use client";

import { Avatar, AvatarFallback } from "../ui/avatar";

export function Navbar() {
  return (
    <div className="h-16 border-b flex items-center justify-between px-6">
      <h1 className="font-semibold">Dashboard</h1>

      <Avatar>
        <AvatarFallback>SA</AvatarFallback>
      </Avatar>
    </div>
  );
}
