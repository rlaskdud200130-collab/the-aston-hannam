import { BusinessOverview, PremiumCard, HouseType, LocationFeature, DevBenefit, FaqItem } from './types';
import heroImage from './assets/images/the_aston_hannam_hero_1779802432814.png';
import terraceImage from './assets/images/the_aston_hannam_terrace_1779802472272.png';
import interiorImage from './assets/images/the_aston_hannam_interior_1779802455248.png';

export const BUSINESS_DATA: BusinessOverview[] = [
  { title: "위치", value: "서울특별시 용산구 한남동 490 외 ( 디 애스턴 한남 사업 부지 )" },
  { title: "지역지구", value: "제3종일반주거지역, 준주거지역" },
  { title: "건물용도", value: "공동주택(아파트), 근린생활시설, 운동시설" },
  { title: "건축규모", value: "지하 4층 ~ 지상 18층, 총 166세대" },
  { title: "대지면적", value: "8,920.4230 ㎡ (2,698.43평)" },
  { title: "건폐율", value: "32.01%" },
  { title: "용적률", value: "260.79%" },
  { title: "주차대수", value: "총 381대, 세대 당 2.17대 [공동주택 364대 / 근린생활시설 17대]" }
];

export const PREMIUM_CARDS: PremiumCard[] = [
  {
    id: "premium-1",
    title: "PERMANENT RIVER VIEW",
    subtitle: "영구적 한강 조망의 절대 권력",
    description: "앞선 건물의 방해를 받지 않는 지형적 우위를 기반으로, 사계절 내내 마주하는 거대하고 역동적인 한강의 물결과 빛을 세대 내부로 오롯이 받아들입니다.",
    details: ["지형 단차를 활용한 전 세대 한강 파노라마 뷰 확보", "남향 위주의 단지 배치를 통한 채광 및 영구 조망 특권", "광폭 테라스와 연계된 차원이 다른 아웃도어 비스타 필드"],
    iconName: "Compass"
  },
  {
    id: "premium-2",
    title: "UNrivaled Security",
    subtitle: "철저히 폐쇄된 정원형 요새",
    description: "한남동 UN빌리지 인근의 최고급 치안 지대 내에서도 별도의 4단계 독립 보안 인프라를 가동하여, 완벽한 사생활 보호와 외부 간섭의 무결한 차단을 실현합니다.",
    details: ["입주민 전용 무인 스마트 안면인증 출입통제 시스템", "전문 보안 요원 24시간 상주 및 밀착형 경비 가이드", "초고속 프라이빗 전용 엘리베이터 완비"],
    iconName: "ShieldCheck"
  },
  {
    id: "premium-3",
    title: "TAILOR-MADE CRAFTSMANSHIP",
    subtitle: "브랜드 시그니처 명품 컬래버레이션",
    description: "세계적 최고 브랜드를 오직 디 애스턴만을 위한 감각으로 정밀 인체공학적 조립 설비합니다.",
    details: ["콜러(KOHLER) 및 빌레로이앤보흐 파트너십 구축"],
    iconName: "PenTool"
  },
  {
    id: "premium-4",
    title: "THE ASTON AMENITY",
    subtitle: "풍요로운 커뮤니티 전용 프리미엄",
    description: "귀빈 고유의 취미와 미식을 여유롭게 채워드릴 세대 전용 입주민 맞춤 시설물 공급합니다.",
    details: ["피트니스, 프라이빗 사우나, 실내 스튜디오"],
    iconName: "Crown"
  }
];

export const HOUSE_TYPES: HouseType[] = [
  {
    id: "type-24",
    name: "24평형",
    subName: "Modern Premium Suite (24평형)",
    areaSupply: "115.70 ㎡ (약 35 평)",
    areaExclusive: "80.12 ㎡ (24.23 평)",
    rooms: "방 3, 욕실 2, 드레스룸, 테라스",
    description: "차별화된 소형 하이엔드 주거의 진수를 선보이는 24평형 타입입니다. 최근 24평형의 도면이 귀빈의 삶의 위계에 맞게 더욱 정교하고 풍요롭게 개정되었습니다. 실제 홍보관에 직접 내방해 주시면, 전문가의 밀착 케어 서비스와 함께 최신의 3D 실물 도면을 눈으로 즉시 편안하게 확인하실 수 있습니다.",
    features: [
      "최근 영감과 기대를 반영하여 완벽하게 개선된 신규 공간 레이아웃",
      "공간 디자인 활용성을 극대화하고 입체적 깊이를 살린 독창적 도면 설계",
      "최고급 자재 마감과 프리미엄 수입 가전 및 가구 디스플레이 최적화"
    ],
    imageUrl: heroImage
  },
  {
    id: "type-34a",
    name: "34평형 A타입",
    subName: "Signature River Suite Type A (34평형 A타입)",
    areaSupply: "161.40 ㎡ (약 48 평)",
    areaExclusive: "112.39 ㎡ (34.00 평)",
    rooms: "방 3, 욕실 2, 드레스룸, 리빙 다이닝 라운지, 발코니",
    description: "가장 아름답고 대중적이면서도 극적인 프라이빗 럭셔리를 선사하는 34평형 A타입 주택형입니다. 최근 34평형 A타입의 주거 동선과 채광 가치를 한층 더 고도화한 도면 설계 변동이 있었습니다. 실제 홍보관에 직접 내방해 주시면, 최신의 변경 도면 가이드를 직접 확인하고 여유로운 전문가 안내를 받으실 수 있습니다.",
    features: [
      "최근 라이프스타일 니즈를 반영하여 더욱 살기 좋고 유려하게 업그레이드된 신규 도면",
      "마스터 존과 서브 룸 간의 독립적 프라이버시를 고도화한 감각적 공간 레이아웃",
      "정식 내방 시 홍보관 현장에서 유니크한 3D 개정 도면의 세부 안내 및 자재 가이드 즉시 제공"
    ],
    imageUrl: terraceImage
  },
  {
    id: "type-34b",
    name: "34평형 B타입",
    subName: "Signature River Suite Type B (34평형 B타입)",
    areaSupply: "162.80 ㎡ (약 49 평)",
    areaExclusive: "113.15 ㎡ (34.22 평)",
    rooms: "방 3, 욕실 2, 파우더룸, 대형 드레스룸, 와이드 다이닝 키친, 발코니",
    description: "보다 넓고 깊은 거주 환경과 프라이버시 맞춤형 설계를 적용한 34평형 B타입입니다. LDK(Living-Dining-Kitchen) 구조의 시각적 극대화와 탁 트인 조망의 개방형 발코니 설계로 더욱 여유 있고 웅장한 가문만의 안식처를 이룩합니다.",
    features: [
      "LDK 통합 설계와 넓은 다이닝 공간으로 풍요로운 다이닝 시너지",
      "독립된 대형 마스터 파우더 & 드레스룸 가문 케어 전용 수납 구조",
      "유럽 프리미엄 하이엔드 마감 시스템 및 독립형 아일랜드 키친 기본 제공"
    ],
    imageUrl: interiorImage
  },
  {
    id: "type-71-pent",
    name: "71평(펜트하우스)",
    subName: "Grand Duplex Penthouse (71평형 펜트하우스)",
    areaSupply: "335.50 ㎡ (약 101 평)",
    areaExclusive: "234.71 ㎡ (71.00 평) / 실제 대형 루프탑 테라스 제공",
    rooms: "방 4, 욕실 4, 마스터 펜트스위트, 프라이빗 테라스 가든",
    description: "한 차원 높은 단층/복층 스케일로 단지 내 최정상에 정제된 71평형 펜트하우스입니다. 영구적인 파노라마 강변 뷰와 하늘 위 루프가 가든이 결합되어, 공중에 떠 있는 듯한 환상적인 공중 정원의 미학과 타협 없는 개방 공간을 소유합니다.",
    features: [
      "최고층 층고 보이드창 설계로 웅장한 공간감과 시야의 수평적 확장",
      "독점적인 야외 루프탑 테라스 가든 속에서 즐기는 가문 전용 파티 공간",
      "글로벌 마스터 건축 아티스트들이 맞춤 손길로 수놓은 명품 콜렉션"
    ],
    imageUrl: interiorImage
  },
  {
    id: "type-100-pent",
    name: "100평(펜트하우스)-계약완료",
    subName: "The Aston Super Penthouse (100평)",
    areaSupply: "470.20 ㎡ (약 142 평)",
    areaExclusive: "330.58 ㎡ (100.00 평) / 인피니티 풀 완비",
    rooms: "방 5, 욕실 5, 스페셜 풀(Pool), 하우스 엘리베이터, 루프탑 잔디 정원",
    description: "오직 한 가문의 무한한 명예와 가치를 위해 조율되었던 최상위 거장 타입 100평형 슈퍼 펜트하우스입니다. 세간의 뜨거운 기대 속에서 정식 사전 계약이 조기에 완성 완료되어, 현재 대단히 영광스럽게 분양이 최종 마감되었습니다.",
    features: [
      "계약 완료 - 분양 최종 완료로 마감된 타입",
      "개별 전용 고공 수영장(Pool) 및 세대 맞춤 초고속 인피니티 라이프 웨이",
      "한남 지대 단 한 세대만의 독점적이고 독보적인 기품과 프리미엄"
    ],
    imageUrl: interiorImage
  }
];

export const LOCATION_FEATURES: LocationFeature[] = [
  {
    title: "한남오거리 핵심 생활권",
    category: "인프라",
    distance: "차량 3분",
    description: "고급 파인다이닝, 고급 부티크, 트렌디한 한남동 쇼룸 및 갤러리가 밀집한 핵심 리테일 클러스터에 바로 안착합니다."
  },
  {
    title: "한남대교 및 올림픽대로",
    category: "교통",
    distance: "차량 2분",
    description: "단지 출구에서 나오자마자 강남 접근의 교두보인 한남대교로 직결되어 압구정 및 신사동까지 5분 이내에 주파합니다."
  },
  {
    title: "순천향대학교 서울병원",
    category: "의료",
    distance: "차량 4분",
    description: "한남동 내 최고 명문 의료시설 협약 케어가 가능한 대형 종합병원이 인근에 위치하여 일상의 빈틈없는 안전을 영유합니다."
  },
  {
    title: "남산 야외 산책로 및 한강공원",
    category: "자연",
    distance: "도보 8분",
    description: "천혜의 배산임수 명당으로서 산책로와 한강수변공원 모두 근거리 접근이 가능하여 도시와 자연의 조화로운 라이프를 선물합니다."
  }
];

export const DEV_BENEFITS: DevBenefit[] = [
  {
    title: "한남뉴타운 메가 개발 가치",
    badge: "비전 프리미엄",
    description: "단지 배후 한남3, 4, 5구역 등 약 1만 세대에 달하는 명품 미래 주거단지로 변모하는 한남뉴타운 신도시 인프라의 가치 급성장 수혜를 직접 누립니다.",
    timeline: "2026-2029 순차 추진 중"
  },
  {
    title: "신분당선 동빙고역 및 한남역 연장 검토",
    badge: "교통 호재",
    description: "신분당선 서북부 연장 노선과 용산공원 정비계획이 성숙기에 접어듦에 따라, 대중교통 거점성과 대지 지분 가치의 비약적 도약이 가시화되고 있습니다.",
    timeline: "강남북 직결망 완성 타겟"
  },
  {
    title: "용산공원 메가 내셔널 파크 개발",
    badge: "자연 호재",
    description: "여의도 규모에 보답하는 초대형 용산 민족국가공원이 완비될 예정으로 한남동 일대가 서울을 대표하는 도심 허브 수풀림 조망권으로 결탁됩니다.",
    timeline: "단계별 부분 조기 개방 및 조성 중"
  }
];

export const FAQS: FaqItem[] = [
  {
    question: "디애스턴 한남의 홍보관 관람 예약 안내는 어떻게 운영되나요?",
    answer: "본 프로젝트는 하이엔드 최고급 주거 단지로 기획되어 극비 프라이버시 및 극상의 안내 서비스를 위해 주 7일 사전 등록 100% 한정 예약제로만 운영됩니다. 한 타임당 한 그룹만을 모시는 밀착 프라이빗 도슨트 정밀 투어가 제공되오며, 상담 폼이나 전용 연결 번호로 관람 주차와 날짜를 배정 신청하시면 담당 PM이 직접 회신 전화를 정밀 체크하여 예약을 확정하여 드립니다."
  },
  {
    question: "입주의향서 접수 및 동호수 선점 계약 프로세스는 어떻게 됩니까?",
    answer: "사전 홍보관 투어를 성료하신 고객을 최우선 VIP 대상으로 모시며, 고객별 선호 라이프 및 평면 공간 맞춤 기획을 거쳐 공식 청약의향서 및 사전 동호수 지정을 진행하실 수 있습니다. 세대수가 166세대로 한정되어 있어 본 의향 접수 만으로 조기 매진될 가능성이 매우 높고, 정계약 체결 시에는 각 가문에 맞춤 인테리어 스타일링을 논의하는 특별 세션이 포함되어 계약금 납부를 기점으로 정교하게 시공 관리가 연결됩니다."
  },
  {
    question: "시공에 사용되는 외장재 및 내장 마감재의 세부 정체성은 무엇인가요?",
    answer: "외곽 외장재는 세련된 질감과 수백 년간 변치 않는 맷집을 지닌 포르투갈 산 고급 가바나 천연 라임스톤 석재가 활용됩니다. 내부 또한 세계 시장에서 최상위 극선호 명품 욕실 하이엔드 메이커인 'Gesst', 'Axor', 주방 혁신 'Arclinea'의 고유 라인업으로 채워지며, 고객 개별 테마 선택에 맞추어 마루 수종, 석재 무늬를 이탈리아 가공 마감 수준으로 하나하나 정교히 현장 테일러 공정 처리합니다."
  },
  {
    question: "세대 분할 여부 및 높은 전용 전용률 수치가 제공됩니까?",
    answer: "디애스턴 한남은 서비스 면적(야외 발코니 및 대형 단독 테라스 가든 면적)이 실질 전용률 수준만큼 극대화 공급되어, 기존 빌라식 연립 주거 단지들 대비 실 사용 실평수가 매우 높은 압도적 메리트를 형성하고 있습니다. 전 가구에 대형 스케일 개별창고와 차별화된 멀티 미디어룸 형태의 다목적 공간이 서비스 지반에 포함 배분되어 물리적인 집의 크기 그 자체에 매우 높은 소장 가치와 신뢰를 드립니다."
  }
];
