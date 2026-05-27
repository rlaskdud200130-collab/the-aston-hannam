import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, CalendarRange } from 'lucide-react';

interface HeaderProps {
  onNavClick: (sectionId: string) => void;
  activeSection: string;
}

export default function Header({ onNavClick, activeSection }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: '사업개요', id: 'overview' },
    { label: '프리미엄가치', id: 'premium' },
    { label: '타입안내', id: 'types' },
    { label: '입지&호재', id: 'location' },
    { label: '갤러리', id: 'gallery' },
    { label: '분양문의', id: 'inquiry' },
    { label: '오시는길', id: 'directions' }
  ];

  const handleLinkClick = (id: string) => {
    onNavClick(id);
    setIsOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-brand-cream/90 backdrop-blur-md shadow-sm border-b border-brand-sand/30 py-4'
            : 'bg-gradient-to-b from-brand-charcoal/30 to-transparent py-6 text-white'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          <button
            onClick={() => handleLinkClick('hero')}
            className="flex flex-col items-center hover:opacity-80 transition-opacity select-none group text-center"
            id="header-logo-button"
          >
            <span className={`text-[11px] md:text-[13px] font-sans-lux tracking-[0.45em] uppercase font-medium leading-none transition-colors duration-300 ${isScrolled ? 'text-[#4a3f35]' : 'text-white'} -mr-[0.45em]`}>
              THE
            </span>
            <span className={`font-serif-logo font-normal tracking-[0.08em] text-3xl md:text-[40px] leading-[1.05] my-2.5 transition-colors duration-300 ${isScrolled ? 'text-[#4a3f35]' : 'text-white'}`}>
              ASTON
            </span>
            <span className={`text-[8px] md:text-[9.5px] uppercase tracking-[0.52em] font-sans-lux font-bold leading-none transition-colors duration-300 ${isScrolled ? 'text-[#c5a059]' : 'text-[#c5a059]'} -mr-[0.52em]`}>
              HANNAM
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <div className="flex space-x-8">
              {menuItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleLinkClick(item.id)}
                    className={`font-sans-lux text-xs md:text-sm font-medium tracking-widest relative py-2 transition-all duration-300 hover:text-brand-gold ${
                      isScrolled
                        ? isActive
                          ? 'text-brand-gold-dark font-semibold'
                          : 'text-brand-charcoal/80'
                        : isActive
                        ? 'text-brand-gold font-semibold'
                        : 'text-white/80'
                    }`}
                  >
                    {item.label}
                    {(isActive) && (
                      <motion.div
                        layoutId="activeIndicator"
                        className={`absolute bottom-0 left-1/4 right-1/4 h-[1.5px] rounded-full ${
                          isScrolled ? 'bg-brand-gold-dark' : 'bg-brand-gold'
                        }`}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="h-4 w-[1px] bg-brand-sand/50"></div>

            <button
              onClick={() => handleLinkClick('inquiry')}
              className={`flex items-center space-x-2 text-xs font-semibold tracking-widest border px-5 py-2.5 rounded-none uppercase transition-all duration-300 ${
                isScrolled
                  ? 'border-brand-gold text-brand-gold-dark hover:bg-brand-gold hover:text-white'
                  : 'border-white/50 text-white hover:bg-white hover:text-brand-charcoal'
              }`}
            >
              <CalendarRange className="w-3.5 h-3.5" />
              <span>PRIVATE BRIEFING BOOK</span>
            </button>
          </nav>

          {/* Mobile Buttons */}
          <div className="flex items-center lg:hidden space-x-4">
            <a
              href="tel:010-5750-7666"
              className={`flex items-center justify-center p-2 rounded-full border ${
                isScrolled
                  ? 'border-brand-gold-dark text-brand-gold-dark'
                  : 'border-white/40 text-white'
              }`}
            >
              <Phone className="w-4 h-4" />
            </a>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-1.5 focus:outline-none ${
                isScrolled ? 'text-brand-charcoal' : 'text-white'
              }`}
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-0 left-0 right-0 bottom-0 z-40 bg-brand-cream flex flex-col pt-24 px-8 pb-10"
          >
            <div className="flex flex-col space-y-6 flex-1 justify-center max-w-md mx-auto w-full">
              <div className="border-b border-brand-sand/30 pb-4 mb-4">
                <p className="font-serif-lux text-brand-gold text-sm tracking-[0.3em] uppercase">PRIVATE INQUIRY</p>
                <h3 className="font-serif-lux text-xl text-brand-charcoal mt-1">디애스턴 한남</h3>
              </div>

              {menuItems.map((item, index) => (
                <motion.button
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  key={item.id}
                  onClick={() => handleLinkClick(item.id)}
                  className={`text-left font-sans-lux text-base font-medium tracking-widest py-3 border-b border-brand-sand/20 ${
                    activeSection === item.id ? 'text-brand-gold-dark font-semibold pl-2' : 'text-brand-charcoal-light'
                  }`}
                >
                  <span className="font-serif-lux text-brand-gold mr-3">0{(index + 1)}</span>
                  {item.label}
                </motion.button>
              ))}

              <div className="pt-8 flex flex-col space-y-3">
                <button
                  onClick={() => handleLinkClick('inquiry')}
                  className="w-full bg-brand-charcoal text-brand-cream text-xs font-semibold tracking-widest py-4 rounded-none hover:bg-brand-charcoal-light transition-colors flex items-center justify-center space-x-2"
                >
                  <CalendarRange className="w-4 h-4 text-brand-gold" />
                  <span>실시간 프라이빗 투어 예약</span>
                </button>
                <a
                  href="tel:010-5750-7666"
                  className="w-full border border-brand-gold text-brand-gold-dark text-xs font-semibold tracking-widest py-4 rounded-none hover:bg-brand-beige transition-colors flex items-center justify-center space-x-2"
                >
                  <Phone className="w-4 h-4" />
                  <span>대표전화 연결 (010-5750-7666)</span>
                </a>
              </div>
            </div>
            <div className="text-center text-[10px] text-brand-muted tracking-widest mt-auto">
              THE ASTON HANNAM • PRIVATE BRAND BOOM
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
