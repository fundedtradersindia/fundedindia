export default function Features() {
  return (
    <section className="bg-[#000042] text-white py-16">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-center text-2xl font-semibold mb-10">
          Why FundedIndia?
        </h2>

        <div className="grid md:grid-cols-4 gap-6">
          {[
            "Fast Payouts",
            "Trusted Platform",
            "Global Traders",
            "24/7 Support",
          ].map((item, i) => (
            <div
              key={i}
              className="border border-white/10 rounded-xl p-6 hover:bg-white/5 transition"
            >
              <h3 className="font-medium">{item}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
