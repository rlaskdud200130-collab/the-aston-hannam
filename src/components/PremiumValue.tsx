import { ComponentType, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PREMIUM_CARDS } from '../data';
import { Compass, ShieldCheck, PenTool, Crown, Edit2, RotateCcw, Upload, Lock, X, Check, Image as ImageIcon } from 'lucide-react';

const iconMap: Record<string, ComponentType<{ className?: string }>> = {
  Compass,
  ShieldCheck,
  PenTool,
  Crown
};

const DEFAULT_PREMIUM_IMAGES = {
  kohler: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80",
  villeroy: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80",
  cafeteria: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=800&q=80",
  golf: "https://images.unsplash.com/photo-1592919505780-303950717480?auto=format&fit=crop&w=800&q=80",
  fitness: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80",
  sauna: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=800&q=80",
};

const LOCAL_STORAGE_KEY = 'aston-premium-custom-images';

type ImageKeys = keyof typeof DEFAULT_PREMIUM_IMAGES;

import { fetchServerConfig, saveServerConfig, compressImage } from '../lib/config';

export default function PremiumValue() {
  const [images, setImages] = useState<typeof DEFAULT_PREMIUM_IMAGES>(DEFAULT_PREMIUM_IMAGES);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    // Load custom configuration from server on mount
    fetchServerConfig()
      .then(data => {
        if (data && data.premiumImages) {
          setImages(data.premiumImages);
          try {
            localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(data.premiumImages));
          } catch (e) {
            console.warn("Local storage write skipped:", e);
          }
        } else {
          try {
            const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
            if (saved) {
              const parsed = JSON.parse(saved);
              const cleaned = { ...DEFAULT_PREMIUM_IMAGES };
              Object.keys(DEFAULT_PREMIUM_IMAGES).forEach((k) => {
                const key = k as ImageKeys;
                if (parsed && typeof parsed === 'object' && parsed[key]) {
                  cleaned[key] = parsed[key];
                }
              });
              setImages(cleaned);
            }
          } catch(e) {
            console.warn("Local storage fallback bypassed:", e);
          }
        }
      })
      .catch(err => console.error("Failed to fetch server config for PremiumValue:", err));

    const checkAuth = () => {
      setIsAdmin(sessionStorage.getItem('aston-admin-auth') === 'true');
    };
    window.addEventListener('storage', checkAuth);
    const interval = setInterval(checkAuth, 1000);
    return () => {
      window.removeEventListener('storage', checkAuth);
      clearInterval(interval);
    };
  }, []);

  const [curatingKey, setCuratingKey] = useState<ImageKeys | null>(null);
  const [tempUrl, setTempUrl] = useState('');
  const [isDragging, setIsDragging] = useState(false);

  // VIP Authentication Gate states
  const [showAuthGate, setShowAuthGate] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);
  const [pendingCuratingKey, setPendingCuratingKey] = useState<ImageKeys | null>(null);

  const handleAuthVerify = () => {
    if (pinInput === '0000') {
      setIsAdmin(true);
      sessionStorage.setItem('aston-admin-auth', 'true');
      window.dispatchEvent(new Event('storage'));
      setShowAuthGate(false);
      setPinError(false);
      if (pendingCuratingKey) {
        setCuratingKey(pendingCuratingKey);
        setTempUrl(images[pendingCuratingKey]);
        setPendingCuratingKey(null);
      }
    } else {
      setPinError(true);
    }
  };

  const handleImageClick = (key: ImageKeys) => {
    if (sessionStorage.getItem('aston-admin-auth') === 'true' || isAdmin) {
      setCuratingKey(key);
      setTempUrl(images[key]);
    } else {
      setPendingCuratingKey(key);
      setShowAuthGate(true);
      setPinInput('');
      setPinError(false);
    }
  };

  const handleSaveImage = async () => {
    if (curatingKey) {
      const updated = { ...images, [curatingKey]: tempUrl };
      setImages(updated);
      try {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
      } catch (error) {
        console.warn("Local storage write skipped:", error);
      }
      
      // Save directly to server
      setIsSaving(true);
      await saveServerConfig('premiumImages', updated);
      setIsSaving(false);
    }
    setCuratingKey(null);
  };

  const handleResetToDefault = async (key: ImageKeys) => {
    const updated = { ...images, [key]: DEFAULT_PREMIUM_IMAGES[key] };
    setImages(updated);
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
    } catch (error) {
      console.warn("Local storage write skipped:", error);
    }
    setTempUrl(DEFAULT_PREMIUM_IMAGES[key]);

    // Save directly to server
    setIsSaving(true);
    await saveServerConfig('premiumImages', updated);
    setIsSaving(false);
  };

  return (
    <section id="premium" className="py-24 md:py-32 bg-brand-beige relative overflow-hidden">
      {/* Decorative vertical gold line in background */}
      <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[1px] bg-brand-sand/40 pointer-events-none hidden lg:block" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-24 max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center space-x-2 text-brand-gold font-serif-lux text-xs md:text-sm tracking-[0.3em] uppercase mb-4"
          >
            <span>02</span>
            <span className="w-8 h-[1px] bg-brand-gold"></span>
            <span>Premium Valuables</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif-lux text-3xl md:text-5xl text-brand-charcoal tracking-tight font-medium mb-6"
          >
            프리미엄 가치
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-brand-muted text-sm md:text-base font-normal leading-relaxed"
          >
            세상 그 어디에서도 복제되거나 양도될 수 없는 디애스턴 한남만의 4가지 최고 존엄성을 선언합니다. 일상을 예술의 영역으로 승격하는 명예로운 기준들입니다.
          </motion.p>
        </div>

        {/* Premium Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 relative">
          {PREMIUM_CARDS.map((card, index) => {
            const IconComponent = iconMap[card.iconName] || Crown;
            const isEven = index % 2 === 0;

            if (index === 2) {
              return (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.8, delay: index * 0.15 }}
                  className="col-span-1 md:col-span-2 border border-brand-sand/40 hover:shadow-lg duration-500 transition-all flex flex-col group relative overflow-hidden bg-[#faf9f6]"
                >
                  {/* Decorative card header */}
                  <div className="absolute top-0 right-0 w-8 h-[1px] bg-brand-gold/0 group-hover:bg-brand-gold/60 transition-all duration-500" />
                  <div className="absolute top-0 right-0 w-[1px] h-8 bg-brand-gold/0 group-hover:bg-brand-gold/60 transition-all duration-500" />
                  
                  {/* Section Title */}
                  <div className="p-6 md:p-8 bg-[#fdfdfc] border-b border-brand-sand/30 flex justify-between items-center">
                    <div>
                      <span className="font-serif-lux text-brand-gold text-[10px] tracking-[0.3em] block mb-1 uppercase font-semibold">03 / MAIN BRAND COLLABORATION</span>
                      <h3 className="font-serif-lux text-xl md:text-2xl font-bold tracking-widest text-[#2f2f2f] uppercase">TAILOR-MADE CRAFTSMANSHIP</h3>
                    </div>
                    <span className="text-brand-gold font-serif-lux text-xs tracking-widest hidden sm:block">INTERIOR BRAND SIGNATURE</span>
                  </div>
                  <div className="flex flex-col lg:flex-row items-stretch border-b border-brand-sand/30">
                    {/* Left: Image */}
                    <div 
                      onClick={() => handleImageClick('kohler')}
                      className="w-full lg:w-3/5 overflow-hidden relative min-h-[300px] sm:min-h-[360px] lg:min-h-[420px] bg-brand-beige cursor-pointer group/premium-img"
                    >
                      <img
                        src={images.kohler || DEFAULT_PREMIUM_IMAGES.kohler}
                        alt="KOHLER luxury kitchen"
                        className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-1000 group-hover/premium-img:scale-[1.02]"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-black/5 animate-fade-in" />
                      
                      {/* Edit or Lock overlay */}
                      <div className="absolute inset-0 bg-brand-charcoal/40 opacity-0 group-hover/premium-img:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4 backdrop-blur-[1px]">
                        <div className="bg-brand-charcoal border border-brand-gold/60 text-white px-4 py-2 text-[10px] tracking-widest font-bold flex items-center gap-1.5 shadow-lg max-w-xs text-center">
                          {isAdmin ? <Edit2 className="w-3 h-3 text-brand-gold animate-bounce" /> : <Lock className="w-3 h-3 text-brand-gold" />}
                          {isAdmin ? "KOHLER 주방 이미지 변경" : "디자인 변경 (인증 필요)"}
                        </div>
                      </div>
                    </div>

                    {/* Right: Brand intro */}
                    <div className="w-full lg:w-2/5 p-8 md:p-12 lg:p-14 flex flex-col justify-center bg-brand-cream/40">
                      <div className="mb-6">
                        <span className="font-sans font-black tracking-[-0.04em] text-3xl md:text-4xl text-[#1a1a1a] select-none block">
                          KOHLER<span className="text-sm font-semibold align-super">®</span>
                        </span>
                      </div>
                      
                      <h4 className="text-brand-charcoal font-sans font-bold text-base md:text-lg tracking-tight mb-4 leading-snug">
                        세계적인 명성을 지닌 주방 디자인의 기준
                      </h4>
                      
                      <p className="text-brand-muted text-xs md:text-sm leading-relaxed mb-3">
                        콜러는 150년 이상의 역사와 뛰어난 품질을 바탕으로 고급 인테리어 시장에서 독보적인 위치를 차지하고 있습니다.
                      </p>
                      <p className="text-brand-muted text-xs md:text-sm leading-relaxed">
                        고급 호텔 등에 제품을 제공하는 명실상부한 명품 브랜드입니다.
                      </p>
                    </div>
                  </div>

                  {/* 2nd Brand Row: Villeroy & Boch */}
                  <div className="flex flex-col lg:flex-row-reverse items-stretch">
                    {/* Right on desktop: Image */}
                    <div 
                      onClick={() => handleImageClick('villeroy')}
                      className="w-full lg:w-3/5 overflow-hidden relative min-h-[300px] sm:min-h-[360px] lg:min-h-[420px] bg-brand-beige cursor-pointer group/premium-img"
                    >
                      <img
                        src={images.villeroy || DEFAULT_PREMIUM_IMAGES.villeroy}
                        alt="Villeroy & Boch luxury bathroom"
                        className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-1000 group-hover/premium-img:scale-[1.02]"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-black/5 animate-fade-in" />
                      
                      {/* Edit or Lock overlay */}
                      <div className="absolute inset-0 bg-brand-charcoal/40 opacity-0 group-hover/premium-img:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4 backdrop-blur-[1px]">
                        <div className="bg-brand-charcoal border border-brand-gold/60 text-white px-4 py-2 text-[10px] tracking-widest font-bold flex items-center gap-1.5 shadow-lg max-w-xs text-center">
                          {isAdmin ? <Edit2 className="w-3 h-3 text-brand-gold animate-bounce" /> : <Lock className="w-3 h-3 text-brand-gold" />}
                          {isAdmin ? "VILLEROY & BOCH 원경 욕실 이미지 변경" : "디자인 변경 (인증 필요)"}
                        </div>
                      </div>
                    </div>

                    {/* Left on desktop: Brand intro */}
                    <div className="w-full lg:w-2/5 p-8 md:p-12 lg:p-14 flex flex-col justify-center bg-[#f7f5ef]/50">
                      <div className="flex flex-col items-start select-none mb-6">
                        {/* Elegant Line Art Arch & Waves */}
                        <svg viewBox="0 0 100 40" className="w-14 h-7 text-brand-charcoal/70 mb-1">
                          <path d="M 50 10 A 10 10 0 0 1 60 20 L 40 20 A 10 10 0 0 1 50 10 Z" fill="none" stroke="currentColor" strokeWidth="1.2" />
                          <path d="M 35 25 Q 42.5 22 50 25 T 65 25" fill="none" stroke="currentColor" strokeWidth="1.2" />
                          <path d="M 38 29 Q 44 27 50 29 T 62 29" fill="none" stroke="currentColor" strokeWidth="0.8" opacity="0.7" />
                        </svg>
                        <span className="font-serif-lux text-brand-charcoal text-sm md:text-base font-bold tracking-[0.1em] uppercase leading-none">Villeroy & Boch</span>
                        <div className="w-20 h-[1px] bg-brand-charcoal/30 my-1.5" />
                        <span className="font-mono text-[8px] text-brand-muted tracking-[0.2em] font-semibold">1748</span>
                      </div>
                      
                      <h4 className="text-brand-charcoal font-sans font-bold text-base md:text-lg tracking-tight mb-4 leading-snug">
                        유럽왕실이 선택한 270년 전통의 명품 브랜드
                      </h4>
                      
                      <p className="text-brand-muted text-xs md:text-sm leading-relaxed mb-3">
                        전통과 현대의 조화, 고급스러운 소재, 환경친화적 생산.
                      </p>
                      <p className="text-brand-muted text-xs md:text-sm leading-relaxed">
                        270년이 넘는 역사와 뛰어난 장인정신을 바탕으로 예술적 감각이 돋보이는 디자인과 고급스러운 라이프 스타일을 추구하는 브랜드입니다.
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            }

            if (index === 3) {
              return (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.8, delay: index * 0.15 }}
                  className="col-span-1 md:col-span-2 border border-brand-sand/40 hover:shadow-lg duration-500 transition-all flex flex-col lg:flex-row group relative overflow-hidden bg-[#faf9f6]"
                >
                  {/* Left Column - Custom text and bullet list of amenities */}
                  <div className="w-full lg:w-[35%] p-8 md:p-12 flex flex-col justify-between bg-[#d1cbc2] text-brand-charcoal min-h-[340px] lg:min-h-auto">
                    <div>
                      <span className="font-serif-lux text-brand-charcoal/60 text-[10px] tracking-[0.3em] block mb-2 font-semibold">04</span>
                      <div className="mb-8">
                        <span className="font-serif-lux text-brand-charcoal text-xl tracking-[0.2em] font-light block">THE ASTON</span>
                        <h3 className="font-serif-lux text-4xl md:text-5xl font-bold tracking-widest text-[#2f2f2f] uppercase mt-1 leading-none">AMENITY</h3>
                      </div>
                      
                      <p className="text-brand-charcoal text-xs md:text-sm leading-relaxed mb-6 font-medium">
                        최고의 퍼포먼스를 위한<br />
                        완벽한 맞춤형 어메니티
                      </p>
                    </div>

                    <div className="space-y-4 pt-6 border-t border-brand-charcoal/15">
                      {[
                        { ko: "카페테리아", en: "CAFETERIA" },
                        { ko: "피트니스", en: "FITNESS" },
                        { ko: "사우나", en: "SAUNA" },
                        { ko: "실내 골프장", en: "GOLF STUDIO" },
                      ].map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between text-xs md:text-sm font-medium text-brand-charcoal/90">
                          <div className="flex items-center gap-2.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-charcoal/50" />
                            <span>{item.ko}</span>
                          </div>
                          <span className="font-serif-lux text-brand-charcoal/60 uppercase tracking-widest text-[10.5px] font-semibold">{item.en}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right Column - Beautiful Photo grid matching the screenshot layout */}
                  <div className="flex-grow grid grid-cols-1 md:grid-cols-12 gap-2 p-2 bg-[#faf9f6] lg:h-[480px] lg:max-h-[480px]">
                    {/* Left Half (CAFETERIA): spans 5 columns */}
                    <div 
                      onClick={() => handleImageClick('cafeteria')}
                      className="md:col-span-5 relative aspect-[4/3] lg:aspect-auto overflow-hidden min-h-[280px] md:min-h-[400px] lg:min-h-[460px] lg:h-full cursor-pointer group/premium-img"
                    >
                      <img
                        src={images.cafeteria || DEFAULT_PREMIUM_IMAGES.cafeteria}
                        alt="CAFETERIA"
                        referrerPolicy="no-referrer"
                        className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-1000 group-hover/premium-img:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                      <span className="absolute bottom-4 right-4 text-white font-mono text-xs font-bold tracking-widest uppercase z-10">CAFETERIA</span>
                      
                      {/* Edit overlay */}
                      <div className="absolute inset-0 bg-brand-charcoal/40 opacity-0 group-hover/premium-img:opacity-100 transition-opacity duration-300 flex items-center justify-center p-2 backdrop-blur-[1px] z-20">
                        <div className="bg-brand-charcoal border border-brand-gold/60 text-white px-3 py-1.5 text-[9px] tracking-widest font-bold flex items-center gap-1 shadow-lg max-w-[140px] text-center justify-center">
                          {isAdmin ? <Edit2 className="w-3 h-3 text-brand-gold" /> : <Lock className="w-3 h-3 text-brand-gold" />}
                          {isAdmin ? "CAFETERIA 변경" : "디자인 변경 (인증)"}
                        </div>
                      </div>
                    </div>

                    {/* Right Half: spans 7 columns */}
                    <div className="md:col-span-7 flex flex-col gap-2 lg:min-h-[460px] lg:h-full">
                      {/* Top Part (GOLF STUDIO) */}
                      <div 
                        onClick={() => handleImageClick('golf')}
                        className="relative aspect-[16/9] lg:aspect-auto overflow-hidden min-h-[160px] md:min-h-0 md:flex-1 cursor-pointer group/premium-img"
                      >
                        <img
                          src={images.golf || DEFAULT_PREMIUM_IMAGES.golf}
                          alt="GOLF STUDIO"
                          referrerPolicy="no-referrer"
                          className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-1000 group-hover/premium-img:scale-[1.03]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                        <span className="absolute bottom-4 right-4 text-white font-mono text-xs font-bold tracking-widest uppercase z-10">GOLF STUDIO</span>
                        
                        {/* Edit overlay */}
                        <div className="absolute inset-0 bg-brand-charcoal/40 opacity-0 group-hover/premium-img:opacity-100 transition-opacity duration-300 flex items-center justify-center p-2 backdrop-blur-[1px] z-20">
                          <div className="bg-brand-charcoal border border-brand-gold/60 text-white px-3 py-1.5 text-[9px] tracking-widest font-bold flex items-center gap-1 shadow-lg max-w-[150px] text-center justify-center">
                            {isAdmin ? <Edit2 className="w-3 h-3 text-brand-gold" /> : <Lock className="w-3 h-3 text-brand-gold" />}
                            {isAdmin ? "GOLF STUDIO 변경" : "디자인 변경 (인증)"}
                          </div>
                        </div>
                      </div>

                      {/* Bottom Part (FITNESS & SAUNA) side-by-side */}
                      <div className="grid grid-cols-2 gap-2 min-h-[160px] md:min-h-0 md:flex-1">
                        <div 
                          onClick={() => handleImageClick('fitness')}
                          className="relative overflow-hidden cursor-pointer group/premium-img"
                        >
                          <img
                            src={images.fitness || DEFAULT_PREMIUM_IMAGES.fitness}
                            alt="FITNESS"
                            referrerPolicy="no-referrer"
                            className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-1000 group-hover/premium-img:scale-[1.03]"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                          <span className="absolute bottom-4 right-4 text-white font-mono text-[10px] md:text-xs font-bold tracking-widest uppercase z-10">FITNESS</span>
                          
                          {/* Edit overlay */}
                          <div className="absolute inset-0 bg-brand-charcoal/40 opacity-0 group-hover/premium-img:opacity-100 transition-opacity duration-300 flex items-center justify-center p-1 backdrop-blur-[1px] z-20">
                            <div className="bg-brand-charcoal border border-brand-gold/60 text-white px-2 py-1 text-[8px] tracking-wider font-bold flex items-center gap-0.5 shadow-lg max-w-full text-center">
                              {isAdmin ? <Edit2 className="w-2.5 h-2.5 text-brand-gold" /> : <Lock className="w-2.5 h-2.5 text-brand-gold" />}
                              {isAdmin ? "FITNESS 변경" : "디자인 변경"}
                            </div>
                          </div>
                        </div>
                        
                        <div 
                          onClick={() => handleImageClick('sauna')}
                          className="relative overflow-hidden cursor-pointer group/premium-img"
                        >
                          <img
                            src={images.sauna || DEFAULT_PREMIUM_IMAGES.sauna}
                            alt="SAUNA"
                            referrerPolicy="no-referrer"
                            className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-1000 group-hover/premium-img:scale-[1.03]"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                          <span className="absolute bottom-4 right-4 text-white font-mono text-[10px] md:text-xs font-bold tracking-widest uppercase z-10">SAUNA</span>
                          
                          {/* Edit overlay */}
                          <div className="absolute inset-0 bg-brand-charcoal/40 opacity-0 group-hover/premium-img:opacity-100 transition-opacity duration-300 flex items-center justify-center p-1 backdrop-blur-[1px] z-20">
                            <div className="bg-brand-charcoal border border-brand-gold/60 text-white px-2 py-1 text-[8px] tracking-wider font-bold flex items-center gap-0.5 shadow-lg max-w-full text-center">
                              {isAdmin ? <Edit2 className="w-2.5 h-2.5 text-brand-gold" /> : <Lock className="w-2.5 h-2.5 text-brand-gold" />}
                              {isAdmin ? "SAUNA 변경" : "디자인 변경"}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            }

            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.8, delay: index * 0.15 }}
                className={`bg-brand-cream border border-brand-sand/40 p-8 md:p-12 hover:shadow-lg hover:border-brand-gold duration-500 transition-all flex flex-col justify-between group relative ${
                  !isEven ? 'md:translate-y-8' : ''
                }`}
              >
                {/* Thin golden accent corner borders */}
                <div className="absolute top-0 right-0 w-8 h-[1px] bg-brand-gold/0 group-hover:bg-brand-gold/60 transition-all duration-500" />
                <div className="absolute top-0 right-0 w-[1px] h-8 bg-brand-gold/0 group-hover:bg-brand-gold/60 transition-all duration-500" />
                <div className="absolute bottom-0 left-0 w-8 h-[1px] bg-brand-gold/0 group-hover:bg-brand-gold/60 transition-all duration-500" />
                <div className="absolute bottom-0 left-0 w-[1px] h-8 bg-brand-gold/0 group-hover:bg-brand-gold/60 transition-all duration-500" />

                <div>
                  {/* Card Indicator with Icon */}
                  <div className="flex items-center justify-between mb-8">
                    <span className="font-serif-lux text-brand-gold text-lg md:text-xl font-medium tracking-widest block">
                      0{index + 1}
                    </span>
                    <div className="w-12 h-12 bg-brand-beige flex items-center justify-center text-brand-gold-dark group-hover:bg-brand-charcoal group-hover:text-brand-gold duration-500 transition-colors">
                      <IconComponent className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Titles */}
                  <span className="text-[10px] uppercase font-semibold text-brand-gold-dark tracking-[0.2em] block mb-2 font-serif-lux">
                    {card.title}
                  </span>
                  <h3 className="text-xl md:text-2xl font-serif-lux font-semibold text-brand-charcoal mb-4 tracking-tight">
                    {card.subtitle}
                  </h3>
                  
                  {/* Paragraph */}
                  <p className="text-brand-muted text-xs md:text-sm leading-relaxed mb-8">
                    {card.description}
                  </p>
                </div>

                {/* Bullets List */}
                <div className="border-t border-brand-sand/50 pt-6 mt-auto">
                  <ul className="space-y-3">
                    {card.details.map((detail, dIndex) => (
                      <li key={dIndex} className="flex items-start gap-2.5 text-xs md:text-sm text-brand-charcoal">
                        <span className="w-1 h-1 rounded-full bg-brand-gold mt-2 shrink-0" />
                        <span className="leading-relaxed font-medium">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom philosophy statement panel */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center mt-20 md:mt-32 border-t border-brand-sand/30 pt-12"
        >
          <p className="font-serif-lux text-xs tracking-[0.4em] text-brand-gold font-light uppercase">
            AESTON DEVELOPMENTS & ARCHITECTS COLLABORATION
          </p>
          <p className="text-xl md:text-2xl font-serif-lux text-brand-charcoal mt-3 font-medium">
            &quot;삶과 가치가 대물림되는, 한남의 독점적 가보(家寶).&quot;
          </p>
        </motion.div>

        {/* Premium Image Curation Dashboard Drawer-style */}
        <AnimatePresence>
          {curatingKey && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-brand-charcoal/60 backdrop-blur-sm flex items-center justify-end"
            >
              <div className="absolute inset-0 cursor-default" onClick={() => setCuratingKey(null)} />

              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'tween', ease: 'easeInOut', duration: 0.4 }}
                className="relative w-full max-w-md h-full bg-brand-cream border-l border-brand-gold/30 shadow-2xl flex flex-col justify-between"
              >
                {/* Header */}
                <div className="p-6 border-b border-brand-sand/30 flex items-center justify-between bg-white">
                  <div>
                    <h3 className="font-serif-lux text-sm font-bold tracking-wider text-brand-charcoal uppercase flex items-center gap-2">
                      <PenTool className="w-4 h-4 text-brand-gold" />
                      프리미엄 공간 가치 큐레이션
                    </h3>
                    <p className="text-[10px] text-brand-muted tracking-widest uppercase mt-0.5 font-serif-lux">
                      Premium Visual Curator
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setCuratingKey(null)}
                    className="p-1.5 text-brand-muted hover:text-brand-charcoal transition-colors hover:bg-brand-sand/20"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Body */}
                <div className="p-6 overflow-y-auto flex-1 flex flex-col gap-6">
                  {/* Preview */}
                  <div className="flex flex-col gap-2">
                    <span className="text-[10px] font-bold text-brand-muted tracking-widest uppercase">
                      실시간 큐레이션 미리보기 (Preview)
                    </span>
                    <div className="aspect-[16/10] overflow-hidden border border-brand-sand/40 bg-zinc-900 relative shadow-inner">
                      {tempUrl ? (
                        <img src={tempUrl || undefined} alt="Curation Preview" className="w-full h-full object-cover" />
                      ) : (
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-brand-sand/40 gap-2">
                          <ImageIcon className="w-8 h-8 opacity-40" />
                          <span className="text-[10px] tracking-wider uppercase font-bold">이미지가 없습니다</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Drag and Drop Upload */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-bold text-brand-muted tracking-widest uppercase flex items-center gap-1.5 font-serif-lux">
                      <Upload className="w-3.5 h-3.5 text-brand-gold" />
                      디바이스 파일에서 선택 / 업로드 (드래그 지원)
                    </label>
                    <label
                      htmlFor="premium-file-upload"
                      className={`border-2 border-dashed rounded-none p-5 text-center cursor-pointer transition-all duration-300 flex flex-col items-center justify-center gap-1.5 bg-white/45 ${
                        isDragging
                          ? 'border-brand-gold bg-brand-gold/[0.03] scale-[1.01]'
                          : 'border-brand-sand hover:border-brand-gold hover:bg-brand-gold/[0.01]'
                      }`}
                      onDragOver={(e) => {
                        e.preventDefault();
                        setIsDragging(true);
                      }}
                      onDragLeave={() => setIsDragging(false)}
                      onDrop={(e) => {
                        e.preventDefault();
                        setIsDragging(false);
                        const file = e.dataTransfer.files?.[0];
                        if (file && file.type.startsWith('image/')) {
                          setIsSaving(true);
                          compressImage(file, (compressedUrl) => {
                            setTempUrl(compressedUrl);
                            setIsSaving(false);
                          });
                        }
                      }}
                    >
                      <input
                        type="file"
                        id="premium-file-upload"
                        accept="image/*"
                        disabled={isSaving}
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            setIsSaving(true);
                            compressImage(file, (compressedUrl) => {
                              setTempUrl(compressedUrl);
                              setIsSaving(false);
                            });
                          }
                        }}
                      />
                      <Upload className="w-5 h-5 text-brand-gold/80" />
                      <span className="text-[11px] font-bold text-brand-charcoal tracking-wide">
                        파일 드래그 & 드롭 또는 여기를 클릭
                      </span>
                      <span className="text-[9px] text-brand-muted/70 tracking-tight">
                        PNG, JPG, WEBP 지원 | 저장 시 실시간 서버 영구 동기화
                      </span>
                    </label>
                  </div>

                  {/* Remote URL Input */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-bold text-brand-muted tracking-widest uppercase">
                      외부 이미지 웹 주소 (URL 입력)
                    </label>
                    <input
                      type="url"
                      value={tempUrl}
                      onChange={(e) => setTempUrl(e.target.value)}
                      placeholder="https://images.unsplash.com/..."
                      className="w-full px-3 py-2 bg-white border border-brand-sand/60 text-xs text-brand-charcoal focus:outline-none focus:border-brand-gold transition-colors"
                    />
                  </div>
                </div>

                {/* Footer Controls */}
                <div className="p-4 bg-white border-t border-brand-sand/30 flex gap-2">
                  <button
                    type="button"
                    disabled={isSaving}
                    onClick={() => handleResetToDefault(curatingKey)}
                    className="px-3 py-2 border border-red-200 text-red-600 hover:bg-red-50 text-[10px] font-bold uppercase tracking-wider transition-colors flex items-center gap-1 disabled:opacity-50"
                  >
                    <RotateCcw className="w-3 h-3" />
                    기본값 복원
                  </button>
                  <button
                    type="button"
                    disabled={isSaving}
                    onClick={() => setCuratingKey(null)}
                    className="flex-1 py-2 border border-brand-sand/50 text-[10px] font-bold text-brand-muted uppercase tracking-wider hover:bg-brand-sand/20 transition-all text-center disabled:opacity-50"
                  >
                    취소
                  </button>
                  <button
                    type="button"
                    disabled={isSaving}
                    onClick={handleSaveImage}
                    className="flex-1 py-2 bg-brand-gold hover:bg-brand-gold-dark text-white text-[10px] font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-1 shadow-md disabled:bg-brand-gold/70"
                  >
                    <Check className="w-3.5 h-3.5" />
                    {isSaving ? "서버 저장 중..." : "변경 저장"}
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Client Admin Authentication Passcode Gate */}
        <AnimatePresence>
          {showAuthGate && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-brand-charcoal/90 backdrop-blur-md flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ scale: 0.95, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 15 }}
                className="bg-brand-cream border border-brand-gold/40 text-brand-charcoal max-w-sm w-full overflow-hidden shadow-2xl p-8 flex flex-col gap-6"
              >
                <div className="text-center">
                  <div className="w-12 h-12 rounded-full border border-brand-gold/30 flex items-center justify-center mx-auto mb-4 bg-brand-beige">
                    <Lock className="w-5 h-5 text-brand-gold" />
                  </div>
                  <h3 className="font-serif-lux text-sm font-bold uppercase tracking-wider text-brand-charcoal">
                    PREMIUM CLIENT AUTHERIZATION
                  </h3>
                  <p className="text-[10px] text-brand-muted tracking-wide mt-1 uppercase">
                    더 아스톤 한남 프라이빗 브랜드 변경 인증
                  </p>
                  <p className="text-xs text-brand-muted/80 mt-3 leading-relaxed">
                    프리미엄 큐레이션 및 명품 인테리어 쇼룸의 이미지 변경은 멤버십 보안 인증 PIN이 필요합니다.
                  </p>
                  <p className="text-[11px] text-brand-gold font-bold mt-2">
                    (안증용 테스트 PIN : 0000)
                  </p>
                </div>

                <div className="flex flex-col gap-2">
                  <input
                    type="password"
                    maxLength={4}
                    value={pinInput}
                    onChange={(e) => {
                      setPinInput(e.target.value.replace(/\D/g, ''));
                      setPinError(false);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        handleAuthVerify();
                      }
                    }}
                    placeholder="● ● ● ●"
                    className="border border-brand-sand bg-white text-center text-lg tracking-[0.5em] font-mono py-2.5 focus:outline-none focus:border-brand-gold transition-colors"
                  />
                  {pinError && (
                    <span className="text-[10px] text-red-600 text-center font-bold">
                      PIN 코드가 올치 않습니다. (0000을 입력하세요)
                    </span>
                  )}
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setShowAuthGate(false);
                      setPendingCuratingKey(null);
                    }}
                    className="flex-1 py-2.5 border border-brand-sand/50 text-[10px] font-bold text-brand-muted uppercase tracking-wider hover:bg-brand-sand/20 transition-all text-center"
                  >
                    취소
                  </button>
                  <button
                    type="button"
                    onClick={handleAuthVerify}
                    className="flex-1 py-2.5 bg-brand-gold text-white text-[10px] font-bold uppercase tracking-wider hover:bg-brand-gold-dark transition-all text-center"
                  >
                    인증하기
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
