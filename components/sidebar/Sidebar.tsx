"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useClerk, SignOutButton } from "@clerk/nextjs";

export default function Sidebar() {
  const [moreOpen, setMoreOpen] = useState(false);
  const { signOut } = useClerk();

  return (
    <aside className="w-56 shrink-0 border-r border-gray-200 p-4 space-y-2">
      <nav className="flex flex-col gap-2">
        <Button href="/dashboard" variant="outline" className="justify-start">Home</Button>
        <Button href="/practice" variant="outline" className="justify-start">Practice</Button>
        <Button href="/leaderboards" variant="outline" className="justify-start">Leaderboards</Button>
        <Button href="/community" variant="outline" className="justify-start">Community</Button>
        <Button href="/shop" variant="outline" className="justify-start">Shop</Button>
        <Button href="/profile/username" variant="outline" className="justify-start">Profile</Button>
        <div className="pt-2">
          <Button variant="secondary" className="w-full justify-start" onClick={() => setMoreOpen(v => !v)}>More</Button>
          {moreOpen && (
            <div className="mt-2 rounded-md border border-gray-200 p-2 space-y-1">
              <Link href="/settings" className="block text-sm hover:underline">Settings</Link>
              <Link href="/help" className="block text-sm hover:underline">Help</Link>
              <SignOutButton redirectUrl="/">
                <button className="block text-left text-sm hover:underline w-full">Sign Out</button>
              </SignOutButton>
            </div>
          )}
        </div>
      </nav>
    </aside>
  );
}


