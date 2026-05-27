import { motion } from 'motion/react';
import { BUSINESS_DATA } from '../data';
import { Building2, Layers, Landmark, LandmarkIcon } from 'lucide-react';

export default function BusinessSummary() {
  const renderFormattedValue = (value: string) => {
    // Matches optional whitespace around key premium units
    const regex = /(\d+(?:,\d+)*(?:\.\d+)?\s*(?:세대|평|㎡|대|층|%))/g;
    const parts = value.split(regex);
    
    return parts.map((part, index) => {
      const isMatch = /(\d+(?:,\d+)*(?:\.\d+)?\s*(?:세대|평|㎡|대|층|%))/.test(part);
      if (isMatch) {
        const match = part.match(/^(\d+(?:,\d+)*(?:\.\d+)?)\s*(세대|평|㎡|대|층|%)$/);
        if (match) {
          const [, num, unit] = match;
          return (
            <span key={index} className="inline-flex items-baseline font-sans">
              <span className="font-bold text-brand-gold-dark text-sm md:text-base mr-0.5 tracking-tight">
                {num}
              </span>
              <span className="text-xs md:text-sm text-brand-charcoal font-medium mr-1 select-text">
                {unit}
              </span>
            </span>
          );
        }
      }
      return <span key={index} className="text-brand-muted font-sans text-xs md:text-sm font-normal">{part}</span>;
    });
  };

  return (
    <section id="overview" className="py-24 md:py-32 bg-brand-cream relative overflow-hidden">
      {/* Background soft lighting overlay */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-beige/30 rounded-full blur-[120px] pointer-events-none -mr-96" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-brand-sand/20 rounded-full blur-[100px] pointer-events-none -ml-60" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center md:text-left mb-16 md:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center md:justify-start space-x-2 text-brand-gold font-serif-lux text-xs md:text-sm tracking-[0.3em] uppercase mb-4"
          >
            <span>01</span>
            <span className="w-8 h-[1px] bg-brand-gold"></span>
            <span>Project Overview</span>
          </motion.div>
          
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-serif-lux text-3xl md:text-5xl text-brand-charcoal tracking-tight font-medium"
            >
              사업개요
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-brand-muted text-sm md:text-base max-w-xl font-normal leading-relaxed text-center md:text-left"
            >
              한남의 중심, 하이엔드 라이프의 진짜 시작을 알리는 무결한 입지와 가치를 명문화합니다. 최고 수준의 건설 전문가들과 수려한 한강 줄기를 지휘하는 시그니처 랜드마크입니다.
            </motion.p>
          </div>
        </div>

        {/* Highlight Banner Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-brand-charcoal text-brand-beige p-8 md:p-12 mb-16 relative overflow-hidden flex flex-col md:flex-row items-center justify-between"
          id="overview-hero-card"
        >
          {/* subtle pattern overlay */}
          <div className="absolute inset-0 bg-radial-gradient from-transparent to-black/30 opacity-70" />
          
          <div className="relative z-10 max-w-2xl mb-8 md:mb-0">
            <span className="text-brand-gold font-serif-lux text-xs tracking-[0.2em] uppercase block mb-3">GRAND DESIGN PHILOSOPHY</span>
            <h3 className="text-xl md:text-3.5xl font-sans font-normal text-white mb-4 leading-snug">
              <span className="text-brand-gold font-bold text-2xl md:text-4.5xl tracking-tight mr-1 font-sans select-text">166</span>
              <span className="text-white select-text font-sans">세대만을 위해 허락된</span>
              <br />
              <span className="font-serif-lux text-xl md:text-3xl text-white">한남동의 독보적인 헤리티지 영토</span>
            </h3>
            <p className="text-brand-sand/70 text-sm leading-relaxed max-w-lg">
              디애스턴 한남은 자연 경관과 지형 설계의 특권적인 가치를 지형적으로 살려, 166세대의 입주민들만이 시각적 침범 없이 파노라마 한강 비스타를 누리도록 완벽하게 가두어 설계한 아늑한 성입니다.
            </p>
          </div>

          <div className="relative z-10 grid grid-cols-2 gap-4 w-full md:w-auto shrink-0 md:pl-8 border-t md:border-t-0 md:border-l border-white/10 pt-6 md:pt-0">
            <div className="p-6 bg-white/[0.03] border border-white/10 backdrop-blur-sm hover:border-brand-gold/30 transition-all duration-300">
              <Building2 className="w-6 h-6 text-brand-gold mb-3" />
              <div className="text-[10px] text-brand-sand/50 uppercase tracking-[0.15em] font-medium">TOTAL RESIDENCES</div>
              <div className="text-2xl md:text-3.5xl font-sans text-white mt-1.5 flex items-baseline">
                <span className="text-brand-gold font-bold tracking-tight">166</span>
                <span className="text-[10px] text-brand-sand/60 font-sans tracking-normal ml-1 uppercase">Units</span>
              </div>
            </div>
            <div className="p-6 bg-white/[0.03] border border-white/10 backdrop-blur-sm hover:border-brand-gold/30 transition-all duration-300">
              <Layers className="w-6 h-6 text-brand-gold mb-3" />
              <div className="text-[10px] text-brand-sand/50 uppercase tracking-[0.15em] font-medium">PARKING CAPACITY</div>
              <div className="text-2xl md:text-3.5xl font-sans text-white mt-1.5 flex items-baseline">
                <span className="text-brand-gold font-bold tracking-tight">2.17</span>
                <span className="text-[10px] text-brand-sand/60 font-sans tracking-normal ml-1 uppercase">Cars / Unit</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Detailed Spec Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-x-16 items-start">
          
          {/* Left Column - Specifications List */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-0 divide-y divide-brand-sand/40 border-t border-b border-brand-sand/40"
          >
            {BUSINESS_DATA.slice(0, 4).map((spec, i) => (
              <div key={i} className="py-4 md:py-5 flex items-start justify-between gap-4">
                <span className="font-sans-lux text-xs md:text-sm font-semibold text-brand-charcoal tracking-wide shrink-0 w-24 md:w-32">
                  {spec.title}
                </span>
                <span className="font-sans-lux text-xs md:text-sm text-right md:text-left flex-1 font-medium select-text leading-relaxed">
                  {renderFormattedValue(spec.value)}
                </span>
              </div>
            ))}
          </motion.div>

          {/* Right Column - Specifications List CONTINUED */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="space-y-0 divide-y divide-brand-sand/40 border-t border-b border-brand-sand/40"
          >
            {BUSINESS_DATA.slice(4).map((spec, i) => (
              <div key={i} className="py-4 md:py-5 flex items-start justify-between gap-4">
                <span className="font-sans-lux text-xs md:text-sm font-semibold text-brand-charcoal tracking-wide shrink-0 w-24 md:w-32">
                  {spec.title}
                </span>
                <span className="font-sans-lux text-xs md:text-sm text-right md:text-left flex-1 font-medium select-text leading-relaxed">
                  {renderFormattedValue(spec.value)}
                </span>
              </div>
            ))}
            
            {/* Call Action in spec grid */}
            <div className="py-6 flex flex-col sm:flex-row items-center gap-4 justify-between pt-8">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-brand-gold/10 flex items-center justify-center text-brand-gold-dark">
                  <LandmarkIcon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] text-brand-muted uppercase tracking-widest font-semibold">Inquiry Office</p>
                  <p className="text-sm font-bold text-brand-charcoal">분양 홍보관 (전관 사전예약제)</p>
                </div>
              </div>
              <a
                href="tel:010-5750-7666"
                className="bg-brand-gold hover:bg-brand-charcoal transition-all duration-300 text-white text-xs font-semibold tracking-widest px-6 py-3.5 flex items-center gap-2 group"
              >
                <span>홍보관 즉시 연결</span>
                <span className="group-hover:translate-x-1 duration-300 transition-transform">→</span>
              </a>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
