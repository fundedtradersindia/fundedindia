export default function Navbar() {
  return (
    <header className="w-full fixed top-0 z-50 bg-[#000042]/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4 text-white">
        {/* Logo */}
        <h1 className="text-2xl font-bold">FundedIndia</h1>

        {/* Links */}
        <nav className="hidden md:flex gap-6 text-sm">
          <a href="#" className="hover:text-blue-400 text-base font-medium">
            Home
          </a>
          <a href="#" className="hover:text-blue-400 text-base font-medium">
            Trading Objectives
          </a>
          <a href="#" className="hover:text-blue-400 text-base font-medium">
            About
          </a>
          <a href="#" className="hover:text-blue-400 text-base font-medium">
            FAQ
          </a>
        </nav>

        {/* Buttons */}
        <div className="flex gap-3">
          <button className="font-bold border border-white/20 px-4 py-2 rounded-lg hover:bg-white hover:text-black transition">
            Sign up
          </button>
          <button className="font-bold border border-white/20 px-4 py-2 rounded-lg hover:bg-white hover:text-black transition">
            Dashboard
          </button>
        </div>
      </div>
    </header>
  );
}