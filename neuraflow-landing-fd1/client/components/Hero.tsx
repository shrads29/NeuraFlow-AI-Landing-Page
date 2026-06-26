import { ArrowRight, Zap, Play } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-32 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-20 w-96 h-96 bg-cyan-500/25 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/25 rounded-full blur-3xl animate-float" style={{ animationDelay: "1s" }}></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-pink-500/15 rounded-full blur-3xl animate-pulse-slow"></div>
      </div>

      <div className="max-w-6xl mx-auto text-center">
        {/* Badge */}
        <div className="mb-8 inline-block animate-slide-up">
          <div className="glass-card px-4 py-2 rounded-full hover:bg-white/10 transition-all">
            <div className="flex items-center space-x-2">
              <span className="text-cyan-400 text-lg">✨</span>
              <span className="text-sm font-semibold gradient-text">Built by teams, for teams</span>
              <span className="text-cyan-400 text-lg">✨</span>
            </div>
          </div>
        </div>

        {/* Main Heading */}
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight animate-slide-up" style={{ animationDelay: "0.1s" }}>
          <span className="gradient-text block">Stop doing the work</span>
          <span className="text-white">let your </span>
          <span className="gradient-text">AI do it</span>
        </h1>

        {/* Subheading */}
        <p className="text-lg sm:text-xl text-foreground/75 mb-10 max-w-3xl mx-auto leading-relaxed animate-slide-up" style={{ animationDelay: "0.2s" }}>
          NeuraFlow handles the tedious stuff so you can focus on what matters. Get real insights from your data, automate the busy work, and actually have time to think.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-20 animate-slide-up" style={{ animationDelay: "0.3s" }}>
          <button className="px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 text-white font-bold text-lg hover:shadow-2xl hover:shadow-cyan-500/50 transition-all hover:scale-105 flex items-center justify-center gap-2 group active:scale-95">
            Start Free Trial
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="px-8 py-4 rounded-xl glass-card-hover font-bold text-lg flex items-center justify-center gap-2 group hover:border-cyan-500/60">
            <Play size={18} className="group-hover:scale-110 transition-transform" />
            Watch Demo
          </button>
        </div>

        {/* Dashboard Preview with Animation */}
        <div className="relative mb-12 animate-slide-up" style={{ animationDelay: "0.4s" }}>
          <div className="glass-card p-8 sm:p-12 rounded-2xl border-2 border-cyan-500/30 hover:border-cyan-500/60 transition-all hover:bg-white/10 group">
            {/* AI Dashboard Animation */}
            <div className="space-y-6">
              {/* Header with Status */}
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse shadow-lg shadow-green-400/50"></div>
                  <div className="h-4 w-40 bg-gradient-to-r from-cyan-500/40 to-transparent rounded animate-pulse"></div>
                </div>
                <div className="text-sm text-cyan-400 font-semibold">Live Analytics</div>
              </div>

              {/* Grid Animation */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="bg-white/5 rounded-lg p-4 border border-white/5 hover:border-cyan-500/30 transition-all group/card"
                    style={{
                      animation: `slide-up 0.6s ease-out ${0.5 + i * 0.1}s both`,
                    }}
                  >
                    <div className="h-2 w-16 bg-gradient-to-r from-purple-500 to-transparent rounded mb-3 group-hover/card:from-purple-400 transition-all"></div>
                    <div className="space-y-2">
                      <div className="h-2 w-12 bg-gradient-to-r from-cyan-500/30 to-transparent rounded"></div>
                      <div className="h-2 w-10 bg-gradient-to-r from-cyan-500/20 to-transparent rounded"></div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Chart Animation */}
              <div className="mt-10 flex items-end justify-between gap-2 h-24">
                {[40, 65, 85, 55, 95, 70].map((height, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-t bg-gradient-to-t from-cyan-500 via-purple-500 to-transparent opacity-70 hover:opacity-100 hover:shadow-lg hover:shadow-cyan-500/30 transition-all group-hover:opacity-90"
                    style={{
                      height: `${height}%`,
                      animation: `slide-up 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) ${0.6 + i * 0.1}s both`,
                    }}
                  ></div>
                ))}
              </div>

              {/* Performance Stats */}
              <div className="grid grid-cols-3 gap-4 mt-10 pt-8 border-t border-white/10">
                <div className="text-center group/stat">
                  <div className="text-3xl font-bold gradient-text group-hover/stat:scale-110 transition-transform">2.5x</div>
                  <div className="text-sm text-foreground/60 mt-1">Faster Processing</div>
                </div>
                <div className="text-center group/stat">
                  <div className="text-3xl font-bold gradient-text group-hover/stat:scale-110 transition-transform">99.9%</div>
                  <div className="text-sm text-foreground/60 mt-1">Uptime SLA</div>
                </div>
                <div className="text-center group/stat">
                  <div className="text-3xl font-bold gradient-text group-hover/stat:scale-110 transition-transform">24/7</div>
                  <div className="text-sm text-foreground/60 mt-1">Support</div>
                </div>
              </div>
            </div>
          </div>

          {/* Floating Status Indicators */}
          <div className="absolute -top-6 right-12 glass-card px-4 py-3 rounded-lg animate-float shadow-lg shadow-cyan-500/20 border border-cyan-500/30">
            <div className="flex items-center space-x-2">
              <Zap size={18} className="text-yellow-400 animate-pulse" />
              <span className="text-sm font-semibold">AI Engine Active</span>
            </div>
          </div>

          <div className="absolute bottom-12 -left-6 glass-card px-4 py-3 rounded-lg animate-float shadow-lg shadow-purple-500/20 border border-purple-500/30" style={{ animationDelay: "0.5s" }}>
            <div className="flex items-center space-x-2">
              <span className="text-lg">🧠</span>
              <span className="text-sm font-semibold">Learning Model</span>
            </div>
          </div>
        </div>

        {/* Trust Badge */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-8 pt-8 border-t border-white/10">
          <div className="text-center sm:text-left">
            <p className="text-foreground/60 text-sm mb-2">Trusted by leading companies</p>
            <div className="flex items-center space-x-4">
              {["🚀", "⚡", "🔥", "💡"].map((emoji, i) => (
                <div key={i} className="text-2xl opacity-60 hover:opacity-100 transition-opacity">
                  {emoji}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
