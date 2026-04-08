import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

function Navbar() {
  const pathname = usePathname();
  return (
    <nav className="navbar px-20 border-b border-b-white/10">
      <div className="navbar-start">
        <Link href="/">
          <h1 className="text-xl font-semibold">Next task</h1>
        </Link>
      </div>
      <div className="navbar-center gap-7">
        <Link
          href="/"
          className={
            pathname === "/"
              ? "text-amber-400"
              : "text-white hover:text-gray-300 transition-all"
          }
        >
          Home
        </Link>
        <Link
          href="/recipes"
          className={
            pathname === "/recipes"
              ? "text-amber-400"
              : "text-white hover:text-gray-300 transition-all"
          }
        >
          Recipes
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
