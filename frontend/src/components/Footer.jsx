export default function Footer() {
  return (
    <footer className="bg-[#1e2a78] text-white ">
      {/* Top section */}
      <div className="max-w-7xl mx-auto px-6 py-8 border-b border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Logo */}
        <h1 className="text-lg font-semibold">FundedIndia</h1>

        {/* Social icons */}
        <div className="flex gap-5 text-lg">
          <i className="ri-discord-fill cursor-pointer hover:text-gray-300"></i>
          <i className="ri-facebook-fill cursor-pointer hover:text-gray-300"></i>
          <i className="ri-instagram-line cursor-pointer hover:text-gray-300"></i>
          <i className="ri-linkedin-fill cursor-pointer hover:text-gray-300"></i>
          <i className="ri-youtube-fill cursor-pointer hover:text-gray-300"></i>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-3">
          <span className="text-sm">4.7 / 5 ⭐⭐⭐⭐⭐</span>
          <span className="bg-green-500 text-xs px-2 py-1 rounded">
            Trustpilot
          </span>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="max-w-6xl mx-auto px-6 py-10 text-sm text-gray-300 space-y-6">
        <h2 className="text-white font-semibold">
          IMPORTANT INFORMATION & DISCLAIMER
        </h2>

        <div>
          <h3 className="font-medium text-white mb-1">
            SIMULATED TRADING ENVIRONMENT
          </h3>
          <p>
            All accounts provided by FundedIndia are demo accounts operating
            exclusively in a simulated trading environment. No actual trades are
            executed on live financial markets.
          </p>
        </div>

        <div>
          <h3 className="font-medium text-white mb-1">
            NO INVESTMENT SERVICES
          </h3>
          <p>
            The company does not provide investment advice. Participation in any
            program is voluntary and fees are strictly service fees.
          </p>
        </div>

        <div>
          <h3 className="font-medium text-white mb-1">GENERAL RISK WARNING</h3>
          <p>
            Trading involves substantial risk of loss. You should carefully
            consider your objectives and risk tolerance before participating.
          </p>
        </div>
      </div>

      {/* Bottom */}
      <div className="text-center text-gray-400 text-xs pb-6">
        © 2026 FundedIndia. All rights reserved.
      </div>
    </footer>
  );
}
