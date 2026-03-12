"use client";

import Link from "next/link";
import { logout, getUser } from "../lib/auth";

export default function Navbar() {
  const user = getUser();

  return (
    <div className="bg-white shadow p-4 flex justify-between">

      <div className="space-x-6 font-medium">
        <Link href="/vendors">Vendors</Link>
        <Link href="/payouts">Payouts</Link>
      </div>

      <div className="flex items-center gap-4">
        <span className="text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded">
          {user?.role}
        </span>

        <button
          onClick={logout}
          className="bg-red-500 text-white px-3 py-1 rounded"
        >
          Logout
        </button>
      </div>
    </div>
  );
}