import Link from "next/link";
import "../globals.css";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-black/70 backdrop-blur-md text-white z-50">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-8 py-4">
        {/* โลโก้หรือชื่อ */}
        <h1 className="text-xl font-semibold tracking-wide hover:opacity-80 transition">
          Whiskey.dev
        </h1>

        {/* เมนู */}
        <div className="flex gap-8 text-sm font-medium">
          <Link
            href="/"
            className="relative group"
          >
            Home
            <span className="absolute left-0 bottom-[-4px] w-0 h-[1px] bg-white group-hover:w-full transition-all duration-300"></span>
          </Link>

          <Link
            href="/robot"
            className="relative group"
          >
            Robotic
            <span className="absolute left-0 bottom-[-4px] w-0 h-[1px] bg-white group-hover:w-full transition-all duration-300"></span>
          </Link>

          <Link
            href="/model1"
            className="relative group"
          >
            Model1
            <span className="absolute left-0 bottom-[-4px] w-0 h-[1px] bg-white group-hover:w-full transition-all duration-300"></span>
          </Link>

          <Link
            href="/model2"
            className="relative group"
          >
            Model2
            <span className="absolute left-0 bottom-[-4px] w-0 h-[1px] bg-white group-hover:w-full transition-all duration-300"></span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
