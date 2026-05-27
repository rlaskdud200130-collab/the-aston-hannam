import { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Navigation, Car, Train, Landmark, PhoneCall, Mail } from 'lucide-react';

export default function Directions() {
  const [mapType, setMapType] = useState<'live' | 'diagram'>('live');
  return (
    <section id="directions" className="py-24 md:py-32 bg-brand-cream relative overflow-hidden">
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
            <span>07</span>
            <span className="w-8 h-[1px] bg-brand-gold"></span>
            <span>Directions & Developer</span>
          </motion.div>
          
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-serif-lux text-3xl md:text-5xl text-brand-charcoal tracking-tight font-medium"
            >
              오시는 길 & 회사소개
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-brand-muted text-sm md:text-base max-w-xl font-normal leading-relaxed text-center md:text-left"
            >
              예약이 최종 승인된 귀빈에 한해 한남동의 프라이빗 쇼룸 위치를 모바일 문자 가이드로 원패스 제공합니다. 한남동 최고의 명예로운 대지에서 기다리겠습니다.
            </motion.p>
          </div>
        </div>

        {/* Directions details grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch mb-24">
          
          {/* Left Block: Location Addresses and Transit Guide */}
          <div className="col-span-1 lg:col-span-6 space-y-8 flex flex-col justify-between">
            
            <div className="space-y-6">
              
              {/* Grand Address Cards */}
              <div className="space-y-4">
                <div className="p-6 bg-brand-beige/55 border border-brand-sand/35">
                  <span className="text-xs text-brand-gold-dark font-semibold font-serif-lux tracking-widest block uppercase mb-1">THE PRESTIGE SHOWROOM</span>
                  <h4 className="text-base font-bold text-brand-charcoal mb-2">디애스턴 한남 프라이빗 홍보관</h4>
                  <p className="text-xs md:text-sm text-brand-muted select-text leading-relaxed">
                    서울특별시 용산구 한남동 88-8 ( 디 애스턴 한남 ) — 사전 승인된 VIP에 한해 세부 관람 정보 및 호실 문자 가이드 개별 전송
                  </p>
                </div>

                <div className="p-6 bg-brand-beige/55 border border-brand-sand/35">
                  <span className="text-xs text-brand-gold-dark font-semibold font-serif-lux tracking-widest block uppercase mb-1">CONSTRUCTION SITE TARGET</span>
                  <h4 className="text-base font-bold text-brand-charcoal mb-2">디애스턴 한남 사업 부지 현장</h4>
                  <p className="text-xs md:text-sm text-brand-muted select-text leading-relaxed">
                    서울특별시 용산구 한남동 490 ( 디 애스턴 한남 신축 공사 부지 및 한강 수변권 전면 조망보존 영역 )
                  </p>
                </div>
              </div>

              {/* Transit Guide List */}
              <div className="space-y-4 pt-4 border-t border-brand-sand/30">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-brand-gold/10 text-brand-gold flex items-center justify-center shrink-0">
                    <Car className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-brand-charcoal tracking-wider uppercase font-sans-lux">자차 이용 시 (BY CAR)</h5>
                    <p className="text-xs text-brand-muted mt-1 leading-relaxed">
                      내비게이션에 ‘디애스턴 한남’ 또는 ‘서울특별시 용산구 한남동 88-8’을 검색 후 방문해 주시기 바랍니다. 방문 고객을 위한 발렛 및 보안 게이트 안내 서비스가 제공됩니다.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-brand-gold/10 text-brand-gold flex items-center justify-center shrink-0">
                    <Train className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-brand-charcoal tracking-wider uppercase font-sans-lux">대중교통 이용 시 (BY SUBWAY)</h5>
                    <p className="text-xs text-brand-muted mt-1 leading-relaxed">
                      경의중앙선 한남역 1번 출구 도보 6분 거리에 위치해 있습니다.
                    </p>
                  </div>
                </div>
              </div>

            </div>

            {/* Quick action button for Map Navigation */}
            <div className="pt-8 border-t border-brand-sand/30">
              <span className="text-[10px] text-brand-muted tracking-widest block mb-2 uppercase font-semibold">NAVIGATION MAP LINK</span>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://map.naver.com/v5/search/서울특별시%20용산구%20한남동%2088-8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 bg-brand-charcoal text-white hover:bg-brand-charcoal-light transition-all text-xs font-semibold tracking-wider flex items-center gap-2"
                >
                  <Navigation className="w-3.5 h-3.5 text-brand-gold" />
                  <span>네이버 지도 바로가기</span>
                </a>
                <a
                  href="https://map.kakao.com/link/search/서울특별시%20용산구%20한남동%2088-8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 border border-brand-sand bg-white text-brand-charcoal hover:bg-brand-beige transition-all text-xs font-semibold tracking-wider flex items-center gap-2"
                >
                  <Navigation className="w-3.5 h-3.5 text-brand-gold-dark" />
                  <span>카카오맵 길찾기</span>
                </a>
              </div>
            </div>

          </div>

          {/* Right Block: Pure High-end Custom Map Diagram / Live Map Toggle */}
          <div className="col-span-1 lg:col-span-6 relative bg-brand-beige">
            <div className="border border-brand-sand/40 p-6 md:p-8 flex flex-col justify-between aspect-[16/11] relative overflow-hidden shadow-sm h-full min-h-[380px]">
              
              {/* Map abstract visuals */}
              <div className="absolute inset-0 bg-radial-gradient from-transparent to-brand-charcoal-light/10 opacity-60 pointer-events-none" />
              
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full border border-brand-gold/5" />
              
              <div className="relative z-10 flex items-center justify-between gap-4">
                <div>
                  <span className="text-[11px] font-bold tracking-[0.25em] text-brand-gold uppercase block font-serif-lux">DIAGRAM SCHEMATIC REPORT</span>
                  <h4 className="text-base font-bold text-brand-charcoal font-serif-lux">THE ASTON HANNAM GEOGRAPHY</h4>
                </div>
                
                {/* Premium Segmented Map Selector */}
                <div className="flex bg-brand-charcoal/5 border border-brand-sand/60 p-0.5 rounded-sm shrink-0 z-20">
                  <button
                    onClick={() => setMapType('live')}
                    className={`px-3 py-1.5 text-[10px] tracking-wide font-bold transition-all rounded-xs cursor-pointer ${
                      mapType === 'live'
                        ? 'bg-brand-charcoal text-white shadow-xs'
                        : 'text-brand-muted hover:text-brand-charcoal'
                    }`}
                  >
                    실시간 지도
                  </button>
                  <button
                    onClick={() => setMapType('diagram')}
                    className={`px-3 py-1.5 text-[10px] tracking-wide font-bold transition-all rounded-xs cursor-pointer ${
                      mapType === 'diagram'
                        ? 'bg-brand-charcoal text-white shadow-xs'
                        : 'text-brand-muted hover:text-brand-charcoal'
                    }`}
                  >
                    인포그래픽 약도
                  </button>
                </div>
              </div>

              {/* Premium Map Box Container */}
              <div className="flex-1 my-6 relative z-10 w-full min-h-[260px] md:min-h-[300px] border border-brand-sand/70 bg-[#faf8f5] shadow-inner overflow-hidden group">
                {mapType === 'live' ? (
                  <div className="w-full h-full relative">
                    <iframe
                      title="한남동 88-8 실시간 구글 지도"
                      src="https://maps.google.com/maps?q=%EC%84%9C%EC%9A%B8%ED%8A%B9%EB%B3%84%EC%8B%9C%20%EC%9A%A9%EC%82%B0%EA%B5%AC%20%ED%95%9C%EB%82%A8%EB%8F%99%2088-8&t=&z=16&ie=UTF8&iwloc=&output=embed"
                      width="100%"
                      height="100%"
                      style={{ border: 0, filter: 'grayscale(15%) contrast(105%) brightness(95%)' }}
                      allowFullScreen={false}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                    {/* Floating directions helpers */}
                    <div className="absolute bottom-3 right-3 bg-brand-charcoal/90 text-white rounded-none px-2.5 py-1.5 text-[9px] font-bold tracking-widest uppercase border border-brand-gold/40 shadow-md flex items-center gap-1.5">
                      <MapPin className="w-3 h-3 text-brand-gold" />
                      <span>HANNAM 88-8</span>
                    </div>
                  </div>
                ) : (
                  /* Schematic Map rendering with labels and circles */
                  <div className="w-full h-full relative flex flex-col justify-center items-center overflow-hidden bg-brand-cream/40 px-4">
                    {/* Subtle grid accent background to emphasize blueprint precision */}
                    <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:14px_24px]" />
                    
                    {/* Horizontal high-way (Gangbyeongbuk-ro) */}
                    <div className="absolute top-[70%] left-0 right-0 h-[2px] bg-brand-gold/20 flex items-center justify-center">
                      <div className="absolute -top-5 text-[8px] md:text-[9px] text-brand-muted font-bold tracking-[0.15em] whitespace-nowrap bg-[#faf8f5] px-2">
                        강변북로 (GANGBYEONBUK-RO)
                      </div>
                    </div>

                    {/* Vertical Bridge (Hannam Bridge) */}
                    <div className="absolute left-1/4 top-0 bottom-0 w-[2px] bg-brand-gold/20 flex items-center justify-center">
                      <span className="text-[8px] md:text-[9px] text-brand-muted font-bold tracking-[0.15em] origin-center -rotate-90 select-none translate-y-8 whitespace-nowrap bg-[#faf8f5] py-1">
                        한남대교 (HANNAM BRIDGE)
                      </span>
                    </div>

                    {/* Landmarks */}
                    <div className="absolute top-[20%] right-[15%] flex flex-col items-center">
                      <Landmark className="w-4 h-4 text-brand-muted/50" />
                      <span className="text-[9px] md:text-[10px] text-brand-muted mt-1 select-none font-bold">UN빌리지 단택 존</span>
                    </div>

                    <div className="absolute top-[35%] left-[40%] flex flex-col items-center">
                      <span className="w-2 h-2 rounded-full bg-slate-300" />
                      <span className="text-[9px] md:text-[10px] text-brand-muted mt-1 select-none font-bold">한남오거리</span>
                    </div>

                    {/* Target Highlight */}
                    <motion.div
                      initial={{ scale: 0.95 }}
                      whileInView={{ scale: 1 }}
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ repeat: Infinity, duration: 4 }}
                      className="absolute top-[45%] right-[35%] flex flex-col items-center z-10"
                    >
                      <MapPin className="w-7 h-7 md:w-8 h-8 text-brand-gold-dark filter drop-shadow-md" />
                      <div className="bg-white px-2.5 py-1 border border-brand-gold shadow-md text-[9px] md:text-[10px] font-bold text-brand-charcoal tracking-wide mt-1 whitespace-nowrap uppercase">
                        THE ASTON HANNAM
                      </div>
                    </motion.div>

                    {/* River blue representation */}
                    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 text-[9px] md:text-xs text-brand-gold-dark/65 font-serif-lux tracking-[0.25em] whitespace-nowrap">
                      ~ ~ ~ HAN RIVER WATERWAYS ~ ~ ~
                    </div>
                  </div>
                )}
              </div>

              {/* Details of Coord */}
              <div className="relative z-10 flex justify-between items-end border-t border-brand-sand/50 pt-4">
                <span className="text-[9px] font-semibold text-brand-muted tracking-wider">SECURE LAND REGISTRY ACTIVE</span>
                <span className="text-[9px] text-brand-gold-dark font-serif-lux font-semibold">THE ASTON HANNAM OFFICE : 010-5750-7666</span>
              </div>


            </div>
          </div>

        </div>

        {/* Company Biography & Philosophy Intro */}
        <div className="border-t border-brand-sand/40 pt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mt-12">
          
          <div className="col-span-1 lg:col-span-4 shrink-0">
            <span className="text-brand-gold font-serif-lux text-xs tracking-[0.2em] uppercase font-bold block mb-1">THE BRAND PARTNERS</span>
            <h3 className="text-2xl font-serif-lux font-normal text-brand-charcoal">
              에스턴 헤리티지 홀딩스<br />
              & 한국토지신탁
            </h3>
          </div>

          <div className="col-span-1 lg:col-span-8 space-y-4">
            <h4 className="text-sm font-bold text-brand-charcoal">
              &quot;공간에 장인 정신을 얹어 평생의 가문 자존율을 담보합니다.&quot;
            </h4>
            <p className="text-brand-muted text-xs md:text-sm leading-relaxed">
              디애스턴(THE ASTON) 브랜드는 전 세계 최고의 거주지 기획 및 자산 증식 설계 전문가들이 궤를 함께하는 프리미엄 부동산 마케터 그룹입니다. 이번 한남 프로젝트는 공신력 넘치는 국내 최고수준의 신탁사 한국토지신탁의 영예로운 심사를 마쳐 귀빈의 자산 가치를 완벽히 영위하는 자본 무결성을 완성했습니다. 엄선된 <span className="text-brand-gold-dark font-semibold font-serif-lux">166</span><span className="font-semibold text-brand-charcoal">세대</span>의 라이프를 책임지고 대대손손 헤리티지가 자산으로 상속되도록 공간 마감의 질과 보안에 모든 책임을 다하겠습니다.
            </p>

            <div className="pt-4 flex flex-wrap gap-4 text-xs font-semibold text-brand-gold-dark">
              <span className="flex items-center gap-1.5 select-all">
                <PhoneCall className="w-3.5 h-3.5" />
                대표문의: 010-5750-7666
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
