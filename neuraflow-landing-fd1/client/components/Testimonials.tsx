import { Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Sarah Chen",
    role: "CEO at TechVenture",
    content:
      "We spent months doing manual data analysis. NeuraFlow cut that down to hours. Our team actually has time to think now instead of drowning in spreadsheets.",
    avatar: "🚀",
    rating: 5,
  },
  {
    id: 2,
    name: "Marcus Johnson",
    role: "Product Manager at InnovateCorp",
    content:
      "Honestly wasn't sure if it would work for us. It did. It works really well. We're now shipping features instead of wrestling with data.",
    avatar: "⚡",
    rating: 5,
  },
  {
    id: 3,
    name: "Elena Rodriguez",
    role: "Founder of CreativeStudio",
    content:
      "Found a bug? Their support team had it fixed before I finished my coffee. They actually care about solving problems, not just selling licenses.",
    avatar: "🎨",
    rating: 5,
  },
  {
    id: 4,
    name: "David Park",
    role: "CTO at DataFlow Systems",
    content:
      "Security and compliance was our biggest concern. They answered every question we had, in detail. No BS. Made compliance simple.",
    avatar: "🔒",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent via-pink-500/5 to-transparent overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Real teams, <span className="gradient-text">real results</span>
          </h2>
          <p className="text-lg sm:text-xl text-foreground/70 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what actual people are saying.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-20">
          {testimonials.map((testimonial, idx) => (
            <div
              key={testimonial.id}
              className="glass-card-hover p-8 rounded-2xl group hover:border-cyan-500/40 border-2 border-transparent transition-all"
              style={{
                animation: `slide-up 0.6s ease-out ${idx * 0.12}s both`,
              }}
            >
              {/* Rating */}
              <div className="flex gap-1 mb-6">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    size={20}
                    className="fill-yellow-400 text-yellow-400 group-hover:scale-110 transition-transform"
                    style={{ transitionDelay: `${i * 50}ms` }}
                  />
                ))}
              </div>

              {/* Quote */}
              <p className="text-foreground/85 mb-8 leading-relaxed text-lg">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 pt-6 border-t border-white/10">
                <div className="text-5xl group-hover:scale-125 transition-transform">{testimonial.avatar}</div>
                <div>
                  <h4 className="font-bold text-lg">{testimonial.name}</h4>
                  <p className="text-foreground/60 text-sm">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto pt-16 border-t border-white/10">
          {[
            { value: "50K+", label: "Active Users", emoji: "👥" },
            { value: "98%", label: "Satisfaction Rate", emoji: "⭐" },
            { value: "24/7", label: "Support Available", emoji: "🎯" },
          ].map((stat, idx) => (
            <div
              key={idx}
              className="text-center group hover:scale-110 transition-transform"
              style={{
                animation: `slide-up 0.6s ease-out ${0.8 + idx * 0.1}s both`,
              }}
            >
              <div className="text-5xl mb-3 group-hover:scale-125 transition-transform origin-center">
                {stat.emoji}
              </div>
              <div className="text-5xl font-bold gradient-text mb-2 group-hover:text-white transition-all">
                {stat.value}
              </div>
              <p className="text-foreground/70 text-lg">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
