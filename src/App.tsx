import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, MessageCircle, ArrowUp, CalendarRange, Share2, Compass, ShieldCheck, HeartPulse, ChevronDown, Instagram } from 'lucide-react';
import Header from './components/Header';
import BusinessSummary from './components/BusinessSummary';
import PremiumValue from './components/PremiumValue';
import TypeGuide from './components/TypeGuide';
import LocationDetails from './components/LocationDetails';
import Gallery from './components/Gallery';
import InquiryForm from './components/InquiryForm';
import Directions from './components/Directions';
import heroImage from './assets/images/the_aston_hannam_hero_1779802432814.png';
import { fetchServerConfig, saveServerConfig, compressImage } from './lib/config';
import { Loader2, Lock, Unlock, CheckCircle } from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [showFloatBar, setShowFloatBar] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [currentHeroImage, setCurrentHeroImage] = useState<string>(() => {
    return localStorage.getItem('aston-hero-custom-image') || heroImage;
  });

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  };

  // Sync auth and server configurations on mount
  useEffect(() => {
    const checkAuth = () => {
      setIsAdmin(sessionStorage.getItem('aston-admin-auth') === 'true');
    };
    checkAuth();
    const interval = setInterval(checkAuth, 1000);

    fetchServerConfig()
      .then(data => {
        if (data && data.heroImage) {
          setCurrentHeroImage(data.heroImage);
          try {
            localStorage.setItem('aston-hero-custom-image', data.heroImage);
          } catch (e) {
            console.warn("Local storage write skipped:", e);
          }
        }
      })
      .catch(err => console.error("Failed to fetch server config for Hero:", err));

    return () => {
      clearInterval(interval);
    };
  }, []);

  // References to observe scroll triggers
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowFloatBar(true);
      } else {
        setShowFloatBar(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Section Observer to highlight matching Navigation links
  useEffect(() => {
    const sections = ['hero', 'overview', 'premium', 'types', 'location', 'gallery', 'inquiry', 'directions'];
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -40% 0px', // focused in the middle of viewport
      threshold: 0
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    alert('디애스턴 한남 하이엔드 브리핑북 공유 주소가 복사되었습니다.');
  };

  return (
    <div className="bg-brand-cream text-brand-charcoal min-h-screen relative font-sans-lux selection:bg-brand-gold selection:text-white">
      
      {/* Prime Header navigation links */}
      <Header onNavClick={handleNavClick} activeSection={activeSection} />

      {/* 1. HERO HOME VIEWPORT SECTION */}
      <section
        id="hero"
        className="relative h-screen flex flex-col justify-center items-center overflow-hidden bg-brand-charcoal select-none"
      >
        {/* Background panoramic high-end render with elegant cover zoom */}
        <div className="absolute inset-0">
          <motion.img
            initial={{ scale: 1.08, opacity: 0.8 }}
            animate={{ scale: 1, opacity: 0.7 }}
            transition={{ duration: 10, ease: 'easeOut' }}
            src={currentHeroImage}
            alt="The Aston Hannam Hero View"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover filter brightness-[45%] contrast-[105%]"
          />
        </div>

        {isAdmin && (
          <div className="absolute top-28 left-6 z-30 bg-brand-charcoal/95 border border-brand-gold/40 p-5 text-white font-sans max-w-[270px] text-xs shadow-2xl backdrop-blur-md">
            <span className="text-brand-gold font-serif-lux font-bold block mb-1 tracking-wider uppercase">HERO RENDER CURATION</span>
            <p className="text-[10px] text-brand-sand/70 mb-3 leading-linear">
              메인 화면의 대형 조경 조감도 이미지를 실시간 업로드하여 즉시 서버에 영구 영구 고정합니다.
            </p>
            <div className="flex gap-2">
              <label className="flex-1 bg-brand-gold hover:bg-white text-brand-charcoal hover:cursor-pointer transition-all px-3 py-2 text-[10px] font-bold text-center flex items-center justify-center gap-1.5 tracking-wider uppercase">
                {isSaving ? (
                  <>
                    <Loader2 className="w-3 h-3 animate-spin" />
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
                      compressImage(file, async (compressedUrl) => {
                        setCurrentHeroImage(compressedUrl);
                        try {
                          localStorage.setItem('aston-hero-custom-image', compressedUrl);
                        } catch (err) {
                          console.warn("Local storage write skipped:", err);
                        }
                        const ok = await saveServerConfig('heroImage', compressedUrl);
                        setIsSaving(false);
                        if (ok) {
                          showToast('✨ 메인 빌라 조감도가 실시간으로 서버에 영구 반영되었습니다!');
                        } else {
                          showToast('❌ 서버 저장 중 통신 장애가 발생했습니다.');
                        }
                      });
                    }
                  }}
                />
              </label>
              <button
                disabled={isSaving}
                onClick={async () => {
                  setIsSaving(true);
                  setCurrentHeroImage(heroImage);
                  try {
                    localStorage.removeItem('aston-hero-custom-image');
                  } catch (e) {
                    console.warn(e);
                  }
                  const ok = await saveServerConfig('heroImage', null);
                  setIsSaving(false);
                  if (ok) {
                    showToast('✨ 메인 빌라 배경이 최초 건축 조감도 기본값으로 복원되었습니다.');
                  }
                }}
                className="bg-brand-charcoal-light hover:bg-red-950 text-white/80 border border-white/20 px-3 py-2 text-[10px] font-bold tracking-wider uppercase transition-colors cursor-pointer disabled:opacity-50"
              >
                초기화
              </button>
            </div>
          </div>
        )}

        {/* Diagonal premium line overlay */}
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-brand-cream to-transparent z-10" />

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto flex flex-col items-center">
          
          {/* Subtle brand label */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-brand-gold font-serif-lux text-xs md:text-sm tracking-[0.4em] uppercase mb-6 font-bold"
          >
            THE PRIVATE PRESTIGE RESIDENCE
          </motion.div>

          {/* Main Copy typography */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="font-serif-lux text-white text-4xl md:text-7xl leading-[1.25] md:leading-[1.25] tracking-tight font-light mb-8 select-text"
          >
            한남의 중심, <br />
            <span className="font-semibold text-brand-gold italic">하이엔드 라이프</span>의 시작
          </motion.h1>

          {/* Short elegant subcopy */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4 }}
            className="text-brand-beige/85 text-sm md:text-lg max-w-xl mx-auto leading-relaxed mb-10 font-medium select-text"
          >
            대물림되는 영구적 한강 조망의 절대 가치,<br />
            오직 단 <span className="text-brand-gold font-bold text-lg md:text-2xl px-1 tracking-tight font-serif-lux leading-none">166</span><span className="font-semibold text-white">세대</span>만을 위한 독립된 무결한 대가문 영토.
          </motion.p>

          {/* CTA Group with high-end gold accent */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center max-w-md"
          >
            <button
              onClick={() => handleNavClick('inquiry')}
              className="w-full sm:w-auto bg-brand-gold hover:bg-white text-brand-charcoal hover:text-brand-charcoal py-4.5 px-10 text-xs font-bold tracking-[0.2em] rounded-none uppercase transition-all duration-300 shadow-md flex items-center justify-center space-x-2 border border-brand-gold hover:border-white shrink-0"
            >
              <CalendarRange className="w-4 h-4 text-brand-charcoal" />
              <span>디애스턴 한남 분양문의</span>
            </button>
            
            <button
              onClick={() => handleNavClick('overview')}
              className="w-full sm:w-auto border border-white/50 hover:bg-white/10 text-white py-4.5 px-8 text-xs font-semibold tracking-widest rounded-none transition-all duration-300"
            >
              브리핑북 자세히보기
            </button>
          </motion.div>

        </div>

        {/* Animated down scroll pointer chevron */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-12 z-20 cursor-pointer hidden md:flex flex-col items-center text-white/50 hover:text-white"
          onClick={() => handleNavClick('overview')}
        >
          <span className="text-[10px] tracking-[0.35em] uppercase font-light mb-2">SCROLL DOWN</span>
          <ChevronDown className="w-5 h-5 text-brand-gold" />
        </motion.div>

      </section>

      {/* 2. THREE CORE BENTO CARDS HIGHLIGHTS */}
      <section className="bg-brand-cream py-10 md:py-16 relative z-20 -mt-10 border-b border-brand-sand/30">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 bg-brand-beige/55 border border-brand-sand/40 relative flex flex-col justify-between"
          >
            <Compass className="w-6 h-6 text-brand-gold-dark mb-4" />
            <div>
              <h3 className="text-base font-bold text-brand-charcoal mb-1 select-text">한강 및 물줄기 영구 조망</h3>
              <p className="text-brand-muted text-xs leading-relaxed select-text">
                전면의 건축 장애 요소를 완전히 지형학적으로 회피 성형하여 입주민 거실에서 무고하게 흐르는 한강 비스타라인 선점.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="p-8 bg-brand-beige/55 border border-brand-sand/40 relative flex flex-col justify-between"
          >
            <ShieldCheck className="w-6 h-6 text-brand-gold-dark mb-4" />
            <div>
              <h3 className="text-base font-bold text-brand-charcoal mb-1 select-text">166세대 완전한 보안 프라이버시</h3>
              <p className="text-brand-muted text-xs leading-relaxed select-text">
                UN빌리지 배후 경호 밀착 구역 배치 및 첨단 4단계 보안 솔루션으로 완벽한 사생활과 소중한 가문을 안전하게 보호합니다.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="p-8 bg-brand-beige/55 border border-brand-sand/40 relative flex flex-col justify-between"
          >
            <HeartPulse className="w-6 h-6 text-brand-gold-dark mb-4" />
            <div>
              <h3 className="text-base font-bold text-brand-charcoal mb-1 select-text">한남뉴타운 신 비전 수혜</h3>
              <p className="text-brand-muted text-xs leading-relaxed select-text">
                배후 세대수 1만여 가구 명품 신 주거 타운화에 따른 한남대로 및 수변권 가치 연쇄 성장 프리미엄 직격 수혈.
              </p>
            </div>
          </motion.div>

        </div>
      </section>

      {/* 3. SUBSECTIONS IMPORTED */}
      <BusinessSummary />
      <PremiumValue />
      <TypeGuide />
      <LocationDetails />
      <Gallery />
      <InquiryForm />
      <Directions />

      {/* 4. FOOTER STATEMENT */}
      <footer className="bg-brand-charcoal text-white pt-16 pb-24 md:pb-16 border-t border-brand-charcoal-light relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-brand-charcoal-light pb-12 items-center">
            
            <div className="col-span-1 md:col-span-5">
              <span className="font-serif-logo font-normal tracking-[0.16em] text-2xl block">THE ASTON</span>
              <span className="font-serif-logo font-normal tracking-[0.28em] text-[10px] text-brand-gold uppercase block mt-1 -mr-[0.28em]">PRIVATE LUXURY HERITAGE</span>
              <p className="text-brand-sand/60 text-xs mt-4 max-w-md font-light leading-relaxed">
                본 브리핑 정보 및 시각 이미지는 인허가 및 최종 도면 상세 변경에 따라 일부 설계가 보완 변경 예정될 수 있으며 실물 관람을 정점으로 최종 계약 내용을 확정 가이드합니다.
              </p>
            </div>

            <div className="col-span-1 md:col-span-4 space-y-2 text-xs text-brand-sand/70">
              <p className="font-bold text-white">THE ASTON VIP CONCIERGE CENTRE</p>
              <p>주중/주말 연중무휴: AM 11:00 - PM 05:00 (사전예약 100% 필수)</p>
              <p className="select-all">상담 배정 직결 연락처: 010-5750-7666</p>
              <p className="select-all">지하철 연계 오시는 길 맞춤 전경 안내 및 사전 VIP 도슨트 배정 조율</p>
            </div>

            <div className="col-span-1 md:col-span-3 flex flex-col gap-3">
              <button
                onClick={() => handleNavClick('inquiry')}
                className="w-full bg-brand-gold text-brand-charcoal hover:bg-white text-xs font-bold py-3.5 tracking-wider uppercase text-center flex items-center justify-center gap-2 rounded-none transition-colors"
              >
                <CalendarRange className="w-4 h-4" />
                <span>실시간 잔여 호수 투어 신청</span>
              </button>
              <button
                onClick={handleShare}
                className="w-full border border-white/20 hover:bg-white/10 text-white text-xs font-semibold py-3.5 tracking-wider text-center flex items-center justify-center gap-2 rounded-none transition-all"
              >
                <Share2 className="w-3.5 h-3.5 text-brand-gold" />
                <span>브리핑 복사 및 지인 전달</span>
              </button>
            </div>

          </div>

          {/* Legal detail listings */}
          <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-brand-sand/50">
            <p className="text-center md:text-left leading-relaxed select-text">
              © 2026 THE ASTON HANNAM DEVELOPMENTS. ALL RIGHTS RESERVED. <br />
              시행위탁업체: (주)에스턴에이엠씨 | 공신 자문 사단: 한국토지신탁 | VIP 어드바이저: 010-5750-7666 | 제휴 동의 규약 준수
            </p>
            
            <div className="flex gap-4">
              <span className="cursor-pointer hover:underline" onClick={() => alert('본 사이트는 시뮬레이션 및 분양 안내를 목적으로 하는 공식 수수 브리핑북 정보 시스템입니다.')}>이용약관</span>
              <span className="w-[1px] h-3 bg-white/10" />
              <span className="cursor-pointer hover:underline font-bold text-white" onClick={() => alert('수집 연락 정보는 방문 배정 확정 픽업 통지 외의 목적에 절대로 누출 없이 암호 보존 보관 파기 처리됩니다.')}>개인정보처리방침</span>
            </div>
          </div>

        </div>
      </footer>

      {/* 5. PRESTIGE MOBILE/DESKTOP FLOATING QUICK QUICK CONTACT BAR */}
      <AnimatePresence>
        {showFloatBar && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 max-w-[420px] w-[92%] bg-brand-charcoal/95 backdrop-blur-md shadow-2xl border border-brand-gold/30 px-4 sm:px-5 py-3.5 flex items-center justify-between"
          >
            <div className="flex items-center space-x-2">
              <div className="w-1.5 h-1.5 rounded-full bg-brand-gold animate-pulseAndFlow shrink-0" />
              <div className="leading-tight">
                <p className="text-[10px] text-brand-gold tracking-widest font-bold uppercase font-serif-lux">THE ASTON CALL</p>
                <p className="text-xs text-white font-bold select-all">010-5750-7666</p>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <a
                href="tel:010-5750-7666"
                className="w-9 h-9 bg-brand-gold text-brand-charcoal flex items-center justify-center rounded-none hover:bg-white transition-colors"
                aria-label="Call Direct"
              >
                <Phone className="w-4 h-4" />
              </a>

              <a
                href="https://www.instagram.com/the.homenote?igsh=NGZjczJ1MGdxbXNt"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 bg-gradient-to-tr from-amber-500 via-pink-500 to-violet-600 text-white flex items-center justify-center rounded-none hover:opacity-90 transition-opacity"
                aria-label="Instagram Page"
              >
                <Instagram className="w-4.5 h-4.5" />
              </a>

              <a
                href="https://open.kakao.com/o/sQzXDrui"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 bg-[#FEE500] hover:bg-[#FCD800] text-amber-950 flex items-center justify-center rounded-none transition-colors"
                aria-label="Kakao Direct"
              >
                <MessageCircle className="w-4.5 h-4.5" />
              </a>

              <button
                onClick={() => handleNavClick('inquiry')}
                className="text-[10px] font-bold tracking-widest bg-brand-gold/15 text-brand-gold border border-brand-gold/40 px-2.5 py-2.5 uppercase hover:bg-brand-gold hover:text-brand-charcoal transition-all duration-300 rounded-none shrink-0"
              >
                VIP 예약
              </button>

              <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="w-8 h-8 rounded-full border border-white/20 text-white flex items-center justify-center bg-white/5 hover:bg-white/10 transition-colors"
                aria-label="Scroll to top"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Premium Toast Notifications */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-28 md:bottom-12 right-6 z-50 bg-brand-charcoal/95 border border-brand-gold text-brand-beige px-5 py-3.5 shadow-2xl backdrop-blur-md max-w-sm flex items-center gap-3"
          >
            <CheckCircle className="w-5 h-5 text-brand-gold shrink-0" />
            <p className="text-xs font-sans font-semibold leading-relaxed tracking-wide">
              {toastMessage}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
