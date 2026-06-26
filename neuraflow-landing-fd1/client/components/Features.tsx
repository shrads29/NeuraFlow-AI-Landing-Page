import { useState } from "react";
import { ChevronDown, BarChart3, Zap, Shield, Brain } from "lucide-react";

const features = [
  {
    id: 1,
    icon: BarChart3,
    title: "AI Analytics",
    description: "Finally understand what's actually happening in your data. We'll show you what matters, explain why it matters, and what to do about it.",
    size: "large",
    gradient: "from-cyan-500 to-blue-500",
  },
  {
    id: 2,
    icon: Zap,
    title: "Automation Engine",
    description: "Those tedious tasks your team hates? Gone. NeuraFlow handles them while you sleep. Your people spend time on real work.",
    size: "medium",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    id: 3,
    icon: Shield,
    title: "Enterprise Security",
    description: "Bank-grade. GDPR, SOC 2, HIPAA compliant. Encrypted end-to-end. Sleep well knowing your data is actually safe.",
    size: "medium",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    id: 4,
    icon: Brain,
    title: "Predictive Intelligence",
    description: "Spot problems before they blow up. See opportunities before your competition does. Stay one step ahead with confidence.",
    size: "large",
    gradient: "from-pink-500 to-purple-500",
  },
];

export default function Features() {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  return (
    <section id="features" className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent via-purple-500/5 to-transparent overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Built for the <span className="gradient-text">work that matters</span>
          </h2>
          <p className="text-lg sm:text-xl text-foreground/70 max-w-3xl mx-auto">
            Simple tools that do the heavy lifting. No complexity, no fluff. Just results.
          </p>
        </div>

        {/* Desktop Bento Grid */}
        <div className="hidden lg:grid lg:grid-cols-4 gap-6 mb-12">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            const isLarge = feature.size === "large";
            return (
              <div
                key={feature.id}
                className={`glass-card-hover group p-8 rounded-2xl relative overflow-hidden transition-all ${
                  isLarge ? "lg:col-span-2 lg:row-span-2" : "lg:col-span-2"
                }`}
                style={{
                  animation: `slide-up 0.6s ease-out ${idx * 0.1}s both`,
                }}
              >
                {/* Gradient Background */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-10 transition-opacity rounded-2xl`}
                ></div>

                {/* Content */}
                <div className="relative z-10">
                  <div
                    className={`${
                      isLarge ? "w-16 h-16" : "w-12 h-12"
                    } rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 group-hover:scale-125 transition-all group-hover:shadow-lg group-hover:shadow-cyan-500/50 shadow-lg shadow-transparent`}
                  >
                    <Icon className="text-white" size={isLarge ? 32 : 24} />
                  </div>

                  <h3
                    className={`font-bold mb-4 leading-tight ${
                      isLarge ? "text-2xl sm:text-3xl" : "text-xl"
                    }`}
                  >
                    {feature.title}
                  </h3>
                  <p className="text-foreground/70 leading-relaxed">{feature.description}</p>
                </div>

                {/* Corner accent */}
                <div
                  className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${feature.gradient} opacity-5 rounded-full blur-2xl group-hover:opacity-10 transition-opacity`}
                ></div>
              </div>
            );
          })}
        </div>

        {/* Tablet Grid */}
        <div className="hidden md:grid lg:hidden grid-cols-2 gap-6 mb-12">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.id}
                className="glass-card-hover group p-8 rounded-2xl relative overflow-hidden transition-all"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-10 transition-opacity rounded-2xl`}
                ></div>

                <div className="relative z-10">
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                  >
                    <Icon className="text-white" size={24} />
                  </div>

                  <h3 className="font-bold mb-2 text-xl">{feature.title}</h3>
                  <p className="text-foreground/70 text-sm">{feature.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile Accordion */}
        <div className="md:hidden space-y-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            const isExpanded = expandedId === feature.id;
            return (
              <div key={feature.id} className="glass-card rounded-xl overflow-hidden">
                <button
                  onClick={() =>
                    setExpandedId(isExpanded ? null : feature.id)
                  }
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-white/5 transition-colors"
                >
                  <div className="flex items-center gap-4 text-left">
                    <div
                      className={`w-10 h-10 rounded-lg bg-gradient-to-br ${feature.gradient} flex items-center justify-center flex-shrink-0`}
                    >
                      <Icon className="text-white" size={20} />
                    </div>
                    <div>
                      <h3 className="font-bold">{feature.title}</h3>
                    </div>
                  </div>
                  <ChevronDown
                    size={20}
                    className={`flex-shrink-0 transition-transform ${
                      isExpanded ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isExpanded && (
                  <div className="px-6 pb-4 text-foreground/70 border-t border-white/10 animate-slide-up">
                    {feature.description}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
