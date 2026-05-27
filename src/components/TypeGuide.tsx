import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HOUSE_TYPES } from '../data';
import { Ruler, DoorOpen, BedDouble, Star, Lock, Loader2 } from 'lucide-react';
import { fetchServerConfig, saveServerConfig, compressImage } from '../lib/config';

export default function TypeGuide() {
  const [activeTab, setActiveTab] = useState(HOUSE_TYPES[0].id);
  const [types, setTypes] = useState(HOUSE_TYPES);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    // Check admin auth state
    const checkAuth = () => {
      setIsAdmin(sessionStorage.getItem('aston-admin-auth') === 'true');
    };
    checkAuth();
    const interval = setInterval(checkAuth, 1000);

    // Fetch custom config from server
    fetchServerConfig()
      .then(data => {
        if (data && data.houseTypeImages) {
          const updatedTypes = HOUSE_TYPES.map(type => {
            if (data.houseTypeImages[type.id]) {
              return { ...type, imageUrl: data.houseTypeImages[type.id] };
            }
            return type;
          });
          setTypes(updatedTypes);
          try {
            localStorage.setItem('aston-housetypes-custom-images', JSON.stringify(data.houseTypeImages));
          } catch (e) {
            console.warn("Local storage write skipped:", e);
          }
        } else {
          try {
            const localStr = localStorage.getItem('aston-housetypes-custom-images');
            if (localStr) {
              const localObj = JSON.parse(localStr);
              const updatedTypes = HOUSE_TYPES.map(type => {
                if (localObj[type.id]) {
                  return { ...type, imageUrl: localObj[type.id] };
                }
                return type;
              });
              setTypes(updatedTypes);
            }
          } catch(e) {
            console.warn("Local storage fallback bypassed:", e);
          }
        }
      })
      .catch(err => console.error("Failed to fetch server config for TypeGuide:", err));

    return () => clearInterval(interval);
  }, []);

  const handleUploadImage = async (typeId: string, base64: string) => {
    // 1. Update React local UI state immediately
    const updatedTypes = types.map(t => {
      if (t.id === typeId) {
        return { ...t, imageUrl: base64 };
      }
      return t;
    });
    setTypes(updatedTypes);
    
    // 2. Map differences to original to construct clean custom image registry
    const houseTypeImagesMap: Record<string, string> = {};
    updatedTypes.forEach(t => {
      const original = HOUSE_TYPES.find(orig => orig.id === t.id);
      if (original && t.imageUrl !== original.imageUrl) {
        houseTypeImagesMap[t.id] = t.imageUrl;
      }
    });

    try {
      localStorage.setItem('aston-housetypes-custom-images', JSON.stringify(houseTypeImagesMap));
    } catch(e) {
      console.warn("Local storage save skipped:", e);
    }

    // 3. Immediately persist updated registry with real-time feedback
    setIsSaving(true);
    await saveServerConfig('houseTypeImages', houseTypeImagesMap);
    setIsSaving(false);
  };

  const handleResetImage = async (typeId: string) => {
    const originalType = HOUSE_TYPES.find(t => t.id === typeId);
    if (!originalType) return;
    
    // 1. Revert UI state
    const updatedTypes = types.map(t => {
      if (t.id === typeId) {
        return { ...t, imageUrl: originalType.imageUrl };
      }
      return t;
    });
    setTypes(updatedTypes);
    
    // 2. Construct map
    const houseTypeImagesMap: Record<string, string> = {};
    updatedTypes.forEach(t => {
      const original = HOUSE_TYPES.find(orig => orig.id === t.id);
      if (original && t.imageUrl !== original.imageUrl) {
        houseTypeImagesMap[t.id] = t.imageUrl;
      }
    });

    try {
      localStorage.setItem('aston-housetypes-custom-images', JSON.stringify(houseTypeImagesMap));
    } catch(e) {
      console.warn("Local storage reset skipped:", e);
    }

    // 3. Save to server
    setIsSaving(true);
    await saveServerConfig('houseTypeImages', houseTypeImagesMap);
    setIsSaving(false);
  };

  const selectedType = types.find((t) => t.id === activeTab) || types[0];

  const handleInquiryJump = () => {
    const el = document.getElementById('inquiry');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const renderTypeName = (name: string) => {
    const match = name.match(/^(\d+)(.*)$/);
    if (match) {
      const [, num, rest] = match;
      return (
        <span className="inline-flex items-baseline font-sans">
          <span className="text-brand-gold-dark font-bold text-3xl md:text-4.5xl tracking-tight mr-1 leading-none select-text">
            {num}
          </span>
          <span className="text-xl md:text-3.5xl font-bold text-brand-charcoal tracking-tight select-text">
            {rest}
          </span>
        </span>
      );
    }
    return <span className="font-sans font-bold text-xl md:text-2xl text-brand-charcoal select-text">{name}</span>;
  };

  return (
    <section id="types" className="py-24 md:py-32 bg-brand-cream relative overflow-hidden">
      {/* Subtle details background decoration */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-brand-beige/50 rounded-full blur-[100px] pointer-events-none -ml-40" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center md:text-left mb-12 md:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center md:justify-start space-x-2 text-brand-gold font-serif-lux text-xs md:text-sm tracking-[0.3em] uppercase mb-4"
          >
            <span>03</span>
            <span className="w-8 h-[1px] bg-brand-gold"></span>
            <span>House Types</span>
          </motion.div>
          
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-serif-lux text-3xl md:text-5xl text-brand-charcoal tracking-tight font-medium"
            >
              타입 안내
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-brand-muted text-sm md:text-base max-w-xl font-normal leading-relaxed text-center md:text-left"
            >
              입주민 한 분 한 분의 독특한 미학과 사생활의 위계를 반영하도록 설계된 유일무이한 면적 구분입니다. 실제 입주의향 접수를 우선으로 동호수 조율이 집중 진행됩니다.
            </motion.p>
          </div>
        </div>

        {/* Custom Tab Toggles with Champagne outline */}
        <div className="flex flex-col sm:flex-row items-center justify-center border-b border-brand-sand/40 gap-2 mb-12 md:mb-16">
          {types.map((type) => {
            const isActive = type.id === activeTab;
            return (
              <button
                key={type.id}
                onClick={() => {
                  setActiveTab(type.id);
                }}
                className={`w-full sm:w-auto text-left sm:text-center px-6 md:px-10 py-5 text-xs md:text-sm font-semibold tracking-widest uppercase transition-all duration-300 relative ${
                  isActive
                    ? 'text-brand-gold-dark font-bold border-b-2 border-brand-gold'
                    : 'text-brand-muted hover:text-brand-charcoal'
                }`}
              >
                {type.name}
                {isActive && (
                  <motion.div
                    layoutId="activeTypeBorder"
                    className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-brand-gold-dark"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Tab Panel Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column - Image & Interactive Floor Plan with visual zoom frame */}
          <div className="col-span-1 lg:col-span-6 relative bg-brand-beige group">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedType.id}
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 15 }}
                transition={{ duration: 0.5 }}
                className="relative overflow-hidden aspect-[4/3] shadow-md border border-brand-sand/30"
              >
                <img
                  src={selectedType.imageUrl}
                  alt={selectedType.name}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover transition-transform duration-1000 ${
                    selectedType.id.includes('pent') ? 'blur-md brightness-[0.4] scale-102' : 'group-hover:scale-105'
                  }`}
                />

                {isAdmin && (
                  <div className="absolute top-4 right-4 z-40 bg-brand-charcoal/95 border border-brand-gold/40 p-2.5 flex items-center gap-2 text-white text-[10px] font-sans shadow-lg backdrop-blur-md">
                    <span className="text-brand-gold font-bold uppercase tracking-wider">평면 이미지 큐레이션</span>
                    <label className={`bg-brand-gold text-brand-charcoal hover:bg-white text-[9px] font-bold px-2 py-1.5 rounded-none transition-colors cursor-pointer uppercase font-sans font-semibold flex items-center gap-1.5 ${isSaving ? 'opacity-80' : ''}`}>
                      {isSaving ? (
                        <>
                          <Loader2 className="w-2.5 h-2.5 animate-spin" />
                          저장 중
                        </>
                      ) : (
                        '업로드'
                      )}
                      <input
                        type="file"
                        accept="image/*"
                        disabled={isSaving}
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            setIsSaving(true);
                            compressImage(file, (base64) => {
                              handleUploadImage(selectedType.id, base64);
                            });
                          }
                        }}
                      />
                    </label>
                    <button
                      disabled={isSaving}
                      onClick={() => handleResetImage(selectedType.id)}
                      className="bg-brand-charcoal border border-white/20 text-white/80 hover:bg-red-950 text-[9px] font-bold px-2 py-1.5 rounded-none transition-colors cursor-pointer uppercase disabled:opacity-50"
                    >
                      초기화
                    </button>
                  </div>
                )}
                
                {/* For highly confidential penthouses */}
                {selectedType.id.includes('pent') ? (
                  <div className="absolute inset-0 z-10 flex flex-col items-center justify-center p-6 text-center bg-brand-charcoal/40">
                    <div className="w-14 h-14 rounded-full border border-brand-gold/40 bg-brand-charcoal/80 flex items-center justify-center text-brand-gold mb-3 animate-pulse">
                      <Lock className="w-5 h-5" />
                    </div>
                    <span className="text-brand-gold font-serif-lux text-[10px] tracking-[0.25em] uppercase mb-1.5 block">CONFIDENTIAL</span>
                    <h4 className="text-white text-base md:text-lg font-bold tracking-tight mb-2">펜트하우스 세부 평면 비공개</h4>
                    <p className="text-brand-sand/70 text-[11px] leading-relaxed max-w-[280px]">
                      본 타입은 1:1 오프마켓 전관 보안 규정에 의해 온라인 공개가 불가합니다. 상세 도면 및 자재 샘플은 오직 홍보관 현장에서 귀빈께 직접 공개됩니다.
                    </p>
                  </div>
                ) : (
                  /* Elegant floating over-image notification for regular types */
                  <div className="absolute bottom-0 inset-x-0 z-10 bg-brand-charcoal/95 border-t border-brand-gold/30 p-4 backdrop-blur-sm">
                    <div className="flex items-start gap-2.5">
                      <div className="w-2 h-2 rounded-full bg-brand-gold animate-ping mt-1.5 shrink-0" />
                      <div>
                        <span className="text-brand-gold font-sans font-bold text-[11px] tracking-wider block mb-0.5 uppercase">
                          DETAIL BLUEPRINT & SAMPLES (평면도 및 자재 마감재 안내)
                        </span>
                        <p className="text-brand-sand/80 text-[10px] leading-relaxed">
                          {selectedType.name}의 상세한 설계도, 정밀 평면도 및 최고급 수입 원석 자재 샘플 가이드는 오직 홍보관 내방 시 1:1 담당자 전문 상담을 통해 안내받으실 수 있습니다.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Floating aspect badge block */}
                <div className="absolute top-4 left-4 bg-brand-charcoal/90 text-brand-gold px-4 py-2 font-serif-lux text-[10px] tracking-widest font-semibold uppercase z-20">
                  {selectedType.id.includes('pent') ? "CONFIDENTIAL PENTHOUSE" : selectedType.subName.split('(')[0]}
                </div>
              </motion.div>
            </AnimatePresence>
            
            {/* Elegant luxury frame lines background */}
            <div className="absolute -inset-4 border border-brand-gold/15 -z-10 translate-x-2 translate-y-2" />
          </div>

          {/* Right Column - Spec details */}
          <div className="col-span-1 lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedType.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.5 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-2xl md:text-3.5xl font-sans font-bold text-brand-charcoal select-text flex items-baseline">
                    {renderTypeName(selectedType.name)}
                  </h3>
                  <p className="text-brand-gold-dark font-sans-lux text-xs md:text-sm font-semibold tracking-wide mt-1 select-text">
                    {selectedType.id.includes('pent') ? "The Aston Super & Grand Duplex Penthouse [비공개 타입]" : selectedType.subName}
                  </p>
                </div>

                <p className="text-brand-muted text-xs md:text-sm leading-relaxed select-text border-b border-brand-sand/40 pb-6">
                  {selectedType.id.includes('pent') 
                    ? "대외 보안 유지 정책에 따라 펜트하우스의 구체적 설계 내역 및 마감 원석 조감도는 공개가 전면 제한됩니다. 상위 1% 가문의 가치를 보존하기 위한 정식 공간 가이드 및 오프라인 갤러리 1:1 맞춤형 룸 투어 세션은 홍보관 내방 시 현장에서 직접 상시 안내해 드리고 있습니다."
                    : selectedType.description}
                </p>

                {/* Grid Technical specs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-4">
                  
                  <div className="flex items-center space-x-3.5 p-4 bg-brand-beige/50 border border-brand-sand/20">
                    <Ruler className="w-5 h-5 text-brand-gold-dark shrink-0" />
                    <div>
                      <span className="text-[10px] text-brand-muted uppercase tracking-widest block font-sans-lux">공급 면적 (SUPPLY)</span>
                      <span className="text-xs md:text-sm font-bold text-brand-charcoal block mt-0.5 select-text">
                        {selectedType.id.includes('pent') ? "현장에서 직접 안내" : selectedType.areaSupply}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3.5 p-4 bg-brand-beige/50 border border-brand-sand/20">
                    <Ruler className="w-5 h-5 text-brand-gold-dark shrink-0" />
                    <div>
                      <span className="text-[10px] text-brand-muted uppercase tracking-widest block font-sans-lux">전용 면적 (EXCLUSIVE)</span>
                      <span className="text-xs md:text-sm font-bold text-brand-charcoal block mt-0.5 select-text">
                        {selectedType.id.includes('pent') ? "현장에서 직접 안내" : selectedType.areaExclusive}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3.5 p-4 bg-brand-beige/50 border border-brand-sand/20">
                    <DoorOpen className="w-5 h-5 text-brand-gold-dark shrink-0" />
                    <div>
                      <span className="text-[10px] text-brand-muted uppercase tracking-widest block font-sans-lux">구성 (CONFIGURATION)</span>
                      <span className="text-xs md:text-sm font-bold text-brand-charcoal block mt-0.5 select-text">
                        {selectedType.id.includes('pent') ? "현장에서 직접 안내" : selectedType.rooms}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3.5 p-4 bg-brand-beige/50 border border-brand-sand/20">
                    <BedDouble className="w-5 h-5 text-brand-gold-dark shrink-0" />
                    <div>
                      <span className="text-[10px] text-brand-muted uppercase tracking-widest block font-sans-lux">동후수 특징</span>
                      <span className="text-xs md:text-sm font-bold text-brand-charcoal block mt-0.5 select-text">
                        {selectedType.id.includes('pent') ? "현장 사전 안내 (비공개 타입)" : "완벽한 마스터 프라이버시 베이"}
                      </span>
                    </div>
                  </div>

                </div>

                {/* Key architectural highlights */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-brand-charcoal flex items-center gap-1.5">
                    <Star className="w-3.5 h-3.5 text-brand-gold" />
                    KEY SPECIFICATIONS HIGHLIGHTS
                  </h4>
                  <ul className="space-y-2 sm:space-y-2.5">
                    {selectedType.id.includes('pent') ? (
                      <>
                        <li className="flex items-start gap-2.5 text-xs md:text-sm text-brand-muted">
                          <span className="w-1.5 h-1.5 rounded-full bg-brand-gold mt-1.5 shrink-0" />
                          <span className="select-text leading-relaxed font-medium">1:1 오프마켓 비공개 원칙에 부합하는 VIP 의사결정형 평면 레이아웃</span>
                        </li>
                        <li className="flex items-start gap-2.5 text-xs md:text-sm text-brand-muted">
                          <span className="w-1.5 h-1.5 rounded-full bg-brand-gold mt-1.5 shrink-0" />
                          <span className="select-text leading-relaxed font-medium">수십억 원 대 명품 하이엔드 수입 원석 샘플 가이드 현장 매칭 제공</span>
                        </li>
                        <li className="flex items-start gap-2.5 text-xs md:text-sm text-brand-muted">
                          <span className="w-1.5 h-1.5 rounded-full bg-brand-gold mt-1.5 shrink-0" />
                          <span className="select-text leading-relaxed font-medium">단지 내 최상층 루프탑 인피니티 가든 및 독보적 조망 시퀀스 현장 브리핑</span>
                        </li>
                      </>
                    ) : (
                      selectedType.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs md:text-sm text-brand-muted">
                          <span className="w-1.5 h-1.5 rounded-full bg-brand-gold mt-1.5 shrink-0" />
                          <span className="select-text leading-relaxed font-medium">{feature}</span>
                        </li>
                      ))
                    )}
                  </ul>
                </div>

                {/* Action buttons */}
                <div className="pt-6 border-t border-brand-sand/40 flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={handleInquiryJump}
                    className="flex-1 bg-brand-charcoal hover:bg-brand-charcoal-light transition-all duration-300 text-white text-xs font-semibold tracking-widest py-4 rounded-none uppercase flex items-center justify-center space-x-2"
                  >
                    <span>{selectedType.name} 분양상담 접수</span>
                    <span>→</span>
                  </button>
                  <a
                    href="tel:010-5750-7666"
                    className="border border-brand-gold text-brand-gold-dark hover:bg-brand-beige transition-all duration-300 text-xs font-semibold tracking-widest py-4 px-6 rounded-none text-center"
                  >
                    전화 문의하기
                  </a>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
