import { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Bot } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-surface-50/80 backdrop-blur-md border-b border-surface-200 py-4 shadow-sm'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-brand-700 text-white p-2 rounded-xl">
              <Bot className="w-6 h-6" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight text-surface-950">
              TT Agent
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-medium text-surface-800 hover:text-brand-700 transition-colors">Tính năng</a>
            <a href="#how-it-works" className="text-sm font-medium text-surface-800 hover:text-brand-700 transition-colors">Cách hoạt động</a>
            <a href="#pricing" className="text-sm font-medium text-surface-800 hover:text-brand-700 transition-colors">Bảng giá</a>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <a href="#login" className="text-sm font-medium text-surface-800 hover:text-brand-700 transition-colors">
              Đăng nhập
            </a>
            <a
              href="#demo"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-brand-700 hover:bg-brand-800 rounded-full transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
            >
              Dùng thử miễn phí
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 text-surface-800"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-surface-50 border-b border-surface-200 overflow-hidden"
          >
            <div className="flex flex-col px-4 py-6 space-y-4">
              <a href="#features" className="text-base font-medium text-surface-900" onClick={() => setIsMobileMenuOpen(false)}>Tính năng</a>
              <a href="#how-it-works" className="text-base font-medium text-surface-900" onClick={() => setIsMobileMenuOpen(false)}>Cách hoạt động</a>
              <a href="#pricing" className="text-base font-medium text-surface-900" onClick={() => setIsMobileMenuOpen(false)}>Bảng giá</a>
              <hr className="border-surface-200" />
              <a href="#login" className="text-base font-medium text-surface-900" onClick={() => setIsMobileMenuOpen(false)}>Đăng nhập</a>
              <a
                href="#demo"
                className="inline-flex justify-center flex-1 px-5 py-3 text-sm font-medium text-white bg-brand-700 rounded-full"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Dùng thử miễn phí
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
