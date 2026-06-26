export default function TrustedCompanies() {
  const companies = [
    { name: "TechVenture", emoji: "🚀" },
    { name: "InnovateCorp", emoji: "⚡" },
    { name: "DataFlow", emoji: "📊" },
    { name: "CloudSync", emoji: "☁️" },
    { name: "AI Research", emoji: "🧠" },
    { name: "Future Labs", emoji: "🔬" },
  ];

  return (
    <section className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <p className="text-center text-foreground/60 text-sm font-semibold mb-10">
          Trusted by leading companies worldwide
        </p>
        
        <div className="flex flex-wrap justify-center items-center gap-8 sm:gap-12">
          {companies.map((company, idx) => (
            <div
              key={idx}
              className="glass-card px-6 py-3 rounded-lg hover:bg-white/10 transition-all hover:scale-105 cursor-pointer group"
              style={{
                animation: `slide-up 0.6s ease-out ${idx * 0.08}s both`,
              }}
            >
              <div className="flex items-center gap-2">
                <span className="text-2xl group-hover:scale-125 transition-transform">
                  {company.emoji}
                </span>
                <span className="font-semibold text-foreground/80">
                  {company.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
