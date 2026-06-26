import { useState } from "react";
import { Menu, X } from "lucide-react";

interface NavbarProps {
  isDark: boolean;
  setIsDark: (value: boolean) => void;
}

export default function Navbar({ isDark, setIsDark }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-2xl bg-background/70 border-b border-white/10 shadow-lg shadow-cyan-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2 group cursor-pointer w-fit">
            <div className="w-9 h-9 bg-gradient-to-br from-cyan-400 to-purple-500 rounded-lg flex items-center justify-center font-bold text-white transform group-hover:scale-125 transition-all group-hover:shadow-lg group-hover:shadow-cyan-500/50 shadow-lg shadow-transparent">
              N
            </div>
            <span className="text-2xl font-bold gradient-text">NeuraFlow</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-foreground/80 hover:text-foreground transition-colors font-medium hover:border-b-2 hover:border-cyan-400/50 pb-1">
              Features
            </a>
            <a href="#pricing" className="text-foreground/80 hover:text-foreground transition-colors font-medium hover:border-b-2 hover:border-cyan-400/50 pb-1">
              Pricing
            </a>
            <a href="#testimonials" className="text-foreground/80 hover:text-foreground transition-colors font-medium hover:border-b-2 hover:border-cyan-400/50 pb-1">
              Testimonials
            </a>
            <button
              onClick={() => setIsDark(!isDark)}
              className="p-2 rounded-lg glass-card hover:bg-white/10 hover:border-cyan-500/50 transition-all hover:scale-110 active:scale-95"
            >
              {isDark ? "☀️" : "🌙"}
            </button>
            <button className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all hover:scale-105 active:scale-95">
              Get Started
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2">
            <button
              onClick={() => setIsDark(!isDark)}
              className="p-2 rounded-lg glass-card hover:bg-white/10 transition-colors"
            >
              {isDark ? "☀️" : "🌙"}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg glass-card hover:bg-white/10 transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-1 animate-slide-up">
            <a
              href="#features"
              className="block px-4 py-3 text-foreground/80 hover:text-foreground hover:bg-white/5 rounded-lg transition-all font-medium"
              onClick={() => setIsOpen(false)}
            >
              Features
            </a>
            <a
              href="#pricing"
              className="block px-4 py-3 text-foreground/80 hover:text-foreground hover:bg-white/5 rounded-lg transition-all font-medium"
              onClick={() => setIsOpen(false)}
            >
              Pricing
            </a>
            <a
              href="#testimonials"
              className="block px-4 py-3 text-foreground/80 hover:text-foreground hover:bg-white/5 rounded-lg transition-all font-medium"
              onClick={() => setIsOpen(false)}
            >
              Testimonials
            </a>
            <button className="w-full px-6 py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all hover:scale-105 active:scale-95">
              Get Started
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
