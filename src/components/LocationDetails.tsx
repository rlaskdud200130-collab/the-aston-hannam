import { useState } from 'react';
import { motion } from 'motion/react';
import { LOCATION_FEATURES, DEV_BENEFITS } from '../data';
import { MapPin, ArrowUpRight, Compass, Timer, Sparkles } from 'lucide-react';

interface SchematicPoint {
  id: string;
  name: string;
  sub?: string;
  distance?: string;
  left: number; // percentage
  top: number; // percentage
  isCenter?: boolean;
  isLandmark?: boolean;
  desc?: string;
}

const SCHEMA_POINTS: SchematicPoint[] = [
  {
    id: 'the-aston',
    name: '디 애스턴 한남',
    sub: '용산구 한남동 490번지',
    left: 50,
    top: 50,
    isCenter: true,
    desc: '최고 부촌 한남동 490번지에 위치하여, 한강 영구 조망과 한남뉴타운 메가 개발 가치의 지리적 중심점(Core)을 오롯이 선점합니다.'
  },
  {
    id: 'nine-one',
    name: '나인원 한남',
    distance: '도보 8분 / 600m',
    left: 24,
    top: 32,
    desc: '초고가 대단지 신흥 랜드마크 아파트로서 바로 인근에 마주 정립하여 최고의 소장 가치를 자랑합니다.'
  },
  {
    id: 'the-hill',
    name: '한남 더 힐',
    distance: '차량 3분 / 800m',
    left: 68,
    top: 22,
    desc: '독보적인 녹지 공간과 기조를 지닌 한남동 최상위 하이엔드 대단지 아파트 단지입니다.'
  },
  {
    id: 'un-village',
    name: '유엔빌리지',
    distance: '도보 5분 / 350m',
    left: 78,
    top: 44,
    desc: '엄격한 치안망과 철저한 사생활 보호가 완성되어 있는 한남동 전통 부호들의 정원형 주거 타운.'
  },
  {
    id: 'paarc-hannam',
    name: '장학 파르크한남',
    distance: '차량 2분 / 450m',
    left: 84,
    top: 62,
    desc: '유엔빌리지 한강변 전면에 조차하여 탁월한 영구 조망과 독보적 거동 편의를 갖춘 최상위 고급 주택.'
  },
  {
    id: 'afer-hannam',
    name: '아페르 한남',
    distance: '차량 4분 / 1.2km',
    left: 14,
    top: 45,
    desc: '남산 공원 바로 비탈 아래에 정위하여 도심 속 푸른 숲 조망과 아방가르드한 테라스 정경을 수놓습니다.'
  },
  {
    id: 'newtown-3',
    name: '한남뉴타운 3구역',
    distance: '연접 개발 단지',
    left: 18,
    top: 65,
    desc: '약 1만 여 세대 규모의 미래 혁신적 명품 주거 중심지로 탈바꿈 중인 메가 포텐셜 한남뉴타운 수혜 구역.'
  },
  {
    id: 'namsan',
    name: '남산공원',
    left: 16,
    top: 12,
    isLandmark: true
  },
  {
    id: 'bridge',
    name: '한남대교',
    left: 35,
    top: 80,
    isLandmark: true
  }
];

export default function LocationDetails() {
  const [hoveredPointId, setHoveredPointId] = useState<string | null>(null);
  const currentPoint = SCHEMA_POINTS.find(p => p.id === hoveredPointId) || SCHEMA_POINTS[0];

  return (
    <section id="location" className="py-24 md:py-32 bg-brand-beige relative overflow-hidden">
      {/* Background Soft Shadows */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-brand-sand/15 rounded-full blur-[100px] pointer-events-none -ml-40" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center space-x-2 text-brand-gold font-serif-lux text-xs md:text-sm tracking-[0.3em] uppercase mb-4"
          >
            <span>04</span>
            <span className="w-8 h-[1px] bg-brand-gold"></span>
            <span>Premium Location & vision</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif-lux text-3xl md:text-5xl text-brand-charcoal tracking-tight font-medium mb-6"
          >
            입지환경 & 개발호재
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-brand-muted text-sm md:text-base max-w-2xl mx-auto font-normal leading-relaxed text-center"
          >
            남산을 등지고 한강을 굽어보는 천혜의 배산임수 명당, 한남동의 영존하는 품격 위에 한남뉴타운 개발 수혜라는 전례 없는 비전 가치가 영예롭게 더해집니다.
          </motion.p>
        </div>

        {/* Dynamic Layout: Two Column - Left: Location, Right: Vision Benefits */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Block - Pure Location features with distances */}
          <div className="col-span-1 lg:col-span-6 space-y-8">
            <div className="border-b border-brand-sand pb-4">
              <span className="text-brand-gold font-serif-lux text-xs tracking-widest uppercase font-semibold">PART 01. ENVIRONMENT</span>
              <h3 className="text-xl md:text-2xl font-serif-lux font-semibold text-brand-charcoal mt-1">
                완벽에 도달한 한남 프리미엄 입지
              </h3>
            </div>

            {/* Elegant Interactive Graphic Map Representation */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-brand-cream border border-brand-sand/40 p-4 md:p-6 aspect-[16/11] relative flex flex-col justify-between overflow-hidden shadow-md select-none group/map"
              id="editorial-schematic-map"
              role="region"
              aria-label="디 애스턴 한남 지리적 중심도"
            >
              {/* SVG Map Lines & Elements */}
              <div className="absolute inset-0 w-full h-full pointer-events-none z-10">
                <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                  {/* Decorative Subtle River Fill (Han River) */}
                  <path 
                    d="M 0 100 L 0 85 Q 25 78 50 84 T 100 80 L 100 100 Z" 
                    fill="#f0ebe0" 
                    stroke="#dcd2be" 
                    strokeWidth="0.4"
                    opacity="0.9"
                  />

                  {/* Concentric Schematic range rings from center (50, 50) */}
                  <circle cx="50" cy="50" r="16" fill="none" stroke="#e0d6be" strokeWidth="0.25" strokeDasharray="1 1.5" opacity="0.7" />
                  <circle cx="50" cy="50" r="32" fill="none" stroke="#e0d6be" strokeWidth="0.25" strokeDasharray="1 1.5" opacity="0.45" />

                  {/* Connecting Centrality Lines */}
                  {SCHEMA_POINTS.filter(p => !p.isCenter && !p.isLandmark).map((point) => {
                    const isHovered = hoveredPointId === point.id;
                    return (
                      <g key={point.id}>
                        {/* Shimmer golden line behind on hover */}
                        {isHovered && (
                          <line
                            x1={50}
                            y1={50}
                            x2={point.left}
                            y2={point.top}
                            stroke="#c5a880"
                            strokeWidth="1.2"
                            opacity="0.3"
                          />
                        )}
                        <line
                          x1={50}
                          y1={50}
                          x2={point.left}
                          y2={point.top}
                          stroke={isHovered ? '#b8966c' : '#decfa8'}
                          strokeWidth={isHovered ? '0.75' : '0.35'}
                          strokeDasharray={isHovered ? 'none' : '1.5 2'}
                          className="transition-all duration-300"
                        />
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Map Controls / Header */}
              <div className="relative z-20 flex justify-between items-start">
                <div>
                  <span className="text-[9px] uppercase font-bold text-brand-gold-dark tracking-[0.25em] font-serif-lux block">HANNAM GOLDEN CLUSTER</span>
                  <p className="text-sm font-bold text-brand-charcoal mt-0.5 tracking-tight font-serif-lux">대표 명품 주거 중심도</p>
                </div>
                <div className="flex items-center gap-2">
                  <Compass className="w-5 h-5 text-brand-gold-dark animate-spin-slow" />
                </div>
              </div>

              {/* Map Points Layer (HTML Absolute) */}
              <div className="absolute inset-0 z-20">
                {/* Center Node: Di Aston */}
                <div 
                  className="absolute left-[50%] top-[50%] -translate-x-1/2 -translate-y-1/2 z-30 flex flex-col items-center select-text"
                  onMouseEnter={() => setHoveredPointId('the-aston')}
                  onMouseLeave={() => setHoveredPointId(null)}
                >
                  <div className="absolute bottom-5 bg-brand-charcoal border border-brand-gold text-center py-1 px-2.5 shadow-lg flex flex-col items-center whitespace-nowrap">
                    <span className="text-[7px] text-brand-gold font-bold tracking-[0.2em] uppercase leading-none mb-0.5">한남동 490번지 코어</span>
                    <span className="text-[10px] font-sans font-black text-brand-beige tracking-wider leading-none">디 애스턴 한남</span>
                    <div className="w-1.5 h-1.5 bg-brand-charcoal border-r border-b border-brand-gold rotate-45 transform translate-y-1" />
                  </div>

                  <div className="relative">
                    <div className="absolute -inset-4 w-12 h-12 rounded-full bg-brand-gold/20 animate-ping opacity-55 pointer-events-none" />
                    <div className="absolute -inset-2.5 w-9 h-9 rounded-full bg-brand-gold/25 animate-pulse pointer-events-none" />
                    <div className="w-5 h-5 rounded-full bg-brand-charcoal border-2 border-brand-gold flex items-center justify-center relative shadow-md">
                      <div className="w-2 h-2 rounded-full bg-brand-gold animate-pulse" />
                    </div>
                  </div>
                </div>

                {/* Surrounding Complexes */}
                {SCHEMA_POINTS.filter(p => !p.isCenter && !p.isLandmark).map((point) => {
                  const isHovered = hoveredPointId === point.id;

                  return (
                    <div
                      key={point.id}
                      className="absolute -translate-x-1/2 -translate-y-1/2 z-25 cursor-pointer flex flex-col items-center"
                      style={{ left: `${point.left}%`, top: `${point.top}%` }}
                      onMouseEnter={() => setHoveredPointId(point.id)}
                      onMouseLeave={() => setHoveredPointId(null)}
                    >
                      {/* Label Card */}
                      <div className={`absolute bottom-3.5 bg-white border text-center py-1 px-2 shadow-sm rounded-none whitespace-nowrap transition-all duration-300 ${isHovered ? 'scale-105 border-brand-gold shadow-md text-brand-charcoal z-30' : 'border-brand-sand/40 opacity-85 text-brand-muted z-20'}`}>
                        <div className="text-[10px] font-black leading-none">{point.name}</div>
                        {point.distance && (
                          <div className="text-[7px] text-brand-gold-dark font-semibold leading-none mt-0.5">{point.distance}</div>
                        )}
                        <div className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-white border-r border-b rotate-45 transform translate-y-[3.5px] ${isHovered ? 'border-brand-gold' : 'border-brand-sand/40'}`} />
                      </div>

                      {/* Small Point Pin */}
                      <div className="relative mt-2">
                        {isHovered && (
                          <div className="absolute -inset-1.5 w-5 h-5 rounded-full bg-brand-gold/20 animate-ping pointer-events-none" />
                        )}
                        <div className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${isHovered ? 'bg-brand-gold scale-125 shadow-sm' : 'bg-brand-charcoal'}`} />
                      </div>
                    </div>
                  );
                })}

                {/* Natural Landmarks */}
                {SCHEMA_POINTS.filter(p => p.isLandmark).map((point) => {
                  return (
                    <div
                      key={point.id}
                      className="absolute -translate-x-1/2 -translate-y-1/2 z-15 pointer-events-none whitespace-nowrap"
                      style={{ left: `${point.left}%`, top: `${point.top}%` }}
                    >
                      <div className="text-[9px] font-black tracking-widest text-brand-muted/70 uppercase flex items-center justify-center gap-1">
                        {point.id === 'namsan' && <span className="w-1.5 h-1.5 rounded-full bg-emerald-700/60" />}
                        {point.name}
                      </div>
                    </div>
                  );
                })}

                {/* Han River Label inside river */}
                <div className="absolute bottom-4 right-6 pointer-events-none z-15 text-right select-text">
                  <div className="text-[9px] font-bold tracking-[0.25em] text-[#ab9f86]/90 font-serif-lux uppercase">HAN RIVER</div>
                  <div className="text-[8px] tracking-widest text-[#ab9f86]/70 leading-none mt-0.5">영구적 명품 한강 조망 벨트</div>
                </div>

                {/* Range Ring Labels */}
                <div className="absolute left-[34%] top-[50%] -translate-y-1/2 pointer-events-none z-15 text-[7px] font-semibold tracking-wider text-brand-gold-dark/60">
                  300m
                </div>
                <div className="absolute left-[18%] top-[50%] -translate-y-1/2 pointer-events-none z-15 text-[7px] font-semibold tracking-wider text-brand-gold-dark/40">
                  800m
                </div>
              </div>

              {/* Informative Side-Detail Panel (Glow Box) */}
              <div className="relative z-25 mt-auto w-full md:max-w-[340px] bg-white/95 backdrop-blur-sm border border-brand-sand/50 p-2.5 md:p-3.5 shadow-md flex flex-col gap-1 transition-all duration-300">
                <div className="flex items-center justify-between gap-2 border-b border-brand-sand/30 pb-1">
                  <span className="text-[7.5px] font-bold tracking-[0.2em] text-brand-gold uppercase">HANNAM LOCATION DETECTED</span>
                  <span className="text-[7.5px] text-brand-muted font-mono tracking-widest uppercase">COORD: 490 H-DONG</span>
                </div>
                <div className="flex items-center justify-between gap-1 flex-wrap mt-0.5">
                  <h4 className="text-xs font-black text-brand-charcoal">{currentPoint.name}</h4>
                  {currentPoint.distance && (
                    <span className="text-[8px] text-brand-gold-dark font-bold bg-brand-gold/10 px-1.5 py-0.5 tracking-tight">
                      디 애스턴 한남 대비 {currentPoint.distance}
                    </span>
                  )}
                </div>
                <p className="text-[9.5px] text-brand-muted leading-relaxed font-normal mt-0.5 select-text">
                  {currentPoint.desc || '지리적으로 한강과 남산을 품은 한남동 한복판의 중심 명당으로, 최상위 인프라를 한눈에 관제합니다.'}
                </p>
              </div>
            </motion.div>

            {/* Location points list */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {LOCATION_FEATURES.map((item, idx) => (
                <div key={idx} className="p-5 bg-brand-cream border border-brand-sand/30 flex flex-col justify-between">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="px-2 py-0.5 bg-brand-gold/10 text-brand-gold-dark text-[9px] font-bold tracking-widest uppercase">
                      {item.category}
                    </span>
                    <span className="text-xs font-semibold text-brand-gold-dark flex items-center gap-1">
                      <Timer className="w-3 h-3" />
                      {item.distance}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-brand-charcoal mb-1 select-text">{item.title}</h4>
                  <p className="text-brand-muted text-xs leading-relaxed select-text">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Block - Future Vision Premium Benefits */}
          <div className="col-span-1 lg:col-span-6 space-y-8">
            <div className="border-b border-brand-sand pb-4">
              <span className="text-brand-gold font-serif-lux text-xs tracking-widest uppercase font-semibold">PART 02. BLUEPRINT FUTURE</span>
              <h3 className="text-xl md:text-2xl font-serif-lux font-semibold text-brand-charcoal mt-1">
                지반의 희소가치를 가속화할 개발 호재
              </h3>
            </div>

            <div className="space-y-6">
              {DEV_BENEFITS.map((benefit, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="bg-brand-cream border border-brand-sand/30 p-6 md:p-8 flex items-start gap-4 md:gap-5 hover:border-brand-gold duration-300 group"
                  id={`dev-benefit-card-${idx}`}
                >
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-brand-beige group-hover:bg-brand-charcoal group-hover:text-brand-gold transition-colors duration-300 flex items-center justify-center text-brand-gold-dark shrink-0">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  
                  <div className="flex-1 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[10px] font-bold tracking-widest uppercase border border-brand-gold/35 text-brand-gold-dark px-2 py-0.5 rounded-none shrink-0">
                        {benefit.badge}
                      </span>
                      <span className="text-[10px] text-brand-muted font-medium ml-auto">
                        예정일정: {benefit.timeline}
                      </span>
                    </div>

                    <h4 className="text-base md:text-lg font-bold text-brand-charcoal tracking-tight group-hover:text-brand-gold-dark transition-colors select-text">
                      {benefit.title}
                    </h4>

                    <p className="text-brand-muted text-xs md:text-sm leading-relaxed select-text">
                      {benefit.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Highlighted core statement block */}
            <div className="bg-brand-charcoal text-brand-beige p-6 md:p-8 border-l-4 border-brand-gold">
              <span className="text-brand-gold text-[10px] tracking-widest uppercase font-bold font-serif-lux block mb-1">
                INVESTMENT ESSENCE REPORT
              </span>
              <p className="text-xs md:text-sm text-brand-sand/75 leading-relaxed">
                한남뉴타운 3구역의 이주 및 철거 개시를 기점으로 한남동 일대의 평당 기준 시세는 매년 역대 기록을 경신하고 있습니다. 디애스턴 한남은 이러한 상징적 위상 변모의 최대 수혜를 실물 자산으로 선점하는 압도적 리스크 프리 투자안이기도 합니다.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
