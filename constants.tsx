import { 
  BookOpen, 
  ShieldCheck, 
  BarChart3, 
  BrainCircuit, 
  Gamepad2,
  Cpu
} from 'lucide-react';
import { CurriculumModule, ModuleId } from './types';

export const CURRICULUM_DATA: CurriculumModule[] = [
  {
    id: ModuleId.COMPUTING_SYSTEMS,
    title: "컴퓨팅 시스템",
    subtitle: "컴퓨터의 작동 원리",
    description: "하드웨어와 소프트웨어의 구성 요소를 이해하고, 컴퓨터가 데이터를 처리하는 입출력 과정을 배웁니다.",
    color: "text-orange-600",
    bgColor: "bg-orange-50",
    borderColor: "border-orange-200",
    hoverColor: "hover:bg-orange-100",
    icon: Cpu,
    topics: [
      { title: "하드웨어와 소프트웨어", content: "눈에 보이는 장치(하드웨어)와 명령을 내리는 프로그램(소프트웨어)의 관계를 이해합니다." },
      { title: "입력-처리-출력(IPO)", content: "컴퓨터가 정보를 받아들이고(Input), 계산하고(Process), 결과를 보여주는(Output) 과정을 배웁니다." },
      { title: "운영체제(OS)", content: "윈도우, 안드로이드처럼 하드웨어와 사용자를 연결해주는 시스템 소프트웨어를 알아봅니다." }
    ]
  },
  {
    id: ModuleId.DATA,
    title: "데이터분석",
    subtitle: "데이터로 세상 읽기",
    description: "데이터 수집, 관리, 분석 과정을 통해 유의미한 정보를 도출합니다.",
    color: "text-emerald-600",
    bgColor: "bg-emerald-50",
    borderColor: "border-emerald-200",
    hoverColor: "hover:bg-emerald-100",
    icon: BarChart3,
    performanceTask: "데이터 분석으로 여행 계획하기",
    topics: [
      { title: "데이터 수집과 관리", content: "공공데이터포털 등을 활용하여 필요한 데이터를 검색하고 스프레드시트로 정리합니다." },
      { title: "데이터 시각화", content: "목적에 맞는 차트(막대, 꺾은선, 원형 등)를 선택하여 데이터를 시각적으로 표현합니다." },
      { title: "의사결정", content: "분석된 결과를 바탕으로 합리적인 여행 계획을 수립합니다." }
    ]
  },
  {
    id: ModuleId.PROGRAMMING,
    title: "프로그래밍",
    subtitle: "컴퓨팅 사고력과 창의성",
    description: "블록 코딩을 통해 알고리즘을 설계하고 문제를 해결하는 프로그램을 만듭니다.",
    color: "text-violet-600",
    bgColor: "bg-violet-50",
    borderColor: "border-violet-200",
    hoverColor: "hover:bg-violet-100",
    icon: Gamepad2,
    performanceTask: "인천역사 기반 게임 제작",
    topics: [
      { title: "알고리즘의 이해", content: "순차, 선택, 반복 구조를 활용하여 문제 해결 절차를 설계합니다." },
      { title: "이벤트와 신호", content: "키보드 입력, 마우스 클릭 등 사용자 상호작용을 처리하는 방법을 배웁니다." },
      { title: "게임 제작 프로젝트", content: "인천의 역사적 장소나 인물을 소재로 한 스토리텔링 게임을 구현합니다." }
    ]
  },
  {
    id: ModuleId.AI,
    title: "인공지능",
    subtitle: "기계를 학습시키는 방법",
    description: "인공지능의 원리를 이해하고 머신러닝 모델을 직접 만들어봅니다.",
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-200",
    hoverColor: "hover:bg-blue-100",
    icon: BrainCircuit,
    performanceTask: "나만의 머신러닝 프로그램 제작",
    topics: [
      { title: "인공지능의 이해", content: "규칙 기반(Rule-based) AI와 학습 기반(Learning-based) AI의 차이를 이해합니다." },
      { title: "머신러닝의 종류", content: "지도 학습, 비지도 학습, 강화 학습의 개념을 다양한 예시로 배웁니다." },
      { title: "모델 학습 실습", content: "Teachable Machine 등을 활용하여 이미지나 소리를 구별하는 모델을 훈련시킵니다." }
    ]
  },
  {
    id: ModuleId.ETHICS,
    title: "정보통신윤리",
    subtitle: "안전하고 바른 디지털 생활",
    description: "개인정보 보호, 저작권, 사이버 중독 예방 및 인공지능 윤리를 다룹니다.",
    color: "text-amber-600",
    bgColor: "bg-amber-50",
    borderColor: "border-amber-200",
    hoverColor: "hover:bg-amber-100",
    icon: ShieldCheck,
    topics: [
      { title: "개인정보보호", content: "나와 타인의 개인정보를 소중히 다루는 법과 비밀번호 관리 수칙을 배웁니다." },
      { title: "저작권 보호", content: "CCL(Creative Commons License)과 올바른 저작물 이용 방법에 대해 알아봅니다." },
      { title: "인터넷·스마트폰 중독", content: "디지털 기기의 과의존 위험성과 건강한 사용 습관을 기릅니다." },
      { title: "인공지능 윤리", content: "AI 편향성, 딥페이크 등 AI 기술 발전이 가져오는 윤리적 쟁점을 토론합니다." }
    ]
  }
];