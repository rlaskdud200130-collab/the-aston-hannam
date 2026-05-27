import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ZoomIn, X, ChevronLeft, ChevronRight, Download, Edit2, RotateCcw, Check, Link, Image as ImageIcon, Upload, Lock } from 'lucide-react';

interface GalleryItem {
  id: string;
  category: 'exterior' | 'interior' | 'terrace';
  categoryLabel: string;
  title: string;
  subtitle: string;
  url: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    category: 'exterior',
    categoryLabel: '단지 외관',
    title: 'THE ASTON HANNAM SIGNATURE FAÇADE',
    subtitle: '석양의 금빛 조명을 받는 라임스톤 입면 조감',
    url: '/src/assets/images/the_aston_hannam_hero_1779802432814.png'
  },
  {
    id: 'gal-4',
    category: 'exterior',
    categoryLabel: '단지 외관',
    title: 'ASTON PRIVATE COURTYARD & PLAYGROUND',
    subtitle: '천연 식재와 프리미엄 친환경 놀이 기구가 어우러진 단지 내 정형식 정원 조경',
    url: 'https://images.unsplash.com/photo-1596541223130-5d31a73fb6c6?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'gal-5',
    category: 'exterior',
    categoryLabel: '단지 외관',
    title: 'THE ASTON GRAND ENTRANCE & PORTAL',
    subtitle: '석양 속 눈부신 위엄을 드러내는 프라이빗 전용 하이엔드 드롭오프 포털 및 출입 관문',
    url: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'gal-2',
    category: 'interior',
    categoryLabel: '펜트하우스 내부',
    title: 'THE ASTON REFINED BOID LIVING ROOM',
    subtitle: '파노라마 한강 비스타슬 연출하는 대형 거실 전경',
    url: '/src/assets/images/the_aston_hannam_interior_1779802455248.png'
  },
  {
    id: 'gal-3',
    category: 'terrace',
    categoryLabel: '야외 테라스 정원',
    title: 'PRIVATE SUNKEN OUTDOOR TERRACE',
    subtitle: '자연주의 이페 데크와 천연 식재가 수놓인 가옥 가든',
    url: '/src/assets/images/the_aston_hannam_terrace_1779802472272.png'
  }
];

const LOCAL_STORAGE_KEY = 'aston-gallery-items';

import { fetchServerConfig, saveServerConfig, compressImage } from '../lib/config';

const PRESETS = {
  exterior: [
    { name: '더 아스톤 한남 시그니처 외관 조감', url: '/src/assets/images/the_aston_hannam_hero_1779802432814.png' },
    { name: '수상이 빛나는 모던 외관 디자인', url: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80' },
    { name: '수평적 균형의 하이엔드 인피니티 풀 주택', url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80' },
    { name: '독보적 기하학적 석조 저택', url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80' }
  ],
  interior: [
    { name: '더 아스톤 대형 한강 비스타 거실', url: '/src/assets/images/the_aston_hannam_interior_1779802455248.png' },
    { name: '이탈리안 대리석 마스터 펜트하우스', url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80' },
    { name: '디테일이 돋보이는 모던 거실 라운지', url: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80' },
    { name: '유러피안 마스터 펜트', url: 'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=1200&q=80' }
  ],
  terrace: [
    { name: '더 아스톤 한남 전용 야외 이페 테크', url: '/src/assets/images/the_aston_hannam_terrace_1779802472272.png' },
    { name: '스톤 페이빙 조경 및 휴식 가든', url: 'https://images.unsplash.com/photo-1596541223130-5d31a73fb6c6?auto=format&fit=crop&w=1200&q=80' },
    { name: '센트럴 친환경 놀이터 & 정원 명소', url: 'https://images.unsplash.com/photo-1545048702-79362596cdc9?auto=format&fit=crop&w=1200&q=80' },
    { name: '무드 등과 어우러진 이페 정원 가옥 테라스', url: 'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1200&q=80' }
  ]
};

export default function Gallery() {
  const [items, setItems] = useState<GalleryItem[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length === GALLERY_ITEMS.length) {
          return parsed.map((item, idx) => ({
            ...GALLERY_ITEMS[idx],
            ...item,
            url: item.url || GALLERY_ITEMS[idx].url
          }));
        }
      }
    } catch (e) {
      console.error(e);
    }
    return GALLERY_ITEMS;
  });

  const [filter, setFilter] = useState<'all' | 'exterior' | 'interior' | 'terrace'>('all');
  const [modalIndex, setModalIndex] = useState<number | null>(null);
  const [curatingItem, setCuratingItem] = useState<GalleryItem | null>(null);
  const [tempUrl, setTempUrl] = useState('');
  const [tempTitle, setTempTitle] = useState('');
  const [tempSubtitle, setTempSubtitle] = useState('');
  const [tempCategoryLabel, setTempCategoryLabel] = useState('');
  const [isDragging, setIsDragging] = useState(false);

  // VIP Authentication Gate states
  const [showAuthGate, setShowAuthGate] = useState(false);
  const [isAdmin, setIsAdmin] = useState(() => {
    return sessionStorage.getItem('aston-admin-auth') === 'true';
  });
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);
  const [pendingCurationItem, setPendingCurationItem] = useState<GalleryItem | null>(null);

  const [isSaving, setIsSaving] = useState(false);
  const [zoomExterior, setZoomExterior] = useState(false);
  const [estateExterior, setEstateExterior] = useState<string>(() => {
    try {
      return localStorage.getItem('aston-estate-exterior-image') || '/src/assets/images/the_aston_hannam_hero_1779802432814.png';
    } catch (e) {
      return '/src/assets/images/the_aston_hannam_hero_1779802432814.png';
    }
  });

  const handleUploadEstateExterior = async (base64: string) => {
    setEstateExterior(base64);
    try {
      localStorage.setItem('aston-estate-exterior-image', base64);
    } catch (e) {
      console.warn("Local storage write skipped:", e);
    }
    setIsSaving(true);
    await saveServerConfig('estateExteriorImage', base64);
    setIsSaving(false);
  };

  const handleResetEstateExterior = async () => {
    const defaultImg = '/src/assets/images/the_aston_hannam_hero_1779802432814.png';
    setEstateExterior(defaultImg);
    try {
      localStorage.removeItem('aston-estate-exterior-image');
    } catch (e) {
      console.warn("Local storage clear skipped:", e);
    }
    setIsSaving(true);
    await saveServerConfig('estateExteriorImage', null);
    setIsSaving(false);
  };

  useEffect(() => {
    // Fetch custom master config from server on mount
    fetchServerConfig()
      .then(data => {
        if (data) {
          if (data.galleryItems && Array.isArray(data.galleryItems)) {
            setItems(data.galleryItems);
            try {
              localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(data.galleryItems));
            } catch(e) {
              console.warn("Local storage write skipped:", e);
            }
          }
          if (data.estateExteriorImage) {
            setEstateExterior(data.estateExteriorImage);
            try {
              localStorage.setItem('aston-estate-exterior-image', data.estateExteriorImage);
            } catch(e) {
              console.warn("Local storage write skipped:", e);
            }
          }
        }
      })
      .catch(err => console.error("Failed to fetch server config:", err));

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

  const handlePersistToServer = async () => {
    setIsSaving(true);
    try {
      // Direct, clean multi-config write using newest server config
      const savedGallery = items;
      
      const savedPremiumStr = localStorage.getItem('aston-premium-custom-images');
      const savedHeroVal = localStorage.getItem('aston-hero-custom-image') || null;
      const savedHouseTypesStr = localStorage.getItem('aston-housetypes-custom-images');
      
      const premiumImages = savedPremiumStr ? JSON.parse(savedPremiumStr) : null;
      const houseTypeImages = savedHouseTypesStr ? JSON.parse(savedHouseTypesStr) : null;

      const res = await fetch('/api/config', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          galleryItems: savedGallery,
          premiumImages,
          heroImage: savedHeroVal,
          houseTypeImages
        })
      });
      
      const responseData = await res.json();
      if (responseData.success) {
        alert('✨ [서버 동기화 고도화] 현재 갤러리에 업로드된 모든 이미지와 디테일 코멘트 정보가 서버 인프라에 영구 반영되었습니다!');
      } else {
        alert('서버 저장에 실패했습니다. 다시 시도해 주세요.');
      }
    } catch (e) {
      console.error(e);
      alert('서버 저장 중 오류가 발생했습니다.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleAuthVerify = () => {
    if (pinInput === '0000') {
      setIsAdmin(true);
      sessionStorage.setItem('aston-admin-auth', 'true');
      window.dispatchEvent(new Event('storage'));
      setShowAuthGate(false);
      setPinError(false);
      if (pendingCurationItem) {
        setCuratingItem(pendingCurationItem);
        setTempUrl(pendingCurationItem.url);
        setTempTitle(pendingCurationItem.title);
        setTempSubtitle(pendingCurationItem.subtitle);
        setTempCategoryLabel(pendingCurationItem.categoryLabel);
        setPendingCurationItem(null);
      }
    } else {
      setPinError(true);
    }
  };

  const handleLogoutAdmin = () => {
    setIsAdmin(false);
    sessionStorage.removeItem('aston-admin-auth');
    window.dispatchEvent(new Event('storage'));
  };

  const filteredItems = filter === 'all' 
    ? items 
    : items.filter(item => item.category === filter);

  const categories = [
    { label: '전체보기', value: 'all' as const },
    { label: '단지 외관', value: 'exterior' as const },
    { label: '실내 인테리어', value: 'interior' as const },
    { label: '테라스 & 가든', value: 'terrace' as const }
  ];

  const handlePrev = () => {
    if (modalIndex === null) return;
    setModalIndex(prev => (prev !== null && prev > 0) ? prev - 1 : items.length - 1);
  };

  const handleNext = () => {
    if (modalIndex === null) return;
    setModalIndex(prev => (prev !== null && prev < items.length - 1) ? prev + 1 : 0);
  };

  return (
    <section id="gallery" className="py-24 md:py-32 bg-brand-cream relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full">
        
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center space-x-2 text-brand-gold font-serif-lux text-xs md:text-sm tracking-[0.3em] uppercase mb-4"
          >
            <span>05</span>
            <span className="w-8 h-[1px] bg-brand-gold"></span>
            <span>Signature Gallery</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif-lux text-3xl md:text-5xl text-brand-charcoal tracking-tight font-medium mb-4"
          >
            시그니처 갤러리
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-brand-muted text-sm md:text-base max-w-xl mx-auto font-normal leading-relaxed text-center"
          >
            세계적 하이엔드 건축 명가들의 영감이 실현된 고해상도 디자인 디테일입니다. 각 조감도를 클릭해 상세 뷰포트를 열고 원하시는 커스텀 이미지를 자유롭게 대입하실 수 있습니다.
          </motion.p>
        </div>

        {/* Categories Menu Selector & Centers Control Panel */}
        <div className="flex flex-col items-center justify-center gap-4 mb-12 border-b border-brand-sand/35 pb-8">
          <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setFilter(cat.value)}
                className={`px-5 py-2.5 text-[11px] font-semibold tracking-wider uppercase transition-all duration-300 ${
                  filter === cat.value
                    ? 'bg-brand-gold text-white shadow-sm'
                    : 'bg-brand-beige text-brand-muted hover:text-brand-charcoal hover:bg-brand-sand/55'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {isAdmin && (
            <motion.div
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-3 text-[10px] md:text-xs bg-brand-gold/5 border border-brand-gold/30 text-brand-charcoal px-4 py-3 font-bold tracking-wider rounded-none uppercase mt-2 shadow-sm text-center"
            >
              <div className="flex items-center gap-1.5 text-brand-gold">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-gold animate-pulse"></span>
                실소유주 인증 완료 (시그니처 에디터 세션)
              </div>
              <span className="hidden sm:inline w-[1px] h-3 bg-brand-sand"></span>
              
              <button
                onClick={handlePersistToServer}
                disabled={isSaving}
                className="px-3 py-1 bg-brand-gold hover:bg-brand-gold-dark text-white rounded-none transition-colors shadow-sm flex items-center gap-1 cursor-pointer disabled:opacity-50 font-serif-lux"
              >
                {isSaving ? "고정 저장 중..." : "🔒 현재 설정 상태 서버 인프라에 영구 고정 고도화"}
              </button>

              <span className="hidden sm:inline w-[1px] h-3 bg-brand-sand"></span>
              <button
                onClick={handleLogoutAdmin}
                className="text-brand-muted hover:text-red-600 transition-colors underline decoration-brand-muted/40 cursor-pointer"
              >
                즉시 재잠금 (보안 로그아웃)
              </button>
            </motion.div>
          )}
        </div>

        {/* LANDSCAPE VISTA: Estate Signature Exterior Panorama Canvas */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20 bg-[#faf8f5] border border-brand-sand/65 p-6 md:p-8 flex flex-col gap-6 shadow-sm"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-brand-sand/35 pb-5">
            <div>
              <span className="text-brand-gold font-serif-lux text-[10px] md:text-xs tracking-[0.25em] uppercase font-bold block mb-1">
                The Estate Landscape Vista
              </span>
              <h3 className="font-serif-lux text-xl md:text-2xl text-brand-charcoal font-medium tracking-tight">
                단지 시그니처 외경 전경 큐레이션
              </h3>
              <p className="text-brand-muted text-xs mt-1.5 leading-relaxed max-w-2xl">
                하늘과 한강이 맞닿은 하이엔드 건축 테라스 필지 위에 조성된 더 아스톤 한남의 웅장한 전경입니다.
                실소유주(건축주) 패널 인증 시스템을 통해 단지의 최신 외관 조감도 및 외경 스틸컷 이미지를 안전하게 업로드하고 실시간 서버 네트워크에 동기화 반영할 수 있습니다.
              </p>
            </div>
            
            {/* Authenticated Fast Action Tools */}
            {isAdmin ? (
              <div className="flex items-center gap-2">
                <label
                  htmlFor="estate-exterior-upload"
                  className="px-4 py-2 bg-brand-gold hover:bg-brand-gold-dark text-white text-[11px] font-bold uppercase tracking-wider transition-colors shadow-sm flex items-center gap-1.5 cursor-pointer font-serif-lux"
                >
                  <Upload className="w-3.5 h-3.5" />
                  새로운 외경 이미지 업로드
                </label>
                <input
                  type="file"
                  id="estate-exterior-upload"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      compressImage(file, (compressed) => {
                        handleUploadEstateExterior(compressed);
                      });
                    }
                  }}
                />
                
                <button
                  onClick={handleResetEstateExterior}
                  className="px-4 py-2 border border-brand-sand bg-white text-brand-muted hover:text-brand-charcoal hover:bg-brand-sand/20 text-[11px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 font-serif-lux"
                  title="기본 시그니처 입면 이미지로 환원"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  기본값 복원
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  setShowAuthGate(true);
                  setPinInput('');
                  setPinError(false);
                }}
                className="px-4 py-2 border border-brand-gold/50 text-brand-gold hover:bg-brand-gold hover:text-white text-[10px] md:text-[11px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 font-serif-lux self-start md:self-auto"
              >
                <Lock className="w-3.5 h-3.5" />
                외경 큐레이터 보안 잠금 해제
              </button>
            )}
          </div>

          {/* Epic Framed Interactive Picture Box - Styled identical to standard thumbnail boxes */}
          <div 
            onClick={() => setZoomExterior(true)}
            className="group relative w-full aspect-[21/9] md:aspect-[2.4/1] bg-brand-charcoal overflow-hidden border border-brand-sand shadow-inner flex items-center justify-center cursor-pointer"
          >
            <img
              src={estateExterior}
              alt="The Aston Hannam Estate Signature Exterior View"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover grayscale-[15%] group-hover:grayscale-0 transition-all duration-700 ease-out group-hover:scale-105"
              onError={(e) => {
                (e.target as HTMLImageElement).src = '/src/assets/images/the_aston_hannam_hero_1779802432814.png';
              }}
            />

            {/* Cover Overlay details - matching the style of the standard gallery cards */}
            <div 
              className="absolute inset-0 bg-gradient-to-t from-brand-charcoal via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6"
              id="gallery-item-cover-estate-exterior"
            >
              <span className="text-brand-gold font-serif-lux text-[10px] tracking-widest uppercase mb-1 font-semibold">단지 외관 전경</span>
              <h4 className="text-white text-sm font-bold tracking-tight font-serif-lux uppercase">THE ESTATE LANDSCAPE VISTA</h4>
              <p className="text-brand-sand/70 text-[10px] mt-1 leading-normal">하늘과 한강이 맞닿은 하이엔드 건축 단지 최신 외관 시그니처 전경</p>
              
              <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-md p-2 rounded-full border border-white/20">
                <ZoomIn className="w-4 h-4 text-white" />
              </div>
            </div>

            {/* Micro status badge indicating real-time sync with database */}
            <div className="absolute top-4 left-4 bg-brand-charcoal/90 text-white border border-brand-sand/50 rounded-none px-2 py-1 text-[8px] tracking-wider uppercase font-semibold flex items-center gap-1.5 backdrop-blur-sm z-10 transition-opacity duration-300 group-hover:opacity-0">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>실시간 클라우드 라이브 보안 동기화 적용</span>
            </div>

            {/* Drag and Drop Zone active inside this frame for administrators */}
            {isAdmin && (
              <div 
                className="absolute inset-0 bg-brand-charcoal/0 group-hover:bg-brand-charcoal/30 flex items-center justify-center opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-300 z-20"
                onClick={(e) => {
                  e.stopPropagation(); // preserve upload interactions
                }}
              >
                <div className="bg-brand-charcoal/90 border border-brand-gold/45 text-white px-5 py-3 font-serif-lux text-[10px] font-bold tracking-widest uppercase flex items-center gap-2 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300 shadow-xl pointer-events-auto">
                  <Upload className="w-4 h-4 text-brand-gold" />
                  이곳에 이미지 파일을 드롭하거나 상단 버튼으로 업로드하세요
                </div>
              </div>
            )}
          </div>
        </motion.div>

        {/* Gallery Thumbnails Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {filteredItems.map((item) => {
            const originalIndex = items.findIndex(g => g.id === item.id);
            return (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5 }}
                className="group relative cursor-pointer overflow-hidden bg-brand-charcoal"
                onClick={() => {
                  setModalIndex(originalIndex);
                }}
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img
                    src={item.url || undefined}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover grayscale-[15%] group-hover:grayscale-0 transition-all duration-700 ease-out group-hover:scale-105"
                  />
                </div>

                {/* Cover Overlay details */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6" id={`gallery-item-cover-${item.id}`}>
                  <span className="text-brand-gold font-serif-lux text-[10px] tracking-widest uppercase mb-1 font-semibold">{item.categoryLabel}</span>
                  <h4 className="text-white text-sm font-bold tracking-tight font-serif-lux uppercase">{item.title}</h4>
                  <p className="text-brand-sand/70 text-[10px] mt-1 leading-normal">{item.subtitle}</p>
                  
                  <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-md p-2 rounded-full border border-white/20">
                    <ZoomIn className="w-4 h-4 text-white" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Dynamic Curation Modal */}
      <AnimatePresence>
        {curatingItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-brand-charcoal/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-brand-cream border border-brand-gold/40 text-brand-charcoal max-w-lg w-full overflow-hidden shadow-2xl flex flex-col"
            >
              {/* Curation Header */}
              <div className="bg-brand-charcoal text-white px-6 py-4 flex items-center justify-between border-b border-brand-gold/20">
                <div className="flex items-center gap-2">
                  <Edit2 className="w-4 h-4 text-brand-gold" />
                  <span className="font-serif-lux text-xs tracking-wider font-semibold uppercase">
                    이미지 큐레이팅 • {curatingItem.categoryLabel}
                  </span>
                </div>
                <button
                  onClick={() => setCuratingItem(null)}
                  className="text-white/60 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Curating Panel Body */}
              <div className="p-6 overflow-y-auto max-h-[70vh] flex flex-col gap-6">
                {/* Visual Slot Selector inside Curation Workspace */}
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-bold text-brand-muted tracking-widest uppercase flex items-center gap-1.5 font-serif-lux">
                    수정할 이미지 슬롯 선택
                  </label>
                  <div className="grid grid-cols-5 gap-1.5 border border-brand-sand/30 p-2 bg-white/40">
                    {items.map((it) => (
                      <button
                        key={it.id}
                        type="button"
                        onClick={() => {
                          setCuratingItem(it);
                          setTempUrl(it.url);
                          setTempTitle(it.title);
                          setTempSubtitle(it.subtitle);
                          setTempCategoryLabel(it.categoryLabel);
                        }}
                        className={`aspect-[4/3] overflow-hidden border relative transition-all duration-200 ${
                          curatingItem.id === it.id
                            ? 'border-brand-gold ring-1 ring-brand-gold'
                            : 'border-brand-sand/40 opacity-50 hover:opacity-100'
                        }`}
                      >
                        <img src={it.url || undefined} alt="" className="w-full h-full object-cover" />
                        <div className="absolute inset-x-0 bottom-0 bg-brand-charcoal/90 text-white text-[7px] py-0.5 truncate text-center">
                          {it.categoryLabel}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-serif-lux text-sm font-bold text-brand-charcoal uppercase mb-0.5 animate-fade-in">
                    {tempTitle}
                  </h4>
                  <p className="text-[11px] text-brand-muted leading-relaxed select-text">
                    {tempSubtitle}
                  </p>
                </div>

                {/* Micro Image Preview */}
                <div className="border border-brand-sand/30 aspect-[16/10] overflow-hidden bg-brand-beige">
                  <img
                    src={tempUrl || '/src/assets/images/the_aston_hannam_hero_1779802432814.png'}
                    alt="Curation Preview"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80';
                    }}
                  />
                </div>

                {/* Local Custom File Upload Drag and Drop Zone */}
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-bold text-brand-muted tracking-widest uppercase flex items-center gap-1.5 font-serif-lux">
                    <Upload className="w-3.5 h-3.5 text-brand-gold" />
                    내 디바이스 이미지 업로드 (파일 드래그 & 클릭)
                  </label>
                  <label
                    htmlFor="gallery-file-upload"
                    className={`border-2 border-dashed rounded-none p-5 text-center cursor-pointer transition-all duration-300 flex flex-col items-center justify-center gap-1.5 bg-white/40 ${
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
                      id="gallery-file-upload"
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
                      {isSaving ? "이미지 압축 및 보정 중..." : "이곳에 이미지 끌어다 놓기 또는 클릭하여 업로드"}
                    </span>
                    <span className="text-[9px] text-brand-muted/70 tracking-tight">
                      PNG, JPG, JPEG, WEBP 형식 | 실시간 서버 보안 동기화 반영
                    </span>
                  </label>
                </div>

                {/* Custom URL Input */}
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-bold text-brand-muted tracking-widest uppercase flex items-center gap-1.5 font-serif-lux">
                    <Link className="w-3 h-3" />
                    공간 이미지 다이렉트 URL 주소 입력
                  </label>
                  <input
                    type="url"
                    value={tempUrl}
                    onChange={(e) => setTempUrl(e.target.value)}
                    placeholder="https://images.unsplash.com/... 또는 기타 CDN URL"
                    className="border border-brand-sand/50 bg-white/80 px-3 py-2 text-xs focus:outline-none focus:border-brand-gold transition-colors font-mono"
                  />
                </div>

                {/* Text Content Customization fields */}
                <div className="flex flex-col gap-4 border-t border-brand-sand/35 pt-6 font-serif-lux">
                  <h4 className="text-[10px] font-bold text-brand-gold-dark tracking-widest uppercase">
                    텍스트 및 상세 설명 정보 편집 (Content Editor)
                  </h4>
                  
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[9px] font-bold text-brand-muted tracking-widest uppercase">
                      공간 분류 (예: 단지 외관, 실내, 가든)
                    </label>
                    <input
                      type="text"
                      value={tempCategoryLabel}
                      onChange={(e) => setTempCategoryLabel(e.target.value)}
                      placeholder="예: 단지 외관"
                      className="border border-brand-sand/50 bg-white/80 px-3 py-2 text-xs focus:outline-none focus:border-brand-gold transition-colors font-sans"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[9px] font-bold text-brand-muted tracking-widest uppercase">
                      작품/공간 명칭 (제목)
                    </label>
                    <input
                      type="text"
                      value={tempTitle}
                      onChange={(e) => setTempTitle(e.target.value)}
                      placeholder="예: ASTON GRAND ENTRANCE"
                      className="border border-brand-sand/50 bg-white/80 px-3 py-2 text-xs focus:outline-none focus:border-brand-gold transition-colors font-sans font-semibold"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[9px] font-bold text-brand-muted tracking-widest uppercase">
                      공간 상세 코멘트 (설명)
                    </label>
                    <textarea
                      value={tempSubtitle}
                      onChange={(e) => setTempSubtitle(e.target.value)}
                      placeholder="공간을 수놓는 프리미엄 어메니티와 설계를 상징할 한 줄 코멘트"
                      rows={2}
                      className="border border-brand-sand/50 bg-white/80 px-3 py-2 text-xs focus:outline-none focus:border-brand-gold transition-colors resize-none leading-relaxed font-sans"
                    />
                  </div>
                </div>

                {/* Preset Choices Selection */}
                <div className="flex flex-col gap-2.5">
                  <label className="text-[10px] font-bold text-brand-muted tracking-widest uppercase flex items-center gap-1.5 font-serif-lux font-medium">
                    <ImageIcon className="w-3 h-3" />
                    프리미엄 큐레이터 추천 프리셋 선택
                  </label>
                  <div className="grid grid-cols-1 gap-2">
                    {PRESETS[curatingItem.category]?.map((preset, pIdx) => (
                      <button
                        key={pIdx}
                        onClick={() => setTempUrl(preset.url)}
                        className={`p-2.5 border text-left text-[11px] transition-all duration-200 flex items-center justify-between ${
                          tempUrl === preset.url
                            ? 'border-brand-gold bg-brand-gold/5 text-brand-charcoal font-semibold font-serif-lux'
                            : 'border-brand-sand/40 hover:border-brand-gold/60 bg-white'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span className="w-7 h-5 rounded-sm overflow-hidden border border-brand-sand/30 block bg-black">
                            <img src={preset.url || undefined} alt="" className="w-full h-full object-cover" />
                          </span>
                          {preset.name}
                        </span>
                        {tempUrl === preset.url && (
                          <Check className="w-3.5 h-3.5 text-brand-gold" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer Confirmation actions */}
              <div className="px-6 py-4 bg-brand-beige border-t border-brand-sand/30 flex justify-end gap-2.5">
                <button
                  onClick={() => setCuratingItem(null)}
                  className="px-4 py-2 hover:bg-brand-sand/20 text-brand-muted text-[11px] font-bold uppercase tracking-wider transition-colors font-serif-lux"
                >
                  취소
                </button>
                <button
                  onClick={() => {
                    const updated = items.map(it => {
                      if (it.id === curatingItem.id) {
                        return { 
                          ...it, 
                          url: tempUrl,
                          title: tempTitle,
                          subtitle: tempSubtitle,
                          categoryLabel: tempCategoryLabel
                        };
                      }
                      return it;
                    });
                    setItems(updated);
                    try {
                      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
                    } catch (e) {
                      console.warn("Local storage write skipped:", e);
                    }
                    
                    // Immediately post update to server configuration
                    setIsSaving(true);
                    saveServerConfig('galleryItems', updated)
                      .then((ok) => {
                        setIsSaving(false);
                        if (ok) {
                          setCuratingItem(null);
                        } else {
                          alert('서버 저장 도중 통신 장애가 발생했습니다. 변경은 화면에 임시 보존됩니다.');
                        }
                      });
                  }}
                  disabled={isSaving}
                  className="px-5 py-2 bg-brand-gold hover:bg-brand-gold-dark text-white text-[11px] font-bold uppercase tracking-wider transition-all shadow-sm flex items-center gap-1 font-serif-lux disabled:opacity-50"
                >
                  <Check className="w-3.5 h-3.5" />
                  {isSaving ? "서버 저장 중..." : "변경 사항 적용"}
                </button>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Standalone Lightbox for Estate Exterior Panorama */}
      <AnimatePresence>
        {zoomExterior && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-brand-charcoal/95 backdrop-blur-md flex flex-col justify-between"
          >
            {/* Modal Header */}
            <div className="p-4 md:p-6 flex items-center justify-between text-white border-b border-white/10 overflow-hidden">
              <span className="font-serif-lux text-[11px] tracking-[0.25em] text-brand-gold uppercase font-bold">
                THE ASTON HANNAM • ARCHITECTURAL REPORT
              </span>
              <button
                onClick={() => setZoomExterior(false)}
                className="p-2 hover:bg-white/10 rounded-full transition-colors focus:outline-none"
              >
                <X className="w-6 h-6 text-white" />
              </button>
            </div>

            {/* Slider Main Frame */}
            <div className="flex-1 flex items-center justify-center px-4 md:px-8 relative select-none">
              {/* Central Master Image */}
              <div className="max-w-4xl max-h-[60vh] md:max-h-[70vh] aspect-[16/10] overflow-hidden bg-brand-charcoal shadow-2xl relative mx-4">
                <motion.img
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  src={estateExterior}
                  alt="더 아스톤 한남 단지 외관 전경"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>

            {/* Modal Detailed Footer */}
            <div className="bg-brand-charcoal-light/80 p-6 md:p-8 text-center text-white border-t border-white/10 max-w-3xl mx-auto w-full mb-6 font-serif-lux">
              <span className="text-brand-gold text-xs tracking-widest uppercase block mb-2 font-bold select-text">
                THE ESTATE LANDSCAPE VISTA • 단지 외경 전경
              </span>
              <h3 className="text-lg md:text-xl text-white uppercase font-bold select-text">
                THE ASTON HANNAM SIGNATURE PANORAMA
              </h3>
              <p className="text-brand-sand/65 text-xs md:text-sm mt-2 max-w-xl mx-auto select-text font-light leading-relaxed mb-4">
                하늘과 한강이 맞닿은 하이엔드 테라스 위에 조성된 단지 조감 전경입니다.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lightbox Zoom Portal Modal */}
      <AnimatePresence>
        {modalIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-brand-charcoal/95 backdrop-blur-md flex flex-col justify-between"
          >
            {/* Modal Header */}
            <div className="p-4 md:p-6 flex items-center justify-between text-white border-b border-white/10 overflow-hidden">
              <span className="font-serif-lux text-[11px] tracking-[0.25em] text-brand-gold uppercase font-bold">
                THE ASTON HANNAM • ARCHITECTURAL REPORT
              </span>
              <button
                onClick={() => setModalIndex(null)}
                className="p-2 hover:bg-white/10 rounded-full transition-colors focus:outline-none"
              >
                <X className="w-6 h-6 text-white" />
              </button>
            </div>

            {/* Slider Main Frame */}
            <div className="flex-1 flex items-center justify-between px-4 md:px-8 relative select-none">
              
              {/* Left Arrow */}
              <button
                onClick={handlePrev}
                className="p-3 bg-white/5 hover:bg-white/10 backdrop-blur-sm border border-white/10 text-white rounded-full transition-all focus:outline-none"
              >
                <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
              </button>

              {/* Central Master Image */}
              <div className="max-w-4xl max-h-[60vh] md:max-h-[70vh] aspect-[16/10] overflow-hidden bg-brand-charcoal shadow-2xl relative mx-4">
                <motion.img
                  key={modalIndex}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  src={items[modalIndex]?.url || undefined}
                  alt={items[modalIndex].title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Right Arrow */}
              <button
                onClick={handleNext}
                className="p-3 bg-white/5 hover:bg-white/10 backdrop-blur-sm border border-white/10 text-white rounded-full transition-all focus:outline-none"
              >
                <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
              </button>

            </div>

            {/* Modal Detailed Footer */}
            <div className="bg-brand-charcoal-light/80 p-6 md:p-8 text-center text-white border-t border-white/10 max-w-3xl mx-auto w-full mb-6">
              <span className="text-brand-gold font-serif-lux text-xs tracking-widest uppercase block mb-2 font-bold select-text">
                {items[modalIndex].categoryLabel} • VIEW DETAILS
              </span>
              <h3 className="text-lg md:text-xl font-serif-lux text-white uppercase font-bold select-text">
                {items[modalIndex].title}
              </h3>
              <p className="text-brand-sand/65 text-xs md:text-sm mt-2 max-w-xl mx-auto select-text font-light leading-relaxed mb-4">
                {items[modalIndex].subtitle}. 본 투어는 분양 홍보관 관람 시 한정 배포 브로슈어 원본 파일로 증정해 올립니다.
              </p>
              
              <div className="flex flex-col items-center justify-center gap-2">
                <button
                  onClick={() => {
                    const currentItem = items[modalIndex];
                    if (isAdmin) {
                      setCuratingItem(currentItem);
                      setTempUrl(currentItem.url);
                      setModalIndex(null);
                    } else {
                      setPendingCurationItem(currentItem);
                      setModalIndex(null);
                      setShowAuthGate(true);
                      setPinInput('');
                      setPinError(false);
                    }
                  }}
                  className="px-6 py-3 border border-brand-gold bg-transparent text-brand-gold hover:bg-brand-gold hover:text-white text-[11px] font-bold tracking-widest uppercase transition-all duration-300 flex items-center gap-2"
                >
                  <Upload className="w-3.5 h-3.5" />
                  {isAdmin ? '이 가상 조감도 이미지 업로드 및 변경' : '디자인 큐레이팅 기능 잠금 해제 (인증 필수)'}
                </button>
                {!isAdmin && (
                  <span className="text-[10px] text-brand-gold/60 tracking-wider">
                    ※ 실소유주 패널 인증 PIN 코드가 필요합니다. (PIN: 0000)
                  </span>
                )}
              </div>
            </div>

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
                  PRIVATE CLIENT VERIFICATION
                </h3>
                <p className="text-[10px] text-brand-muted tracking-wide mt-1 uppercase">
                  더 아스톤 한남 프라이빗 시그니처 정원 인증
                </p>
                <p className="text-xs text-brand-muted/80 mt-3 leading-relaxed">
                  미공개 디자인 큐레이팅 및 이미지 실시간 변경은 전용 시그니처 멤버십 PIN 코드(관리자 인증)가 필요합니다.
                </p>
                <p className="text-[11px] text-brand-gold font-bold mt-2">
                  (인증용 테스트 PIN : 0000)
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
                    입력하신 PIN 코드가 일치하지 않습니다. 다시 입력해 주세요.
                  </span>
                )}
              </div>

              <div className="flex gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowAuthGate(false);
                    setPendingCurationItem(null);
                  }}
                  className="flex-1 py-2.5 border border-brand-sand/50 text-[11px] font-bold text-brand-muted uppercase tracking-wider hover:bg-brand-sand/20 transition-all text-center"
                >
                  취소
                </button>
                <button
                  type="button"
                  onClick={handleAuthVerify}
                  className="flex-1 py-2.5 bg-brand-gold text-white text-[11px] font-bold uppercase tracking-wider hover:bg-brand-gold-dark transition-all text-center"
                >
                  인증 완료
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
