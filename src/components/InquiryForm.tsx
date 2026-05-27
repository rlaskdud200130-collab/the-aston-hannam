import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FAQS } from '../data';
import { InquiryRecord } from '../types';
import { Calendar, Phone, Clock, MessageSquare, Check, HelpCircle, ChevronDown, Award, Sparkles, MessageCircle, Share2 } from 'lucide-react';

export default function InquiryForm() {
  // Local state for Form Inputs
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [typePreference, setTypePreference] = useState('none');
  const [visitDate, setVisitDate] = useState('');
  const [visitTime, setVisitTime] = useState('11:00');
  const [notes, setNotes] = useState('');
  const [agreed, setAgreed] = useState(false);

  // Status controls
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitSuccess, setIsSubmitSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [pastReservations, setPastInquiries] = useState<InquiryRecord[]>([]);
  const [showPastQueue, setShowPastQueue] = useState(false);

  // Accordion state for FAQ
  const [faqOpenIndex, setFaqOpenIndex] = useState<number | null>(null);

  // Load inquiries from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('the_aston_inquiries');
      if (saved) {
        setPastInquiries(JSON.parse(saved));
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  const validate = () => {
    const tempErrors: Record<string, string> = {};
    if (!name.trim()) tempErrors.name = '성함을 정확히 기입하여 주세요.';
    if (!phone.trim()) {
      tempErrors.phone = '연락처를 입력하여 주세요.';
    } else if (!/^\d{2,4}-\d{3,4}-\d{4}$/.test(phone) && !/^\d{9,11}$/.test(phone)) {
      tempErrors.phone = '올바른 연락처 형식을 입력해주세요. (예: 010-5750-7666)';
    }
    if (!visitDate) tempErrors.visitDate = '방문 희망 날짜를 기정해 주세요.';
    if (!agreed) tempErrors.agreed = '개인정보 이용 동의에 체크해 주셔야 접수 가능합니다.';

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate() || isSubmitting) return;

    setIsSubmitting(true);

    const formData = {
      name,
      phone,
      typePreference,
      visitDate,
      visitTime,
      notes,
      agreed: agreed ? '동의함' : '동의하지않음',
    };

    try {
      const response = await fetch('https://formspree.io/f/xgoqngzp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const newRecord: InquiryRecord = {
          id: `inq-${Date.now()}`,
          name,
          phone,
          typePreference,
          visitDate,
          visitTime,
          notes,
          createdAt: new Date().toLocaleDateString('ko-KR', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit'
          }),
          status: 'pending'
        };

        const updated = [newRecord, ...pastReservations];
        setPastInquiries(updated);
        localStorage.setItem('the_aston_inquiries', JSON.stringify(updated));

        // Reset Form
        setName('');
        setPhone('');
        setTypePreference('none');
        setVisitDate('');
        setVisitTime('11:00');
        setNotes('');
        setAgreed(false);
        setErrors({});
        setIsSubmitSuccess(true);
      } else {
        const data = await response.json().catch(() => ({}));
        if (data.errors && data.errors.length > 0) {
          alert('제출 중 다음 오류가 발생했습니다: ' + data.errors.map((err: any) => err.message).join(', '));
        } else {
          alert('제출에 실패했습니다. Formspree 설정(활성화 상태)을 확인해주세요.');
        }
      }
    } catch (err) {
      console.error(err);
      alert('네트워크 연결 끊김 등으로 양식을 제출하지 못했습니다. 다시 시도해주세요.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    alert('디애스턴 한남 브리핑북 공유 주소가 클립보드에 복사되었습니다.');
  };

  return (
    <section id="inquiry" className="py-24 md:py-32 bg-brand-beige relative overflow-hidden">
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-brand-sand/20 rounded-full blur-[120px] pointer-events-none -mr-48" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center space-x-2 text-brand-gold font-serif-lux text-xs md:text-sm tracking-[0.3em] uppercase mb-4"
          >
            <span>06</span>
            <span className="w-8 h-[1px] bg-brand-gold"></span>
            <span>Reservations & Inquiry</span>
          </motion.div>
          
          <h2 className="font-serif-lux text-3xl md:text-5xl text-brand-charcoal tracking-tight font-medium mb-6">
            상담예약 및 분양문의
          </h2>

          <p className="text-brand-muted text-sm md:text-base font-normal leading-relaxed">
            한남동 하이엔드 단지, 디애스턴 한남의 프라이빗 쇼룸은 성스러운 보안 및 밀착 안내 서비스의 질을 위해 100% 예약 접수된 고객에 한해 주소를 공개하고 귀빈 투어를 점선 지원합니다.
          </p>
        </div>

        {/* Form and FAQ layout side by side */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* LEFT: Inquiry Form Panel with Luxury design */}
          <div className="col-span-1 lg:col-span-7 bg-brand-cream border border-brand-sand/50 p-6 md:p-10 shadow-sm relative">
            <div className="absolute top-0 left-0 right-0 h-1 bg-brand-gold" />
            
            <div className="mb-8 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-brand-gold-dark font-serif-lux tracking-widest uppercase font-bold block">1:1 PRESTIGE BOOKING</span>
                <h3 className="text-xl font-bold text-brand-charcoal font-serif-lux mt-0.5">사전 방문 예약 의향서</h3>
              </div>
              <Award className="w-6 h-6 text-brand-gold" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Name & Phone block */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <label htmlFor="name-input" className="block text-xs font-bold text-brand-gold tracking-wider font-sans-lux uppercase">
                    예약주 성함 <span className="text-brand-gold">*</span>
                  </label>
                  <div className="relative">
                    <input
                      id="name-input"
                      type="text"
                      placeholder="성함을 입력하세요"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className={`w-full py-3 px-0 bg-transparent text-brand-charcoal font-medium text-sm border-b-2 focus:outline-none focus:border-brand-gold rounded-none ${
                        errors.name ? 'border-red-400' : 'border-brand-sand/40'
                      }`}
                    />
                  </div>
                  {errors.name && <p className="text-[11px] text-red-500 font-semibold">{errors.name}</p>}
                </div>

                <div className="space-y-1">
                  <label htmlFor="phone-input" className="block text-xs font-bold text-brand-gold tracking-wider font-sans-lux uppercase">
                    연락처 <span className="text-brand-gold">*</span>
                  </label>
                  <input
                    id="phone-input"
                    type="tel"
                    placeholder="예: 010-5750-7666"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className={`w-full py-3 px-0 bg-transparent text-brand-charcoal font-medium text-sm border-b-2 focus:outline-none focus:border-brand-gold rounded-none ${
                      errors.phone ? 'border-red-400' : 'border-brand-sand/40'
                    }`}
                  />
                  {errors.phone ? (
                    <p className="text-[11px] text-red-500 font-semibold">{errors.phone}</p>
                  ) : (
                    <p className="text-[10px] text-brand-muted">※ 예약 확정 전 세부주소 발송용 연락처로 활용됩니다.</p>
                  )}
                </div>
              </div>

              {/* Preference Type & Visit Date */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <label htmlFor="type-preference" className="block text-xs font-bold text-brand-gold tracking-wider font-sans-lux uppercase">
                    관심 주택 타입
                  </label>
                  <select
                    id="type-preference"
                    value={typePreference}
                    onChange={(e) => setTypePreference(e.target.value)}
                    className="w-full py-3 px-0 bg-transparent text-brand-charcoal font-medium text-sm border-b-2 border-brand-sand/40 focus:outline-none focus:border-brand-gold rounded-none appearance-none cursor-pointer"
                  >
                    <option value="none">선택하지 않음 (전체 타입 안내)</option>
                    <option value="24평형">24평형</option>
                    <option value="34평형 A타입">34평형 A타입</option>
                    <option value="34평형 B타입">34평형 B타입</option>
                    <option value="71평(펜트하우스)">71평(펜트하우스)</option>
                    <option value="100평(펜트하우스)-계약완료">100평(펜트하우스)-계약완료</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label htmlFor="visit-date" className="block text-xs font-bold text-brand-gold tracking-wider font-sans-lux uppercase">
                      관람 희망일 <span className="text-brand-gold">*</span>
                    </label>
                    <div className="relative">
                      <input
                        id="visit-date"
                        type="date"
                        value={visitDate}
                        onChange={(e) => setVisitDate(e.target.value)}
                        className={`w-full py-2.5 px-0 bg-transparent text-brand-charcoal font-medium text-xs border-b-2 focus:outline-none focus:border-brand-gold rounded-none ${
                          errors.visitDate ? 'border-red-400' : 'border-brand-sand/40'
                        }`}
                      />
                    </div>
                    {errors.visitDate && <p className="text-[10px] text-red-500 font-semibold mt-1">{errors.visitDate}</p>}
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="visit-time" className="block text-xs font-bold text-brand-gold tracking-wider font-sans-lux uppercase">
                      희망 시간대
                    </label>
                    <select
                      id="visit-time"
                      value={visitTime}
                      onChange={(e) => setVisitTime(e.target.value)}
                      className="w-full py-2.5 px-0 bg-transparent text-brand-charcoal font-medium text-xs border-b-2 border-brand-sand/40 focus:outline-none focus:border-brand-gold rounded-none"
                    >
                      <option value="11:00">오전 11:00</option>
                      <option value="12:00">오후 12:00</option>
                      <option value="13:00">오후 01:00</option>
                      <option value="14:00">오후 02:00</option>
                      <option value="15:00">오후 03:00</option>
                      <option value="16:00">오후 04:00</option>
                      <option value="17:00">오후 05:00 (마지막 세션)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Special Notes message */}
              <div className="space-y-1">
                <label htmlFor="notes-input" className="block text-xs font-bold text-brand-gold tracking-wider font-sans-lux uppercase">
                  남기실 말씀 및 유선 상담 안내 희망사항
                </label>
                <textarea
                  id="notes-input"
                  rows={4}
                  placeholder="보안 유지 희망 사항이나 대가족 동반 여부, 원하는 마감재 옵션 선호도를 간결하게 기재해 주십시오."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full py-3 px-0 bg-transparent text-brand-charcoal font-medium text-sm border-b-2 border-brand-sand/40 focus:outline-none focus:border-brand-gold rounded-none resize-none"
                />
              </div>

              {/* Secure usage checkbox */}
              <div className="space-y-2">
                <label className="flex items-start gap-3 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="mt-1 w-4 h-4 text-brand-goldaccent border-brand-sand/50 rounded focus:ring-brand-gold"
                  />
                  <span className="text-xs text-brand-muted leading-relaxed font-semibold">
                    [필수] 개인정보 수집 및 자산 보안 유지 동의<br />
                    <span className="font-normal text-[11px]">디애스턴 한남 사업주가 홍보 예약 확정 전화 조율 및 예약 일정 통보 목적으로 본 연락 정보를 보존 이용함에 동의하며, 방문 전 단지의 보안에 훼손 비법 사항을 촬영하지 않기로 서약합니다.</span>
                  </span>
                </label>
                {errors.agreed && <p className="text-[11px] text-red-500 font-semibold">{errors.agreed}</p>}
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full bg-brand-charcoal text-white hover:bg-brand-charcoal-light py-4.5 text-xs font-bold tracking-widest uppercase rounded-none transition-colors duration-300 shadow-sm flex items-center justify-center space-x-2 ${
                  isSubmitting ? 'opacity-70 cursor-not-allowed' : ''
                }`}
              >
                <Sparkles className={`w-4 h-4 text-brand-gold ${isSubmitting ? 'animate-spin' : ''}`} />
                <span>{isSubmitting ? '의향서 송신 중...' : '프라이빗 관람의향서 정식 제출'}</span>
              </button>
            </form>

            {/* Quick Contact buttons under form */}
            <div className="grid grid-cols-2 gap-4 mt-8 pt-8 border-t border-brand-sand/50">
              <a
                href="tel:010-5750-7666"
                className="bg-brand-gold hover:bg-brand-gold-dark transition-colors duration-300 text-white font-semibold text-xs py-3.5 tracking-widest text-center flex items-center justify-center gap-2"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>즉시 전화 문의 (010-5750-7666)</span>
              </a>
              <button
                onClick={handleCopyLink}
                className="bg-brand-beige hover:bg-brand-sand/55 transition-colors duration-300 text-brand-charcoal font-semibold text-xs py-3.5 tracking-widest text-center flex items-center justify-center gap-2"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>브리핑북 SNS 공유</span>
              </button>
            </div>

            {/* Simulated Real local database status overview */}
            {pastReservations.length > 0 && (
              <div className="mt-8 border-t border-brand-sand/30 pt-6">
                <button
                  onClick={() => setShowPastQueue(!showPastQueue)}
                  className="text-xs text-brand-gold-dark hover:text-brand-charcoal font-semibold tracking-wider flex items-center justify-between w-full"
                >
                  <span>내 제출 의향서 내역 확인 ({pastReservations.length}건)</span>
                  <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${showPastQueue ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence>
                  {showPastQueue && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-4 space-y-3 overflow-hidden"
                    >
                      {pastReservations.map((item) => (
                        <div key={item.id} className="p-4 bg-brand-beige border border-brand-sand/35 flex items-center justify-between">
                          <div>
                            <p className="text-xs font-bold text-brand-charcoal">{item.name}님 실시간 등록 완료</p>
                            <p className="text-[10px] text-brand-muted mt-1">예약일시: {item.visitDate} {item.visitTime} ({item.typePreference !== 'none' ? '타입선정' : '타입 미설정'})</p>
                          </div>
                          <span className="text-[10px] font-bold tracking-widest bg-amber-150 text-brand-gold-dark border border-brand-gold/30 px-2 py-0.5 uppercase">
                            조율 중 (PENDING)
                          </span>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}

          </div>

          {/* RIGHT: High-end FAQ Column */}
          <div className="col-span-1 lg:col-span-5 space-y-8">
            <div className="border-b border-brand-sand pb-4">
              <span className="text-brand-gold font-serif-lux text-xs tracking-widest uppercase font-semibold">PART 03. CONSULTATION FAQ</span>
              <h3 className="text-xl md:text-2xl font-serif-lux font-semibold text-brand-charcoal mt-1">
                자주 묻는 질문 일람
              </h3>
            </div>

            <div className="space-y-4">
              {FAQS.map((faq, idx) => {
                const isOpen = faqOpenIndex === idx;
                return (
                  <div key={idx} className="border-b border-brand-sand/40 pb-4">
                    <button
                      onClick={() => setFaqOpenIndex(isOpen ? null : idx)}
                      className="w-full text-left flex items-start justify-between gap-4 py-3 group"
                    >
                      <h4 className="text-sm font-bold text-brand-charcoal group-hover:text-brand-gold duration-300 leading-normal select-text">
                        <span className="font-serif-lux text-brand-gold mr-2">Q.</span>
                        {faq.question}
                      </h4>
                      <ChevronDown className={`w-4 h-4 text-brand-muted mt-1 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-brand-gold' : ''}`} />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className="pt-2 pb-4 text-xs md:text-sm text-brand-muted leading-relaxed select-text font-medium bg-brand-cream/50 p-4 border-l border-brand-gold">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Custom interactive simulation of Instagram & Kakao Direct */}
            <div className="bg-brand-cream p-6 border border-brand-sand/40">
              <span className="text-[10px] text-brand-gold font-bold font-serif-lux tracking-widest uppercase block mb-2">OFFICIAL NETWORKS</span>
              <h4 className="text-sm font-bold text-brand-charcoal mb-4">소통 및 채널 공식 연계</h4>
              
              <div className="space-y-3">
                <a
                  href="https://www.instagram.com/the.homenote?igsh=NGZjczJ1MGdxbXNt"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-3.5 bg-brand-beige hover:bg-brand-sand/30 transition-all text-xs font-bold text-brand-charcoal"
                >
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-pink-500 animate-pulse" />
                    공식 인스타그램 (@the.homenote)
                  </span>
                  <span>→</span>
                </a>
                
                <a
                  href="https://open.kakao.com/o/sQzXDrui"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-3.5 bg-yellow-50 hover:bg-yellow-100/70 transition-all text-xs font-bold text-amber-900"
                >
                  <span className="flex items-center gap-2">
                    <MessageCircle className="w-4 h-4 text-amber-700" />
                    카카오톡 1:1 오픈채팅 실시간 상담
                  </span>
                  <span>바로연결</span>
                </a>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Success Modal */}
      <AnimatePresence>
        {isSubmitSuccess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-brand-charcoal/70 backdrop-blur-sm flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="bg-brand-cream max-w-md w-full p-8 text-center relative shadow-2xl border border-brand-sand"
            >
              <div className="w-16 h-16 bg-brand-gold/10 rounded-full flex items-center justify-center mx-auto text-brand-gold mb-6 border border-brand-gold/30">
                <Check className="w-8 h-8" />
              </div>

              <h3 className="font-serif-lux text-2xl text-brand-charcoal mb-2 font-semibold">의향서 정식 접수 완료</h3>
              <p className="text-xs text-brand-gold-dark uppercase tracking-widest font-serif-lux block mb-4">THE ASTON VIP RESERVATION</p>
              
              <p className="text-xs md:text-sm text-brand-muted leading-relaxed mb-8">
                귀빈의 방문 관람 의향이 무사히 전달되었습니다. 등록해주신 번호로 담당 하이엔드 어드바이저가 방문 일정 조율 및 세부 자산 보안 유의안내를 위해 1시간 이내에 전화를 드려 확정 예약을 완성해 드립니다.
              </p>

              <button
                onClick={() => setIsSubmitSuccess(false)}
                className="w-full bg-brand-charcoal text-white hover:bg-brand-charcoal-light font-bold py-4 text-xs tracking-widest uppercase transition-colors rounded-none"
              >
                닫기
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
