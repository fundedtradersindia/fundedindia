export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-[#000042] text-white relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute w-[600px] h-[600px] bg-blue-500/20 blur-3xl rounded-full"></div>

      <div className="relative z-10 text-center px-4">
        {/* Heading */}
        <h1 className="text-4xl md:text-8xl font-bold leading-tight">
          Built by traders <br />→ for traders.
        </h1>

        {/* Subtext */}
        <p className="mt-4 text-gray-300 max-w-xl mx-auto">
          Join over 2,000,000 traders in the world's leading firm. Trade in a
          fully simulated environment and earn rewards.
        </p>

        {/* Buttons */}
        <div className="mt-6 flex gap-4 justify-center">
          <button className="bg-blue-600 px-6 py-3 rounded-xl hover:bg-blue-700 transition font-semibold">
            Buy Evaluation
          </button>

          <button className="border px-6 py-3 rounded-xl hover:bg-white hover:text-black transition font-semibold border-white">
            Join Competition
          </button>
        </div>
      </div>
    </section>
  );
}
